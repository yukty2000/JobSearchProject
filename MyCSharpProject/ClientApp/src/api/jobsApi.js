const API_BASE = '/api/job'

async function readJson(response) {
  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(errorText || `Request failed with status ${response.status}`)
  }

  return response.json()
}

export async function fetchAllJobs() {
  const response = await fetch(API_BASE)
  return readJson(response)
}

export async function fetchSearchResults(query) {
  const searchParams = new URLSearchParams({ query })
  const response = await fetch(`${API_BASE}/search?${searchParams.toString()}`)
  return readJson(response)
}
