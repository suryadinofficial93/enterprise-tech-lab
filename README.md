# Enterprise Tech Lab

Enterprise Tech Lab is a developer portfolio application. Its first feature, **System Health Monitor**, provides a live view of the backend API's availability, response time, version, and timestamps.

## Technology stack

- **Frontend:** Angular 22, TypeScript, HTML, CSS
- **Backend:** ASP.NET Core Web API, C#, REST
- **Tooling:** Node.js 22 LTS, npm, .NET 10 SDK, Git (optional)
- **CI/CD:** GitHub Actions builds the API and dashboard and checks frontend dependency advisories on pushes and pull requests to `main`.
- **Persistence:** None; this feature does not require a database

## Folder structure

```text
Enterprise-Tech-Lab/
├── backend/
│   ├── Controllers/       # HTTP endpoint
│   ├── Models/            # API response contract
│   ├── Services/          # Health-check logic and interface
│   ├── Program.cs         # Dependency injection, CORS, error handling
│   └── backend.csproj
├── frontend/
│   ├── src/app/models/    # TypeScript API types
│   ├── src/app/services/  # HTTP client for the backend
│   ├── src/app/           # Responsive dashboard
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js **22.22.3 or later within Node 22** and npm. The Angular CLI is installed locally with the frontend dependencies; a global Angular CLI is not required.
- .NET SDK **10.0**
- A terminal (PowerShell examples below)
- Git is recommended for version control but is not required to run the app.

## Installation

Open a terminal in the project root. Install the frontend dependencies once:

```powershell
cd frontend
npm install
cd ..
```

The backend uses the ASP.NET Core shared framework and restores its dependencies when it first runs.

## Run the backend

From the project root:

```powershell
dotnet run --project backend/backend.csproj --launch-profile http
```

The API listens at `http://localhost:5263`. Stop it with **Ctrl+C**.

## Run the frontend

In a second terminal, from the project root:

```powershell
cd frontend
npm start
```

Open `http://localhost:4200`. The dashboard checks the API on page load; select **Refresh status** to run another check. Keep the backend running for the dashboard to report a healthy status.

The API URL is configured in `frontend/src/environments/environment.ts`. In the Development environment, the backend allows requests from `http://localhost:4200` and `https://localhost:4200`; edit `backend/appsettings.Development.json` if the frontend uses another local origin.

## Continuous integration

`.github/workflows/ci.yml` builds the .NET API and Angular dashboard and runs the npm vulnerability audit when code is pushed to `main` or a pull request targets `main`.

## API endpoint

### `GET /api/health`

Returns HTTP `200 OK` when the health service responds.

Example response:

```json
{
  "applicationName": "Enterprise Tech Lab",
  "status": "Healthy",
  "serverTimestamp": "2026-11-30T12:34:56.789Z",
  "version": "1.0.0"
}
```

`serverTimestamp` is UTC. The dashboard also records the local time of the most recent check and measures elapsed request time in the browser. Unexpected backend exceptions are returned as a generic `application/problem+json` response without exposing internal exception details.
