# Student Course Registration System

A full-stack student course registration app with a React frontend and API routes that run on **Vercel** (no separate backend host required).

## Live on Vercel

1. Import [github.com/faridafadel/student-course-registration](https://github.com/faridafadel/student-course-registration) on [vercel.com](https://vercel.com)
2. Set **Root Directory** to `client`
3. Deploy — no environment variables needed
4. Remove `VITE_API_URL` if you added it earlier (not used anymore)

## Features

- Registration form (text fields, dropdowns, radio buttons, checkboxes)
- Course catalog with seat availability
- Registrations admin view
- REST API at `/api/*` on the same domain as the site

## Tech Stack

| Layer    | Technology                    |
|----------|-------------------------------|
| Frontend | React 19, Vite                |
| API      | Vercel Serverless Functions   |
| Data     | In-memory (per server instance) |

## Local Development

```bash
cd student-course-registration/client
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API runs on the same port via a Vite dev plugin.

## API Endpoints

| Method | Endpoint             | Description              |
|--------|----------------------|--------------------------|
| GET    | `/api/health`        | Health check             |
| GET    | `/api/courses`       | List all courses         |
| GET    | `/api/registrations` | List registrations       |
| GET    | `/api/stats`         | Registration statistics  |
| POST   | `/api/registrations` | Submit new registration  |

## Project Structure

```
student-course-registration/
├── client/
│   ├── api/           # Vercel serverless routes
│   ├── lib/           # Shared API logic
│   ├── src/           # React app
│   └── vercel.json
└── server/            # Optional — local Express (legacy)
```

## Push updates to GitHub

```bash
cd /Users/farida/student-course-registration
git add .
git commit -m "Fix API for Vercel deployment"
git push
```

Vercel redeploys automatically after each push.

## License

MIT — for educational use.
