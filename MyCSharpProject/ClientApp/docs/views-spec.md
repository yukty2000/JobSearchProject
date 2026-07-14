# Job Search Frontend View Spec (Boilerplate)

## 1. Objective
Define a simple, implementation-ready view spec for a React client with:
- Home page listing all jobs
- SearchResults page listing matched jobs
- Shared top navbar with search box + Go button
- Frontend-only filters: salary range, location, years of experience

## 2. Scope
In scope:
- View structure
- Routing behavior
- Component responsibilities
- Frontend filtering logic
- Basic UX states and acceptance criteria

Out of scope:
- Backend API schema changes
- Authentication/authorization
- Pagination and sorting (can be added later)

## 3. Routes
- `/` -> Home page
- `/search` -> SearchResults page

Query string contract:
- `q`: search text

Examples:
- `/`
- `/search?q=dotnet`

## 4. Shared Layout
Both views use a shared top-level layout:
- `Navbar`
- `FiltersPanel`
- `JobListSection`

Suggested container structure:
- `AppLayout`
  - `Navbar`
  - `main`
    - `FiltersPanel`
    - `JobListSection`

## 5. View Specifications

### 5.1 Home Page (`/`)
Purpose:
- Display all available jobs by default.

UI:
- Navbar at top with:
  - Search input
  - Go button
- Filters section below navbar with:
  - Salary range filter
  - Location filter
  - Years of experience filter
- Jobs list below filters

Data behavior:
- Initial dataset = all jobs fetched from jobs endpoint.
- Filters apply on frontend only.
- Search is not auto-executed from Home input typing.
- Clicking Go navigates to SearchResults with query string.

Example flow:
- User types `react` in search box on Home
- User clicks Go
- App navigates to `/search?q=react`

### 5.2 SearchResults Page (`/search?q=...`)
Purpose:
- Display jobs matching query.

UI:
- Same Navbar with search input pre-populated from `q`
- Same Filters section
- Results list for matched jobs

Data behavior:
- On page load, run search request with `q`.
- Receive matched jobs from backend search endpoint.
- Apply filters on frontend over the matched result set.
- Clicking Go with updated input reruns search and updates URL query.

## 6. Components (Boilerplate)

### 6.1 Navbar
Props:
- `searchText: string`
- `onSearchTextChange(value: string): void`
- `onGo(): void`

Behavior:
- Input reflects current page state
- Go button triggers navigation/search action
- Enter key should behave same as Go button

### 6.2 FiltersPanel
Props:
- `filters: FiltersState`
- `onFiltersChange(next: FiltersState): void`
- `locationOptions: string[]`

Fields:
- `salaryMin?: number`
- `salaryMax?: number`
- `locations: string[]`
- `minYearsExperience?: number`

Behavior:
- Updates filter state immediately
- Does not call backend
- Supports clear/reset all

### 6.3 JobListSection
Props:
- `jobs: Job[]`
- `isLoading: boolean`
- `error?: string`

States:
- Loading state
- Error state
- Empty state (`No jobs found`)
- Populated list state

## 7. Frontend Filtering Rules
Apply filters in this order on client-side list:
1. Salary range
2. Location
3. Years of experience

Detailed rules:
- Salary filter:
  - Include job if salary ranges overlap.
  - Overlap condition:
    - `job.salaryMax >= filters.salaryMin` (when `salaryMin` exists)
    - `job.salaryMin <= filters.salaryMax` (when `salaryMax` exists)
- Location filter:
  - If no locations selected, do not filter.
  - If selected, include job when `job.location` matches any selected location (case-insensitive).
- Years of experience filter:
  - If value provided, include job where `job.minYearsExperience >= filters.minYearsExperience`.

## 8. Data Contracts (Frontend)

### 8.1 Job
Minimum fields used by UI:
- `id: number`
- `name: string`
- `description: string`
- `salaryMin: number`
- `salaryMax: number`
- `minYearsExperience: number`
- `location?: string`
- `skills: string[]`

### 8.2 Search Result
If search endpoint returns scored data:
- `job: Job`
- `score: number`

UI extraction strategy:
- Home list uses `Job[]`
- SearchResults list maps `SearchResult[]` to `Job[]` for rendering

## 9. State Model (Suggested)

Global/page state:
- `searchText: string`
- `allJobs: Job[]`
- `searchResults: Job[]`
- `filters: FiltersState`
- `isLoading: boolean`
- `error?: string`

Derived state:
- `displayedJobs = applyFrontendFilters(baseJobs, filters)`
  - Home: `baseJobs = allJobs`
  - SearchResults: `baseJobs = searchResults`

## 10. API Usage (Current)
- Home fetch all jobs: `GET /api/job`
- Search fetch matched jobs: `GET /api/job/search?query={q}`

## 11. Acceptance Criteria
1. Home page shows all jobs after load.
2. Navbar appears on both Home and SearchResults.
3. Clicking Go from Home navigates to SearchResults with `q`.
4. SearchResults navbar input is pre-filled from URL query.
5. Filters are applied client-side only on currently loaded list.
6. Changing filters updates visible jobs without API call.
7. Empty state is shown when no jobs remain after filtering.
8. Search with empty query does not navigate; show lightweight validation.

## 12. Implementation Notes (Optional)
- Use React Router for route + query params.
- Keep filters in component state or context.
- Add a pure utility function:
  - `applyFrontendFilters(jobs: Job[], filters: FiltersState): Job[]`
- Add unit tests for filtering utility.
