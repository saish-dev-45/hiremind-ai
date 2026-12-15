import { useEffect, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

function App() {
  const [mode, setMode] = useState('signin')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [user, setUser] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('hiremind_token')
    if (token) {
      loadProfile(token)
    }
  }, [])

  async function loadProfile(token) {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()

      if (!response.ok) {
        localStorage.removeItem('hiremind_token')
        throw new Error(data.detail || 'Session expired')
      }

      setUser(data)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))
  }

  function switchMode(nextMode) {
    setMode(nextMode)
    setError('')
    setMessage('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    const isSignup = mode === 'signup'
    const payload = isSignup
      ? form
      : { email: form.email, password: form.password }

    try {
      const response = await fetch(`${API_URL}/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Request failed')
      }

      if (isSignup) {
        setForm({ name: '', email: form.email, password: '' })
        setMode('signin')
        setMessage('Account created. Please sign in.')
      } else {
        localStorage.setItem('hiremind_token', data.access_token)
        await loadProfile(data.access_token)
      }
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem('hiremind_token')
    setUser(null)
    setForm({ name: '', email: '', password: '' })
  }

  if (user) {
    return (
      <main className="page">
        <section className="dashboard">
          <div className="brand-row">
            <div className="brand-mark">HM</div>
            <span>HireMind AI</span>
          </div>

          <div className="profile-card">
            <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
            <p className="eyebrow">Welcome back</p>
            <h1>{user.name}</h1>
            <p className="email">{user.email}</p>
            <div className="status">
              <span className="status-dot" />
              Account active
            </div>
            <button className="secondary-button" type="button" onClick={logout}>
              Sign out
            </button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="page">
      <section className="auth-layout">
        <aside className="welcome-panel">
          <div className="brand-row light">
            <div className="brand-mark">HM</div>
            <span>HireMind AI</span>
          </div>
          <div className="welcome-copy">
            <p className="eyebrow light-text">AI-powered recruitment</p>
            <h1>Meet talent.<br />Build the future.</h1>
            <p>Connect smarter, hire faster, and make every conversation count.</p>
          </div>
          <div className="feature-list">
            <div><span>01</span> Intelligent matching</div>
            <div><span>02</span> Structured interviews</div>
            <div><span>03</span> Faster decisions</div>
          </div>
        </aside>

        <section className="form-panel">
          <div className="auth-card">
            <p className="eyebrow">{mode === 'signin' ? 'Welcome back' : 'Get started'}</p>
            <h2>{mode === 'signin' ? 'Sign in to your account' : 'Create your account'}</h2>

            <div className="mode-switch" aria-label="Authentication mode">
              <button
                type="button"
                className={mode === 'signin' ? 'active' : ''}
                onClick={() => switchMode('signin')}
              >
                Sign in
              </button>
              <button
                type="button"
                className={mode === 'signup' ? 'active' : ''}
                onClick={() => switchMode('signup')}
              >
                Sign up
              </button>
            </div>

            {message && <div className="notice success">{message}</div>}
            {error && <div className="notice error">{error}</div>}

            <form onSubmit={handleSubmit}>
              {mode === 'signup' && (
                <label>
                  Full name
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Alex Morgan"
                    required
                  />
                </label>
              )}

              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="alex@example.com"
                  required
                />
              </label>

              <label>
                Password
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={updateField}
                  placeholder="Enter your password"
                  required
                />
              </label>

              <button className="primary-button" type="submit" disabled={loading}>
                {loading
                  ? 'Please wait...'
                  : mode === 'signin'
                    ? 'Sign in'
                    : 'Create account'}
              </button>
            </form>
          </div>
        </section>
      </section>
    </main>
  )
}

export default App
