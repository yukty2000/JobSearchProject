# MyCSharpProject

A full-stack job search prototype built with:
- ASP.NET Core Web API (`net10.0`)
- React + Vite frontend (`ClientApp`)

## Basic Site Functionalities

1. Home page
- Lists all jobs from the backend.
- Has a top navbar with search input and Go button.
- Includes frontend filters for:
  - Salary range
  - Location
  - Minimum years of experience

2. Search results page
- Opens when user searches from the navbar.
- Fetches matching jobs from backend search API.
- Shows search score per result.
- Keeps the search text populated from URL query (`/search?q=...`).
- Includes the same frontend filters as Home.

3. Frontend-only filtering
- Filters are applied in the React app (not sent as backend filter params).
- Works on top of current loaded dataset:
  - Home filters all jobs
  - Search page filters search matches

4. Job APIs
- Get all jobs
- Get job by id
- Search jobs by query

## Project Structure

- `Program.cs` - API startup and DI registrations
- `Controllers/JobController.cs` - job endpoints
- `Services/` - job store, job service, search service
- `Helpers/` - tokenization and search scoring helpers
- `Models/` - request/response and domain models
- `ClientApp/` - React UI (views, components, filters)

## Run the Backend

From the project root (`MyCSharpProject/`):

```bash
dotnet restore
dotnet build
dotnet run
```

Default local URL from launch settings:
- `http://localhost:5202`
- `https://localhost:7011`

## Run the Frontend

From `ClientApp/`:

```bash
npm install
npm run dev
```

Vite dev server runs separately and proxies `/api/*` requests to backend (`http://localhost:5202`).

## API Endpoints

Base path: `http://localhost:5202`

1. Get all jobs
```http
GET /api/job
```

2. Get job by id
```http
GET /api/job/{id}
```

3. Search jobs
```http
GET /api/job/search?query=net
```

## Example Calls

```bash
curl "http://localhost:5202/api/job"
curl "http://localhost:5202/api/job/1"
curl "http://localhost:5202/api/job/search?query=.net"
```

## Notes

- Search endpoint is `GET` only.
- If you call search with `POST`, API returns `405 Method Not Allowed`.
- Frontend requires backend running for live data.
