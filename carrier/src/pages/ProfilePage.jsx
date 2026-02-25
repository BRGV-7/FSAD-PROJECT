import { useState } from 'react'
import ProfileForm from '../components/ProfileForm'

function ProfilePage({ user, profile, onSaveProfile }) {
  const [saved, setSaved] = useState(false)

  const handleSave = (updatedProfile) => {
    onSaveProfile(updatedProfile)
    setSaved(true)
    setTimeout(() => setSaved(false), 2200)
  }

  return (
    <main className="page-container narrow">
      <section className="hero-block">
        <h1>Build Your Employer-Ready Profile</h1>
        <p>Highlight your strengths and make a strong first impression during fair networking sessions.</p>
        <p className="muted">Signed in as {user?.email}</p>
      </section>
      <section className="profile-card">
        <ProfileForm profile={profile} onSave={handleSave} />
        {saved ? <p className="save-message">Profile saved successfully.</p> : null}
      </section>
    </main>
  )
}

export default ProfilePage
