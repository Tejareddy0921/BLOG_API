import { useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    user: '',
    password: '',
  })
  const [status, setStatus] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const user = formData.user.trim()
    const password = formData.password.trim()

    if (!user || !password) {
      setStatus({
        type: 'error',
        message: 'User and password are required.',
      })
      return
    }

    setIsLoading(true)
    setStatus(null)

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ user, password }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.detail ?? 'Unable to sign in.')
      }

      setStatus({
        type: 'success',
        message: `${result.message}. Welcome, ${result.user}!`,
      })
      onLogin?.(result.user)
      setFormData((currentData) => ({
        ...currentData,
        password: '',
      }))
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message,
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-panel" aria-labelledby="login-title">
        <div className="login-copy">
          <p className="eyebrow">Blog account</p>
          <h1 id="login-title">Sign in</h1>
          <p>
            Existing users are signed in. New users are created automatically
            with the same form.
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="user">User</label>
          <input
            id="user"
            name="user"
            type="text"
            value={formData.user}
            onChange={handleChange}
            autoComplete="username"
            placeholder="Enter username"
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            placeholder="Enter password"
          />

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Please wait...' : 'Continue'}
          </button>

          {status && (
            <p className={`form-status ${status.type}`} role="status">
              {status.message}
            </p>
          )}
        </form>
      </section>
    </main>
  )
}

export default Login
