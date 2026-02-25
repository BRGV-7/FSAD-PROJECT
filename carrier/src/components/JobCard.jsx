const industryIcons = {
  Technology: '💻',
  Healthcare: '🩺',
  Finance: '📈',
  Education: '📚',
  Environmental: '🌿',
  Construction: '🏗️',
}

function JobCard({ job }) {
  return (
    <article className="job-card">
      <div className="job-card-head">
        <span className="industry-icon" aria-hidden="true">
          {industryIcons[job.industry] || '🏢'}
        </span>
        <span className="industry-tag">{job.industry}</span>
      </div>
      <h3>{job.title}</h3>
      <p className="muted">{job.company}</p>
      <p>{job.location}</p>
      <p className="salary">{job.salary}</p>
      <div className="card-actions">
        <button type="button" className="secondary-btn">
          View Booth
        </button>
        <button type="button">Apply Now</button>
      </div>
    </article>
  )
}

export default JobCard
