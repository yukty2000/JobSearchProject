function formatSalaryRange(min, max) {
  if (min == null || max == null) {
    return 'Salary not specified'
  }

  return `$${Number(min).toLocaleString()} - $${Number(max).toLocaleString()}`
}

function JobCard({ item }) {
  const { job, score } = item

  return (
    <article className="job-card">
      <div className="job-head">
        <h3>{job.name}</h3>
        {typeof score === 'number' ? <span className="score-badge">Score {score}</span> : null}
      </div>

      <div className="job-meta">
        <span>{job.location || 'Location not specified'}</span>
        <span>{job.minYearsExperience}+ years</span>
        <span className="salary-text">{formatSalaryRange(job.salaryMin, job.salaryMax)}</span>
      </div>

      <p>{job.description}</p>

      <div className="skills-wrap">
        {(job.skills || []).map((skill) => (
          <span key={skill} className="skill-chip">
            {skill}
          </span>
        ))}
      </div>
    </article>
  )
}

export default function JobListSection({ title, subtitle, items, isLoading, error }) {
  return (
    <section className="panel results-panel">
      <div className="results-heading">
        <div>
          <h2>{title}</h2>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        <strong>{items.length} jobs</strong>
      </div>

      {isLoading ? <p className="status-text">Loading jobs...</p> : null}
      {error ? <p className="status-text error">{error}</p> : null}

      {!isLoading && !error && items.length === 0 ? (
        <p className="status-text">No jobs found.</p>
      ) : null}

      {!isLoading && !error && items.length > 0 ? (
        <div className="jobs-grid">
          {items.map((item) => (
            <JobCard key={item.job.id} item={item} />
          ))}
        </div>
      ) : null}
    </section>
  )
}
