
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { toast } from 'react-toastify'
import Skeleton from 'react-loading-skeleton'

const ProjectDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [project, setProject] = useState(null)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' })

  useEffect(() => {
    fetchProject()
  }, [id])

  const fetchProject = async () => {
    try {
      const [projectRes, tasksRes] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get('/tasks', { params: { project: id } })
      ])
      setProject(projectRes.data)
      setTasks(tasksRes.data.tasks)
    } catch (err) {
      toast.error('Failed to load project')
    }
    setLoading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/tasks', { ...form, project: id })
      toast.success('Task created!')
      setShowModal(false)
      setForm({ title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' })
      fetchProject()
    } catch (err) {
      toast.error('Failed to create task')
    }
  }

  const handleUpdateStatus = async (taskId, status) => {
    try {
      await api.put(`/tasks/${taskId}`, { status })
      fetchProject()
    } catch (err) {
      toast.error('Failed to update task')
    }
  }

  const handleDelete = async (taskId) => {
    if (window.confirm('Are you sure?')) {
      try {
        await api.delete(`/tasks/${taskId}`)
        toast.success('Task deleted!')
        fetchProject()
      } catch (err) {
        toast.error('Failed to delete task')
      }
    }
  }

  if (loading) {
    return (
      <div className="container" style={{ padding: '2rem 0' }}>
        <Skeleton height={40} width={200} style={{ marginBottom: '2rem' }} />
        <Skeleton height={300} />
      </div>
    )
  }

  if (!project) {
    return <div className="container" style={{ padding: '2rem 0' }}>Project not found</div>
  }

  const columns = {
    todo: tasks.filter(t => t.status === 'todo'),
    'in-progress': tasks.filter(t => t.status === 'in-progress'),
    done: tasks.filter(t => t.status === 'done')
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={() => navigate('/projects')} className="secondary">← Back</button>
          <div style={{
            width: '2.5rem',
            height: '2.5rem',
            backgroundColor: project.color,
            borderRadius: '0.5rem'
          }} />
          <h1>{project.name}</h1>
        </div>
        <button onClick={() => setShowModal(true)} className="primary">+ New Task</button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1rem'
      }}>
        {Object.entries(columns).map(([status, columnTasks]) => (
          <div key={status} className="card">
            <h3 style={{ marginBottom: '1rem', textTransform: 'capitalize' }}>{status} ({columnTasks.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {columnTasks.map(task => (
                <div key={task._id} style={{
                  padding: '1rem',
                  border: '1px solid var(--border)',
                  borderRadius: '0.5rem',
                  backgroundColor: 'var(--bg-secondary)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <p style={{ fontWeight: '500' }}>{task.title}</p>
                      {task.description && <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.5rem' }}>{task.description}</p>}
                      <span style={{
                        display: 'inline-block',
                        marginTop: '0.5rem',
                        padding: '0.125rem 0.5rem',
                        borderRadius: '0.25rem',
                        fontSize: '0.75rem',
                        backgroundColor: task.priority === 'high' ? '#fee2e2' : task.priority === 'medium' ? '#fef3c7' : '#d1fae5',
                        color: task.priority === 'high' ? '#991b1b' : task.priority === 'medium' ? '#92400e' : '#065f46'
                      }}>
                        {task.priority}
                      </span>
                    </div>
                    <button onClick={() => handleDelete(task._id)} className="secondary" style={{ padding: '0.25rem 0.5rem' }}>
                      🗑️
                    </button>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                    {status !== 'todo' && (
                      <button onClick={() => handleUpdateStatus(task._id, status === 'done' ? 'in-progress' : 'todo')} className="secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}>
                        ←
                      </button>
                    )}
                    {status !== 'done' && (
                      <button onClick={() => handleUpdateStatus(task._id, status === 'todo' ? 'in-progress' : 'done')} className="secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}>
                        →
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '1rem',
          zIndex: 100
        }} onClick={() => setShowModal(false)}>
          <div className="card" style={{ width: '100%', maxWidth: '500px' }} onClick={e => e.stopPropagation()}>
            <h2 style={{ marginBottom: '1.5rem' }}>New Task</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Title</label>
                <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Description</label>
                <textarea rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem' }}>Status</label>
                  <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                    <option value="todo">Todo</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem' }}>Priority</label>
                  <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Due Date</label>
                <input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectDetail
