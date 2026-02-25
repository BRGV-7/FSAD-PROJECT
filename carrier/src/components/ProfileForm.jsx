import { useState } from 'react'

function ProfileForm({ profile, onSave }) {
  const [formData, setFormData] = useState(profile)
  const [resumeName, setResumeName] = useState(profile.resumeName || '')

  const updateField = (field, value) => {
    setFormData((previous) => ({ ...previous, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSave({ ...formData, resumeName })
  }

  const handleResumeUpload = (event) => {
    const file = event.target.files?.[0]
    setResumeName(file ? file.name : '')
  }

  return (
    <form className="profile-form" onSubmit={handleSubmit}>
      <label>
        Full Name
        <input
          type="text"
          value={formData.name}
          onChange={(event) => updateField('name', event.target.value)}
          placeholder="Enter your full name"
          required
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={formData.email}
          onChange={(event) => updateField('email', event.target.value)}
          placeholder="Enter your email"
          required
        />
      </label>

      <label>
        Skills and Capabilities
        <textarea
          value={formData.skills}
          onChange={(event) => updateField('skills', event.target.value)}
          placeholder="Example: React, SQL, communication, problem-solving"
        />
      </label>

      <label>
        Certificates
        <textarea
          value={formData.certificates}
          onChange={(event) => updateField('certificates', event.target.value)}
          placeholder="List certifications, workshops, and achievements"
        />
      </label>

      <label>
        Resume Upload
        <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} />
      </label>
      {resumeName ? <p className="upload-note">Selected file: {resumeName}</p> : null}

      <label>
        Bio / Other Info
        <textarea
          value={formData.bio}
          onChange={(event) => updateField('bio', event.target.value)}
          placeholder="Tell employers about your goals and strengths"
        />
      </label>

      <button type="submit">Save Profile</button>
    </form>
  )
}

export default ProfileForm
