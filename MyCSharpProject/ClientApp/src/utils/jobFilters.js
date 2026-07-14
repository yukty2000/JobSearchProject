function toNumber(value) {
  if (value === '' || value === null || value === undefined) {
    return null
  }

  const parsed = Number(value)
  return Number.isNaN(parsed) ? null : parsed
}

export function extractLocationOptions(jobs) {
  const unique = new Set()

  jobs.forEach((job) => {
    if (job.location && String(job.location).trim()) {
      unique.add(String(job.location).trim())
    }
  })

  return Array.from(unique).sort((a, b) => a.localeCompare(b))
}

export function createDefaultFilters() {
  return {
    salaryMin: '',
    salaryMax: '',
    locations: [],
    minYearsExperience: '',
  }
}

export function applyFrontendFilters(jobs, filters) {
  const salaryMin = toNumber(filters.salaryMin)
  const salaryMax = toNumber(filters.salaryMax)
  const minYearsExperience = toNumber(filters.minYearsExperience)
  const selectedLocations = new Set(
    (filters.locations || []).map((location) => String(location).trim().toLowerCase()),
  )

  return jobs.filter((job) => {
    if (salaryMin !== null && job.salaryMax < salaryMin) {
      return false
    }

    if (salaryMax !== null && job.salaryMin > salaryMax) {
      return false
    }

    if (selectedLocations.size > 0) {
      const normalizedLocation = String(job.location || '').trim().toLowerCase()
      if (!selectedLocations.has(normalizedLocation)) {
        return false
      }
    }

    if (minYearsExperience !== null && job.minYearsExperience < minYearsExperience) {
      return false
    }

    return true
  })
}
