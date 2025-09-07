import { useAuth } from '../context/AuthContext.jsx'

export default function Profile(){
  const { user } = useAuth()
  if (!user) return <p>Please login first.</p>
  return (
    <div className="card" style={{maxWidth:560}}>
      <h2 style={{marginTop:0}}>Profile</h2>
      <div className="grid">
        <div><b>Name:</b> {user.first_name} {user.last_name}</div>
        <div><b>Email:</b> {user.email}</div>
        <div><b>Bio:</b> {user.bio || '—'}</div>
      </div>
    </div>
  )
}
