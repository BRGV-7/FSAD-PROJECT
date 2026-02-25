import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import { mockJobs } from './data/jobs'
import JobsPage from './pages/JobsPage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import SignupPage from './pages/SignupPage'

const USER_KEY = 'fairflow-user'

function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  return children
}

function App() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(USER_KEY)
    return stored ? JSON.parse(stored) : null
  })

  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    skills: '',
    certificates: '',
    bio: '',
    resumeName: '',
  })

  const isAuthenticated = Boolean(user)

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user))
      setProfile((previous) => ({
        ...previous,
        name: previous.name || user.name,
        email: previous.email || user.email,
      }))
    } else {
      localStorage.removeItem(USER_KEY)
    }
  }, [user])

  const handleLogin = (email, password) => {
    if (!email.trim() || !password.trim()) {
      return false
    }

    const loginUser = {
      name: 'FairFlow User',
      email: email.trim(),
    }
    setUser(loginUser)
    return true
  }

  const handleSignup = (name, email, password) => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      return false
    }

    const signupUser = {
      name: name.trim(),
      email: email.trim(),
    }
    setUser(signupUser)
    setProfile((previous) => ({
      ...previous,
      name: signupUser.name,
      email: signupUser.email,
    }))
    return true
  }

  const handleLogout = () => {
    setUser(null)
  }

  const pageWithNavbar = useMemo(
    () =>
      ({ children }) => (
        <div className="app-shell">
          <Navbar user={user} onLogout={handleLogout} />
          {children}
        </div>
      ),
    [user],
  )

  const Layout = pageWithNavbar

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={isAuthenticated ? '/jobs' : '/login'} replace />} />
        <Route
          path="/login"
          element={<LoginPage onLogin={handleLogin} isAuthenticated={isAuthenticated} />}
        />
        <Route path="/signup" element={<SignupPage onSignup={handleSignup} />} />
        <Route
          path="/jobs"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Layout>
                <JobsPage jobs={mockJobs} />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Layout>
                <ProfilePage user={user} profile={profile} onSaveProfile={setProfile} />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
