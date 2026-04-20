# StoreFront Backend

Spring Boot 3.2 REST API for the StoreFront e-commerce application.

## Stack

- Java 21, Spring Boot 3.2
- Spring Web, Data JPA, Security, Validation
- JWT auth (jjwt)
- H2 (dev/test), MySQL (prod)
- springdoc-openapi (Swagger UI)
- Spring Boot Actuator

## Getting Started

```bash
cp ../.env.example ../.env      # adjust values
./mvnw spring-boot:run          # runs with profile=dev by default
```

Then open:

- API health: http://localhost:8080/actuator/health
- Swagger UI: http://localhost:8080/swagger-ui.html
- H2 console: http://localhost:8080/h2-console

## Environment Variables

| Variable                | Default                                | Description                        |
| ----------------------- | -------------------------------------- | ---------------------------------- |
| `SERVER_PORT`           | `8080`                                 | HTTP port                          |
| `SPRING_PROFILES_ACTIVE`| `dev`                                  | `dev` (H2), `prod` (MySQL), `test` |
| `JWT_SECRET`            | (dev default — do **not** use in prod) | HS256 signing key (≥ 32 bytes)     |
| `JWT_EXPIRATION_MS`     | `86400000` (24h)                       | Token lifetime in ms               |
| `CORS_ALLOWED_ORIGINS`  | `http://localhost:5173,...`            | Comma-separated origin list        |
| `DB_URL`                | _(prod only)_                          | JDBC URL                           |
| `DB_USERNAME`           | _(prod only)_                          | DB user                            |
| `DB_PASSWORD`           | _(prod only)_                          | DB password                        |

## Package Layout

```
com.storefront.backend
├── BackendApplication          # Spring Boot entry point
├── config/                     # SecurityConfig, JwtAuthenticationFilter,
│                               # CorsProperties, OpenApiConfig, PasswordEncoderConfig
├── controller/                 # REST controllers (thin; no business logic)
├── dto/                        # Request/response DTOs
│   ├── auth/                   # LoginRequest, RegisterRequest, LoginResponse, ...
│   ├── user/                   # UserResponse
│   └── common/                 # ApiMessage
├── entity/                     # JPA entities (User, Product, Order, ...)
├── exception/                  # GlobalExceptionHandler, domain exceptions
├── repository/                 # Spring Data JPA repositories
├── service/                    # Service interfaces
│   └── impl/                   # Service implementations
└── util/                       # JwtUtil
```

## Testing

```bash
./mvnw test
```

Tests run with the `test` profile (isolated H2, deterministic JWT secret).

## Docker

```bash
docker build -t storefront-backend .
docker run --rm -p 8080:8080 \
  -e JWT_SECRET=change-me-min-32-chars-change-me-min-32 \
  storefront-backend
```
