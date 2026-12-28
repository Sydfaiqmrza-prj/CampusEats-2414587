import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from 'firebase/auth'
import { auth } from '../firebase.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

function LoginPage() {
  const online = useOnlineStatus()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!online) return
    setError('')
    setBusy(true)
    try {
      await signInWithEmailAndPassword(auth, email, password)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Could not log in.')
    } finally {
      setBusy(false)
    }
  }

  async function handleGoogle() {
    if (!online) return
    setError('')
    setBusy(true)
    try {
      await signInWithPopup(auth, new GoogleAuthProvider())
      navigate('/')
    } catch (err) {
      setError(err.message || 'Google sign-in failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="auth-page">
      <h1>Log in</h1>
      {!online && (
        <p className="field-error">You need a connection to log in.</p>
      )}
      {error && <p className="field-error">{error}</p>}
      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button type="submit" className="btn" disabled={busy || !online}>
          {busy ? 'Logging in...' : 'Log in'}
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={handleGoogle}
          disabled={busy || !online}
        >
          Continue with Google
        </button>
      </form>
      <p>
        Need an account? <Link to="/register">Register</Link>
      </p>
    </section>
  )
}

export default LoginPage