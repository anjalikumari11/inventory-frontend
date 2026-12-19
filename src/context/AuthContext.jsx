import { useCallback, useEffect, useMemo, useState } from 'react'
import { authApi } from '../api/auth.api'
import { clearAuthSession, getSessionAdmin } from '../lib/authSession'
import { AuthContext } from './authContextValue'

export function AuthProvider({ children }) {
  const [admin,setAdmin]=useState(getSessionAdmin())
  const [status,setStatus]=useState('loading')

  const loadSession=useCallback(async()=>{
    try {
      const session=await authApi.session()
      if(!session?.owner) throw new Error('No active session')
      const currentAdmin=await authApi.me()
      setAdmin(currentAdmin);setStatus('authenticated')
    } catch { clearAuthSession();setAdmin(null);setStatus('unauthenticated') }
  },[])

  useEffect(()=>{const timeout=window.setTimeout(loadSession,0);return()=>window.clearTimeout(timeout)},[loadSession])
  useEffect(()=>{const onUnauthorized=()=>{setAdmin(null);setStatus('unauthenticated')};const onSession=(event)=>{setAdmin(event.detail?.admin||null);setStatus(event.detail?.admin?'authenticated':'unauthenticated')};window.addEventListener('ayudravya:unauthorized',onUnauthorized);window.addEventListener('ayudravya:session',onSession);return()=>{window.removeEventListener('ayudravya:unauthorized',onUnauthorized);window.removeEventListener('ayudravya:session',onSession)}},[])

  const login=useCallback(async(credentials)=>{const data=await authApi.login(credentials);setAdmin(data.admin);setStatus('authenticated');return data},[])
  const logout=useCallback(async()=>{try{await authApi.logout()}finally{setAdmin(null);setStatus('unauthenticated')}},[])
  const value=useMemo(()=>({admin,status,login,logout,refreshSession:loadSession}),[admin,status,login,logout,loadSession])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

