import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import FiltersPanel from '../components/FiltersPanel'
import JobListSection from '../components/JobListSection'
import Navbar from '../components/Navbar'
import { fetchSearchResults } from '../api/jobsApi'
import { applyFrontendFilters, createDefaultFilters, extractLocationOptions } from '../utils/jobFilters'

function applyFiltersToScoredResults(results, filters) {
  const jobs = results.map((result) => result.job)
  const filteredJobs = applyFrontendFilters(jobs, filters)
  const allowedIds = new Set(filteredJobs.map((job) => job.id))

  return results.filter((result) => allowedIds.has(result.job.id))
}

export default function SearchResultsPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const urlQuery = (searchParams.get('q') || '').trim()

  const [searchText, setSearchText] = useState(urlQuery)
  const [validationMessage, setValidationMessage] = useState('')
  const [results, setResults] = useState([])
  const [filters, setFilters] = useState(createDefaultFilters)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setSearchText(urlQuery)
  }, [urlQuery])

  useEffect(() => {
    let active = true

    async function loadSearchResults() {
      if (!urlQuery) {
        setResults([])
        setError('')
        return
      }

      setIsLoading(true)
      setError('')

      try {
        const data = await fetchSearchResults(urlQuery)
        if (active) {
          setResults(Array.isArray(data) ? data : [])
        }
      } catch (requestError) {
        if (active) {
          setError(requestError.message || 'Failed to load search results.')
        }
      } finally {
        if (active) {
          setIsLoading(false)
        }
      }
    }

    loadSearchResults()

    return () => {
      active = false
    }
  }, [urlQuery])

  const filteredResults = useMemo(() => applyFiltersToScoredResults(results, filters), [results, filters])
  const locationOptions = useMemo(() => extractLocationOptions(results.map((result) => result.job)), [results])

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
        contextLabel="Search Results"
      />

      <main className="content-grid">
        <FiltersPanel filters={filters} onFiltersChange={setFilters} locationOptions={locationOptions} />
        <JobListSection
          title="Matched Jobs"
          subtitle={urlQuery ? `Results for "${urlQuery}"` : 'Use the search bar to find matching jobs.'}
          items={filteredResults}
          isLoading={isLoading}
          error={error}
        />
      </main>
    </div>
  )
}
