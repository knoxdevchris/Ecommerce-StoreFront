# Contributing

Thanks for your interest in contributing to StoreFront!

## Quick Start

1. Fork and clone the repo.
2. Create a feature branch: `git checkout -b feat/my-feature`.
3. Copy `.env.example` to `.env` and fill in values.
4. Run the dev stack (see [README.md](README.md)).
5. Make your changes, commit, and push.
6. Open a pull request describing the change.

## Development Workflow

### Backend (Spring Boot, Java 21)

```bash
cd backend
./mvnw spring-boot:run         # run locally
./mvnw test                    # run tests
./mvnw verify                  # full build + tests
```

### Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev                    # dev server on :5173
npm run lint                   # eslint
npm run build                  # production build
```

## Code Style

- `.editorconfig` sets baseline indentation/line-endings — configure your editor.
- Java: follow standard Spring conventions; keep controllers thin, push logic into services.
- React: functional components + hooks; one component per file; PascalCase filenames for components.
- Never commit debug `System.out.println` / `console.log`; use the logging utilities.

## Commits

Use imperative mood and keep commits focused:

- `feat: add product search endpoint`
- `fix: resolve cart total calculation`
- `refactor: extract API client service`
- `docs: update README architecture diagram`

## Testing

All new features should ship with tests where practical:

- Backend: JUnit 5 + Spring Boot Test (see `backend/src/test`).
- Frontend: wire up Vitest or React Testing Library when touching critical flows.

## Reporting Issues

Open a GitHub issue with reproduction steps, expected vs. actual behavior, and
environment details (OS, Node version, Java version).
