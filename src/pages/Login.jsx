import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Leaf, LockKeyhole, Mail } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../context/authContextValue'
import '../styles/auth.css'

const schema=z.object({email:z.email('Enter a valid email address').max(254),password:z.string().min(12,'Password must contain at least 12 characters').max(200)})

function Login(){
  const {status,login}=useAuth();const navigate=useNavigate();const location=useLocation();const [showPassword,setShowPassword]=useState(false);const [apiError,setApiError]=useState('')
  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm({resolver:zodResolver(schema),defaultValues:{email:'',password:''}})
  if(status==='authenticated')return <Navigate to="/dashboard" replace/>
  const submit=async(values)=>{setApiError('');try{await login(values);navigate(location.state?.from?.pathname||'/dashboard',{replace:true})}catch(error){setApiError(error.userMessage||'Unable to sign in. Check the API server and your credentials.')}}
  return <main className="login-page"><div className="login-brand"><div><i><Leaf/></i><span><strong>Ayudravya</strong><small>Inventory Management</small></span></div><section><p>SECURE ADMIN WORKSPACE</p><h1>Business clarity,<br/><em>beautifully managed.</em></h1><span>Inventory, orders, payments and courier operations in one private workspace.</span></section><footer>Protected by role-based access and short-lived sessions.</footer></div><motion.form className="login-card" onSubmit={handleSubmit(submit)} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}><header><p>WELCOME BACK</p><h2>Administrator sign in</h2><span>Use your authorized Ayudravya administrator account.</span></header>{apiError&&<div className="login-error" role="alert">{apiError}</div>}<label>Email address<div><Mail/><input type="email" autoComplete="username" {...register('email')} placeholder="admin@example.com"/></div>{errors.email&&<small>{errors.email.message}</small>}</label><label>Password<div><LockKeyhole/><input type={showPassword?'text':'password'} autoComplete="current-password" {...register('password')}/><button type="button" onClick={()=>setShowPassword((current)=>!current)} aria-label={showPassword?'Hide password':'Show password'}>{showPassword?<EyeOff/>:<Eye/>}</button></div>{errors.password&&<small>{errors.password.message}</small>}</label><button className="login-submit" type="submit" disabled={isSubmitting}>{isSubmitting?'Signing in…':'Sign in securely'}</button><p className="login-api-note">API: {import.meta.env.VITE_API_BASE_URL||'http://localhost:4317'}</p></motion.form></main>
}

export default Login
