import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import api from '../services/api'

export default function Register() {
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',        // ✅ Added phone field
    password: ''
  })

  const [err, setErr] = useState('')
  const nav = useNavigate()
  const onChange = (k, v) => setForm(s => ({ ...s, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try {
      const res = await api.post('/auth/register', form)
      // ✅ Redirect to OTP verification page with email_or_phone
      nav(`/verify-otp?email_or_phone=${encodeURIComponent(form.email || form.phone)}`)
    } catch (e) {
      setErr(e.response?.data?.error || 'Registration failed')
    }
  }

  return (
    <div className="grid" style={{ maxWidth: 480, margin: '24px auto' }}>
      <h2 className="header">Create Account</h2>

      {err && (
        <div className="card" style={{ borderColor: '#fecaca' }}>
          ⚠ {err}
        </div>
      )}

      <form className="grid" onSubmit={submit}>
        <input
          className="input"
          placeholder="First name"
          value={form.first_name}
          onChange={e => onChange('first_name', e.target.value)}
          required
        />

        <input
          className="input"
          placeholder="Last name"
          value={form.last_name}
          onChange={e => onChange('last_name', e.target.value)}
          required
        />

        <input
          className="input"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={e => onChange('email', e.target.value)}
          required
        />

        {/* ✅ Added Phone Field */}
        <input
          className="input"
          placeholder="Phone number"
          type="tel"
          value={form.phone}
          onChange={e => onChange('phone', e.target.value)}
          required
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e => onChange('password', e.target.value)}
          required
        />

        <button className="btn primary">Register</button>
      </form>
    </div>
  )
}
