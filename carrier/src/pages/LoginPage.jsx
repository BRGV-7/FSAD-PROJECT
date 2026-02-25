import { Link, Navigate, useNavigate } from 'react-router-dom'

function LoginPage({ onLogin, isAuthenticated }) {
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') || '')
    const password = String(formData.get('password') || '')

    const didLogin = onLogin(email, password)
    if (didLogin) {
      navigate('/jobs')
    }
  }

  if (isAuthenticated) {
    return <Navigate to="/jobs" replace />
  }

  return (
    <section className="auth-card">
      <h1>Welcome to FairFlow</h1>
      <p>Sign in to join virtual career fairs and connect with recruiters.</p>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          Email
          <input name="email" type="email" placeholder="you@example.com" required />
        </label>
        <label>
          Password
          <input name="password" type="password" placeholder="Enter password" required />
        </label>
        <button type="submit">Login</button>
      </form>
      <p className="auth-switch">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </section>
  )
}

export default LoginPage
