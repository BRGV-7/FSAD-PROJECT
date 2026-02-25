import { Link, useNavigate } from 'react-router-dom'

function SignupPage({ onSignup }) {
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '')
    const email = String(formData.get('email') || '')
    const password = String(formData.get('password') || '')

    const didSignup = onSignup(name, email, password)
    if (didSignup) {
      navigate('/jobs')
    }
  }

  return (
    <section className="auth-card">
      <h1>Create your FairFlow account</h1>
      <p>Set up your profile and start meeting employers.</p>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          Name
          <input name="name" type="text" placeholder="Your full name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" placeholder="you@example.com" required />
        </label>
        <label>
          Password
          <input name="password" type="password" placeholder="Create password" required />
        </label>
        <button type="submit">Sign Up</button>
      </form>
      <p className="auth-switch">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </section>
  )
}

export default SignupPage
