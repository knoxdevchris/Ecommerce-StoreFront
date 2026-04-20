# StoreFront

Full-stack e-commerce application with a Spring Boot REST API and a React + Vite SPA.

## Architecture at a glance

```
                ┌──────────────────────┐        HTTP (JSON, JWT)        ┌──────────────────────┐
                │  React + Vite SPA    │ ─────────────────────────────► │  Spring Boot 3.2 API │
                │  (bootstrap, RR v6)  │ ◄───────────────────────────── │  (Spring Security,   │
                └──────────┬───────────┘                                │   Data JPA, JWT)     │
                           │                                            └──────────┬───────────┘
                           │                                                       │
                      localStorage                                                 ▼
                      (JWT + user)                                         ┌──────────────┐
                                                                           │  H2 (dev) /  │
                                                                           │  MySQL (prod)│
                                                                           └──────────────┘
```

## Repository layout

```
Ecommerce-StoreFront/
├── .github/workflows/       # CI (backend build/test, frontend lint/build)
├── .vscode/                 # Workspace editor settings + recommended extensions
├── backend/                 # Spring Boot REST API (Java 21)
│   ├── src/main/java/com/storefront/backend/
│   │   ├── config/          # Security, CORS, JWT filter, OpenAPI
│   │   ├── controller/      # REST endpoints (auth, products, cart, orders, ...)
│   │   ├── dto/             # Request/response DTOs (auth, user, common)
│   │   ├── entity/          # JPA entities
│   │   ├── exception/       # GlobalExceptionHandler + domain exceptions
│   │   ├── repository/      # Spring Data JPA repositories
│   │   ├── service/ + impl/ # Service interfaces and implementations
│   │   └── util/            # JwtUtil
│   ├── src/main/resources/  # application.properties + profile overrides
│   ├── Dockerfile
│   └── pom.xml
├── frontend/                # React 18 + Vite 4 SPA
│   ├── src/
│   │   ├── components/      # common/ (ErrorBoundary, spinners), layout/, routing/
│   │   ├── config/          # env.js
│   │   ├── constants/       # ROUTES, STORAGE_KEYS
│   │   ├── contexts/        # AuthContext
│   │   ├── hooks/           # useAsync, ...
│   │   ├── pages/           # Route components
│   │   ├── services/        # apiClient + per-resource services
│   │   └── utils/           # formatters
│   ├── Dockerfile           # Multi-stage nginx build
│   └── package.json
├── Images/                  # README screenshots
├── docker-compose.yml       # End-to-end local stack
├── .env.example             # Shared environment variables
├── .editorconfig
├── .gitignore
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## Getting started

### Prerequisites

- **Java 21** (Temurin recommended)
- **Node.js 18+** & **npm**
- *(optional)* **Docker** & **docker compose** for the full stack

### 1. Configure environment

```bash
cp .env.example .env
# edit .env and set at least JWT_SECRET to something ≥ 32 chars
```

### 2. Backend

```bash
cd backend
./mvnw spring-boot:run        # http://localhost:8080
```

Useful endpoints:

- Health: http://localhost:8080/actuator/health
- Swagger UI: http://localhost:8080/swagger-ui.html
- H2 console: http://localhost:8080/h2-console (dev profile only)

### 3. Frontend

```bash
cd frontend
cp .env.example .env          # adjust VITE_API_BASE_URL if needed
npm install
npm run dev                   # http://localhost:5173
```

### 4. (Optional) Full stack via Docker

```bash
docker compose up --build
```

## Features

- User registration, login, JWT authentication
- Product catalog with category/brand filters and search
- Cart management (add, remove, quantities)
- Order lifecycle endpoints (pending → processing → shipped → delivered → cancelled)
- Global exception handling with consistent `ErrorResponse` JSON
- OpenAPI 3 spec + Swagger UI for interactive API docs
- Spring Boot Actuator health/info endpoints

## API surface (high level)

| Area       | Endpoint prefix    | Notes                                 |
| ---------- | ------------------ | ------------------------------------- |
| Auth       | `/api/auth`        | `register`, `login`, `change-password`|
| Products   | `/api/products`    | Public read, authenticated writes     |
| Categories | `/api/categories`  |                                       |
| Cart       | `/api/cart`        | Authenticated                         |
| Orders     | `/api/orders`      | Authenticated                         |
| Users      | `/api/users`       | Authenticated                         |

See the Swagger UI for full request/response schemas.

## Tech stack

**Backend** · Java 21 · Spring Boot 3.2 · Spring Security · Spring Data JPA · Hibernate · H2 / MySQL · jjwt · springdoc-openapi · Actuator

**Frontend** · React 18 · Vite 4 · React Router DOM 6 · Bootstrap 5 · React Bootstrap

**Tooling** · Maven wrapper · ESLint · Prettier · EditorConfig · Docker (multi-stage for both apps) · GitHub Actions CI

## Screenshots

| Home                                                | Login                                                | Register                                                |
| --------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------- |
| ![Home](Images/StoreFrontHomePage.png)              | ![Login](Images/StoreFrontLoginPage.png)             | ![Register](Images/StoreFrontRegisterPage.png)          |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
