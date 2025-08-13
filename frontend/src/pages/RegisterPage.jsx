
import React, { useState } from 'react'
import api from '../api'
import { useNavigate } from 'react-router-dom'
export default function RegisterPage(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const nav = useNavigate()
  async function submit(e){
    e.preventDefault()
    try{ await api.post('/register/', { username, password }); alert('Registered - now log in'); nav('/login') }
    catch(err){ console.error(err); alert('Register failed') }
  }
  return (
    <div className="card">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="username" required />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" required />
        <button type="submit">Register</button>
      </form>
    </div>
  )
}
