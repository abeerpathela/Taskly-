
import { useState, useEffect } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'
import { Doughnut, Bar } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js'
import Skeleton from 'react-loading-skeleton'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title)

const Dashboard = () => {
  const [stats, setStats] = useState({ projects: 0, tasks: 0, completed: 0, todo: 0 })
  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, tasksRes] = await Promise.all([
          api.get('/projects'),
          api.get('/tasks')
        ])
        setProjects(projectsRes.data)
        setTasks(tasksRes.data.tasks)
        setStats({
          projects: projectsRes.data.length,
          tasks: tasksRes.data.tasks.length,
          completed: tasksRes.data.tasks.filter(t => t.status === 'done').length,
          todo: tasksRes.data.tasks.filter(t => t.status === 'todo').length
        })
      } catch (err) {
        console.error(err)
      }
      setLoading(false)
    }
    fetchData()
  }, [])

  const doughnutData = {
    labels: ['Todo', 'In Progress', 'Done'],
    datasets: [{
      data: [
        tasks.filter(t => t.status === 'todo').length,
        tasks.filter(t => t.status === 'in-progress').length,
        tasks.filter(t => t.status === 'done').length
      ],
      backgroundColor: ['#ef4444', '#f59e0b', '#10b981']
    }]
  }

  const barData = {
    labels: projects.map(p => p.name),
    datasets: [{
      label: 'Tasks',
      data: projects.map(p => tasks.filter(t => t.project._id === p._id).length),
      backgroundColor: projects.map(p => p.color)
    }]
  }

  if (loading) {
    return (
      <div className="container" style={{ padding: '2rem 0' }}>
        <Skeleton height={40} width={200} style={{ marginBottom: '2rem' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <Skeleton height={120} />
          <Skeleton height={120} />
          <Skeleton height={120} />
          <Skeleton height={120} />
        </div>
        <Skeleton height={300} />
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ marginBottom: '2rem' }}>Dashboard</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div className="card">
          <h3 style={{ color: 'var(--text-secondary)' }}>Total Projects</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{stats.projects}</p>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--text-secondary)' }}>Total Tasks</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{stats.tasks}</p>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--text-secondary)' }}>Completed</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#10b981' }}>{stats.completed}</p>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--text-secondary)' }}>To Do</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#ef4444' }}>{stats.todo}</p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        <div className="card">
          <h2 style={{ marginBottom: '1rem' }}>Task Status</h2>
          <Doughnut data={doughnutData} />
        </div>
        <div className="card">
          <h2 style={{ marginBottom: '1rem' }}>Tasks per Project</h2>
          <Bar data={barData} />
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2>Recent Tasks</h2>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <button className="secondary">View All</button>
          </Link>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {tasks.slice(0, 5).map(task => (
            <div key={task._id} style={{
              padding: '1rem',
              border: '1px solid var(--border)',
              borderRadius: '0.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <p style={{ fontWeight: '500' }}>{task.title}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{task.project.name}</p>
              </div>
              <span style={{
                padding: '0.25rem 0.75rem',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                backgroundColor: task.status === 'done' ? '#d1fae5' : task.status === 'in-progress' ? '#fef3c7' : '#fee2e2',
                color: task.status === 'done' ? '#065f46' : task.status === 'in-progress' ? '#92400e' : '#991b1b'
              }}>
                {task.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
