import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../auth/AuthProvider'

export default function Dashboard() {
  const { user, authFetch, logout } = useContext(AuthContext)
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    (async () => {
      try {
        const res = await authFetch({ url: '/protected/profile', method: 'get' })
        setProfile(res.data)
      } catch (err) {
        console.error('Profile fetch error:', err)
      }
    })()
  }, [authFetch])

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Dashboard</h1>
        <div>
          <span style={{ marginRight: 12 }}>{user?.name || user?.email}</span>
          <button className='btn small' onClick={logout}>Logout</button>
        </div>
      </div>

      <section className='card' style={{ marginTop: 12 }}>
        <h3>Welcome, {user?.name}!</h3>
        <p>Email: {user?.email}</p>
        <p>User ID: {user?.id}</p>
        {profile && (
          <div style={{ marginTop: 16, padding: 12, background: '#f1f5f9', borderRadius: 8 }}>
            <p style={{ margin: 0, fontSize: 14, color: '#64748b' }}>
              {profile.message}
            </p>
          </div>
        )}
        <p style={{ color: '#64748b', fontSize: 14, marginTop: 16 }}>
          You are successfully authenticated and can access protected routes.
        </p>
      </section>
    </div>
  )
}
