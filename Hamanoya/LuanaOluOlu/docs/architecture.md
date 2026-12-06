# System Architecture

## Overview

```mermaid
graph TD
    subgraph Clients["Browsers (PWA)"]
        Shop["Customer shop"]
        Admin["Admin panel"]
    end

    subgraph Xserver["Xserver (Business plan)"]
        Apache["Apache reverse proxy (.htaccess)"]
        FE["luana-fe: SvelteKit (adapter-node), PM2 :3201"]
        BE["luana-be: NestJS REST API, PM2 :3200"]
        DB[("MariaDB (MySQL)")]
        Uploads["Uploaded images (outside public_html)"]
    end

    LINE["LINE Platform: Login + Messaging API"]

    Shop --> Apache
    Admin --> Apache
    Apache -- "/api/*, /uploads/*" --> BE
    Apache -- "everything else" --> FE
    FE -- "server-side calls with the session cookie" --> BE
    BE --> DB
    BE --> Uploads
    BE <--> LINE
```

## Frontend: SvelteKit (luana_fe)

- One SvelteKit 2 / Svelte 5 app holds both the customer shop and the admin panel (`/admin`).
- Page data is loaded on the server (`+page.server.ts`), which forwards the customer's cookie to the backend, so the browser never holds a token in JavaScript.
- Small actions (favorite, cart buttons, restock request) go through a `/proxy/*` route with an allowlist; forms (profile, checkout) are form actions.
- `hooks.server.ts` checks the session on every page load and sends the customer to `/login`, `/register` or `/pending` when needed.

## Backend: NestJS (luana_be)

- Modules: `auth` (LINE Login, admin login with a rate limiter), `user`, `category`, `product`, `cart`, `favorite`, `order`, `stamp-card`, `line-message`.
- TypeORM with MariaDB, versioned migrations, Swagger for the API.
- Sessions are httpOnly cookies (`customer_session` for customers, a separate one for admins).
- CLI scripts (`import:users`, `import:products`, `import:orders`, …) import the CSV exports of the old shop; imported rows keep their old ID in `legacy_id`.

## Deployment

- Both apps run on the same Xserver account, each as a PM2 process behind Apache.
- `deploy/update.sh`: `git pull` → `npm ci` → `npm run build` → `pm2 startOrReload`.
- Database migrations run before the new code goes live.

## Testing

- Jest unit tests, integration tests and e2e tests (auth, LINE login, admin, catalog filters).
- Database tests run against a real MariaDB in Testcontainers.
