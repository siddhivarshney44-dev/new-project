import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const API = 'http://localhost:5000/api'

export default function Auth({ navigate }) {
  const [isLogin, setIsLogin] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const { login } = useAuth()

  const handle = async () => {
    const endpoint = isLogin ? '/auth/login' : '/auth/register'
    const res = await fetch(`${API}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const data = await res.json()
    if (res.ok) {
      login(data.user, data.token)
      navigate('home')
    } else {
      alert(data.message)
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '60px auto', padding: '30px', border: '1px solid #ddd', borderRadius: '10px' }}>
      <h2>{isLogin ? 'Login' : 'Register'}</h2>
      {!isLogin && <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={input} />}
      <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={input} />
      <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} style={input} />
      <button onClick={handle} style={{ width: '100%', padding: '12px', background: '#111', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
        {isLogin ? 'Login' : 'Register'}
      </button>
      <p style={{ textAlign: 'center', marginTop: '16px', cursor: 'pointer', color: '#555' }} onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Don't have an account? Register" : 'Already have an account? Login'}
      </p>
    </div>
  )
}

const input = { display: 'block', width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }