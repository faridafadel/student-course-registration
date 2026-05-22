# Student Course Registration System

A full-stack web application for student course registration with a React frontend, Express API backend, and SQLite database.

## Live Demo

After deployment, your live URL will appear here (e.g. `https://student-course-registration.onrender.com`).

## Features

- **Registration form** with text fields, dropdowns, radio buttons, checkboxes, and submit button
- **Course catalog** with availability and department grouping
- **Admin view** listing all submitted registrations
- **REST API** for courses, registrations, and stats
- **Responsive design** for mobile and desktop

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 19, Vite                      |
| Backend  | Node.js, Express                    |
| Database | SQLite (better-sqlite3)             |
| Deploy   | Render (or any Node.js host)        |

## Local Development

### Prerequisites

- Node.js 18+

### Setup

```bash
cd student-course-registration
npm install
cd server && npm install
cd ../client && npm install
```

### Run (development)

Terminal 1 — API server:

```bash
cd server && npm run dev
```

Terminal 2 — React dev server (proxies `/api` to port 3001):

```bash
cd client && npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Run (production locally)

```bash
cd client && npm run build
cd ../server && npm start
```

Open [http://localhost:3001](http://localhost:3001).

## API Endpoints

| Method | Endpoint             | Description              |
|--------|----------------------|--------------------------|
| GET    | `/api/health`        | Health check             |
| GET    | `/api/courses`       | List all courses         |
| GET    | `/api/registrations` | List registrations       |
| GET    | `/api/stats`         | Registration statistics  |
| POST   | `/api/registrations` | Submit new registration  |

### POST `/api/registrations` body

```json
{
  "studentId": "STU-2026-001",
  "fullName": "Jane Doe",
  "email": "jane@university.edu",
  "phone": "+15550000000",
  "academicYear": "junior",
  "program": "computer-science",
  "registrationType": "full-time",
  "paymentMethod": "financial-aid",
  "newsletter": true,
  "termsAccepted": true,
  "notes": "Optional notes",
  "courseIds": [1, 2]
}
```

## Deployment (Render)

1. Push this repository to GitHub.
2. Sign in at [render.com](https://render.com) and create a **New Web Service**.
3. Connect your GitHub repo.
4. Render will detect `render.yaml` automatically, or use:
   - **Build Command:** `npm install && cd client && npm install && npm run build && cd ../server && npm install`
   - **Start Command:** `cd server && npm start`
5. Deploy. Your app will be available at `https://<your-service>.onrender.com`.

> **Note:** On Render's free tier, the SQLite database resets when the service redeploys. For persistent production data, connect a managed database (e.g. Render PostgreSQL or Supabase) and update `server/db.js`.

## Project Structure

```
student-course-registration/
├── client/          # React frontend (Vite)
├── server/          # Express API + SQLite
├── render.yaml      # Render deployment config
└── README.md
```

## License

MIT — for educational use.
