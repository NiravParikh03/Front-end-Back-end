import React, { createContext, useState, useEffect, useCallback } from 'react'
import api from '../api'

export const AuthContext = createContext(null)

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [accessToken, setAccessToken] = useState(null)
  const [loading, setLoading] = useState(true)

  // refresh on app load
  useEffect(()=>{
    (async ()=>{
      try{
        const res = await api.post('/auth/refresh')
        setAccessToken(res.data.accessToken)
        setUser(res.data.user)
      }catch(err){
        setUser(null)
        setAccessToken(null)
      }finally{
        setLoading(false)
      }
    })()
  },[])

  const register = async (name, email, password) => {
    const res = await api.post('/auth/register', { name, email, password })
    return res
  }

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    setAccessToken(res.data.accessToken)
    setUser(res.data.user)
    return res
  }

  const logout = useCallback(async ()=>{
    try{ await api.post('/auth/logout') }catch(e){}
    setUser(null)
    setAccessToken(null)
  },[])

  // helper to call protected endpoints; automatically attaches access token
  const authFetch = useCallback(async (opts) => {
    const headers = { ...(opts.headers||{}), Authorization: `Bearer ${accessToken}` }
    return api({ ...opts, headers })
  }, [accessToken])

  return (
    <AuthContext.Provider value={{ user, register, login, logout, authFetch, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
