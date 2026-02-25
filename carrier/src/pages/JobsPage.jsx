import { useMemo, useState } from 'react'
import JobCard from '../components/JobCard'

function JobsPage({ jobs }) {
  const [query, setQuery] = useState('')
  const [industry, setIndustry] = useState('All')

  const industries = useMemo(() => ['All', ...new Set(jobs.map((job) => job.industry))], [jobs])

  const filteredJobs = useMemo(() => {
    const searchText = query.trim().toLowerCase()

    return jobs.filter((job) => {
      const matchesIndustry = industry === 'All' || job.industry === industry

      const searchable = [job.title, job.company, job.industry, job.location, ...job.skills]
        .join(' ')
        .toLowerCase()

      const matchesSearch = !searchText || searchable.includes(searchText)
      return matchesIndustry && matchesSearch
    })
  }, [jobs, industry, query])

  return (
    <main className="page-container">
      <section className="hero-block">
        <h1>Explore Virtual Career Opportunities</h1>
        <p>Search by job title, company, skill, or location and connect instantly with employer booths.</p>
      </section>

      <section className="filters-block">
        <input
          type="search"
          value={query}
          placeholder="Search jobs, companies, or skills"
          onChange={(event) => setQuery(event.target.value)}
        />
        <select value={industry} onChange={(event) => setIndustry(event.target.value)}>
          {industries.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </section>

      <section className="jobs-grid" aria-label="Job listing results">
        {filteredJobs.length ? (
          filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
        ) : (
          <p className="empty-state">
            No matching jobs found. Try a different keyword or change the industry filter.
          </p>
        )}
      </section>

      <footer className="page-footer">© 2026 FairFlow Career Platform. All events virtual.</footer>
    </main>
  )
}

export default JobsPage
