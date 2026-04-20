# StoreFront Frontend

A modern React + Vite single-page app that consumes the StoreFront Spring Boot API.

## Stack

- React 18, Vite 4, React Router DOM 6
- Bootstrap 5 + React Bootstrap
- ESLint + Prettier
- Dockerfile + nginx for production

## Getting Started

```bash
cp .env.example .env     # adjust VITE_API_BASE_URL if needed
npm install
npm run dev              # http://localhost:5173
```

## Scripts

| Script             | Purpose                           |
| ------------------ | --------------------------------- |
| `npm run dev`      | Start the Vite dev server         |
| `npm run build`    | Production build to `dist/`       |
| `npm run preview`  | Preview the production build      |
| `npm run lint`     | ESLint                            |
| `npm run format`   | Format with Prettier              |

## Project Layout

```
src/
├── components/
│   ├── common/        # Reusable UI (ErrorBoundary, LoadingSpinner, ErrorMessage)
│   ├── layout/        # Layout + Navbar
│   └── routing/       # ProtectedRoute, GuestRoute
├── config/            # env.js (typed access to env vars)
├── constants/         # ROUTES, STORAGE_KEYS
├── contexts/          # AuthContext
├── hooks/             # Reusable hooks (useAsync)
├── pages/             # Route components
├── services/          # API layer (apiClient + per-resource services)
├── utils/             # Formatters, helpers
├── App.jsx
├── App.css
└── main.jsx
```

### Service layer

All network calls go through `services/apiClient.js`, which:

- Reads the base URL from `VITE_API_BASE_URL`
- Adds the JWT `Authorization` header when `{ auth: true }` is passed
- Normalizes errors into `ApiError` instances so components just read `error.message`

Per-resource helpers (`authService`, `productService`, `cartService`) keep
endpoint paths in one place and give components a typed-ish API surface.

## Environment Variables

| Variable             | Default                       | Description                             |
| -------------------- | ----------------------------- | --------------------------------------- |
| `VITE_API_BASE_URL`  | `http://localhost:8080/api`   | Base URL for backend API                |
| `VITE_API_PROXY`     | _(unset)_                     | If set, dev server proxies `/api` there |

## Docker

```bash
docker build -t storefront-frontend .
docker run -p 5173:80 storefront-frontend
```

The Dockerfile uses a Node build stage followed by an nginx runtime stage that
serves the built SPA with proper asset caching.
