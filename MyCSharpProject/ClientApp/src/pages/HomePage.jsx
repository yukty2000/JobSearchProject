import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FiltersPanel from '../components/FiltersPanel'
import JobListSection from '../components/JobListSection'
import Navbar from '../components/Navbar'
import { fetchAllJobs } from '../api/jobsApi'
import { applyFrontendFilters, createDefaultFilters, extractLocationOptions } from '../utils/jobFilters'

export default function HomePage() {
  const navigate = useNavigate()
  const [searchText, setSearchText] = useState('')
  const [validationMessage, setValidationMessage] = useState('')
  const [jobs, setJobs] = useState([])
  const [filters, setFilters] = useState(createDefaultFilters)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadJobs() {
      setIsLoading(true)
      setError('')

      try {
        const data = await fetchAllJobs()
        if (active) {
          setJobs(Array.isArray(data) ? data : [])
        }
      } catch (requestError) {
        if (active) {
          setError(requestError.message || 'Failed to load jobs.')
        }
      } finally {
        if (active) {
          setIsLoading(false)
        }
      }
    }

    loadJobs()

    return () => {
      active = false
    }
  }, [])

  const filteredJobs = useMemo(() => applyFrontendFilters(jobs, filters), [jobs, filters])
  const locationOptions = useMemo(() => extractLocationOptions(jobs), [jobs])
  const listItems = useMemo(() => filteredJobs.map((job) => ({ job })), [filteredJobs])

  const handleGo = () => {
    const trimmed = searchText.trim()

    if (!trimmed) {
      setValidationMessage('Please enter a search query before continuing.')
      return
    }

    setValidationMessage('')
    navigate(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  return (
    <div className="page-shell">
      <Navbar
        searchText={searchText}
        onSearchTextChange={setSearchText}
        onGo={handleGo}
        validationMessage={validationMessage}
        contextLabel="Home"
      />

      <main className="content-grid">
        <FiltersPanel filters={filters} onFiltersChange={setFilters} locationOptions={locationOptions} />
        <JobListSection
          title="All Jobs"
          subtitle="Browse all available roles. Filters are applied in the browser."
          items={listItems}
          isLoading={isLoading}
          error={error}
        />
      </main>
    </div>
  )
}
