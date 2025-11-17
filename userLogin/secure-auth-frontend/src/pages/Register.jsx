import React, { useState, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AuthContext } from '../auth/AuthProvider'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  const { register } = useContext(AuthContext)
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(false)

    // Validation
    if (!name || !email || !password) {
      setError('All fields are required')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long')
      return
    }

    try{
      await register(name, email, password)
      setSuccess(true)
      // Redirect to login after 2 seconds
      setTimeout(() => {
        nav('/login')
      }, 2000)
    }catch(err){
      setError(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="center">
      <form className="card" onSubmit={submit}>
        <h2>Create Account</h2>
        <label>Name</label>
        <input 
          type="text" 
          value={name} 
          onChange={e=>setName(e.target.value)} 
          placeholder="Enter your name"
          required 
        />
        <label>Email</label>
        <input 
          type="email" 
          value={email} 
          onChange={e=>setEmail(e.target.value)} 
          placeholder="Enter your email"
          required 
        />
        <label>Password</label>
        <input 
          type="password" 
          value={password} 
          onChange={e=>setPassword(e.target.value)} 
          placeholder="Enter your password"
          required 
        />
        <label>Confirm Password</label>
        <input 
          type="password" 
          value={confirmPassword} 
          onChange={e=>setConfirmPassword(e.target.value)} 
          placeholder="Confirm your password"
          required 
        />
        {error && <div className="error">{error}</div>}
        {success && <div style={{color:'#059669', marginTop:8}}>Registration successful! Redirecting to login...</div>}
        <button className="btn" type="submit">Register</button>
        <div className="muted" style={{textAlign:'center', marginTop:12}}>
          Already have an account? <Link to="/login" style={{color:'var(--accent)'}}>Sign in</Link>
        </div>
      </form>
    </div>
  )
}

