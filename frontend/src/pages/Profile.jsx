
import { useState, useEffect } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-toastify'
import Skeleton from 'react-loading-skeleton'

const Profile = () => {
  const { user, updateUser } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', bio: '', password: '', avatar: null })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const res = await api.get('/users/me')
      setProfile(res.data)
      setForm({ name: res.data.name, email: res.data.email, bio: res.data.bio || '', password: '', avatar: null })
    } catch (err) {
      toast.error('Failed to load profile')
    }
    setLoading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const data = new FormData()
      data.append('name', form.name)
      data.append('email', form.email)
      data.append('bio', form.bio)
      if (form.password) data.append('password', form.password)
      if (form.avatar) data.append('avatar', form.avatar)

      const res = await api.put('/users/me', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      updateUser(res.data)
      setProfile(res.data)
      toast.success('Profile updated!')
    } catch (err) {
      toast.error('Failed to update profile')
    }
  }

  if (loading) {
    return (
      <div className="container" style={{ padding: '2rem 0' }}>
        <Skeleton height={40} width={200} style={{ marginBottom: '2rem' }} />
        <Skeleton height={400} />
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ marginBottom: '2rem' }}>Profile</h1>
      <div className="card" style={{ maxWidth: '600px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{
              width: '5rem',
              height: '5rem',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-secondary)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '2rem',
              overflow: 'hidden'
            }}>
              {profile.avatar ? (
                <img src={`http://localhost:5000/uploads/${profile.avatar}`} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : '👤'}
            </div>
            <div>
              <label className="secondary" style={{ cursor: 'pointer' }}>
                Upload Avatar
                <input type="file" accept="image/*" style={{ display: 'none' }} onChange={e => setForm({ ...form, avatar: e.target.files[0] })} />
              </label>
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name</label>
            <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email</label>
            <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Bio</label>
            <textarea rows={3} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>New Password (optional)</label>
            <input type="password" minLength={6} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Leave blank to keep current" />
          </div>
          <button type="submit" className="primary" style={{ alignSelf: 'flex-start' }}>Update Profile</button>
        </form>
      </div>
    </div>
  )
}

export default Profile
