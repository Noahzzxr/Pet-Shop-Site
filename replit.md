# Replit MD

## Overview

This is a **Pet Shop e-commerce web application** called "Orelha" — a full-stack system for a pet store featuring product browsing/purchasing, service booking (grooming, veterinary care), a shopping cart, user authentication, and an admin dashboard. The UI is in Portuguese (Brazilian), targeting a pet shop business with a modern purple/lilac theme.

The app supports:
- Product catalog with category filtering (Ração, Brinquedos, Higiene, Acessórios)
- Shopping cart with localStorage persistence and checkout flow
- Service booking (Banho, Tosa, Consulta veterinária, Vacinação)
- Contact form
- User registration and login with session-based auth
- Admin dashboard for managing products, viewing orders, and bookings
- Light/dark theme toggle

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Monorepo Structure
The project uses a **three-directory monorepo** pattern:
- `client/` — React frontend (SPA)
- `server/` — Express backend (API + static serving)
- `shared/` — Shared TypeScript types, Zod schemas, and route definitions used by both client and server

### Frontend (`client/`)
- **Framework**: React with TypeScript
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: TanStack React Query for server state; React Context for cart state (persisted to localStorage)
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming (purple/lilac color scheme)
- **Animations**: Framer Motion for page transitions and hover effects
- **Forms**: React Hook Form with Zod resolvers for validation
- **Build Tool**: Vite with React plugin
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend (`server/`)
- **Framework**: Express 5 on Node.js
- **Language**: TypeScript, executed via `tsx` in development
- **Authentication**: Passport.js with Local Strategy, using express-session with PostgreSQL session store (`connect-pg-simple`)
- **Password Hashing**: Node.js crypto `scrypt` with random salts
- **Default Admin**: Auto-created on first login attempt with credentials `admin@petshop.com` / `admin123`
- **API Pattern**: RESTful JSON API under `/api/` prefix. Routes are defined using a shared route definition object (`shared/routes.ts`) that includes paths, methods, input schemas, and response schemas.
- **Authorization**: Admin-only routes check `req.user.role === "admin"`

### Database
- **Database**: PostgreSQL (required — `DATABASE_URL` environment variable must be set)
- **ORM**: Drizzle ORM with `drizzle-zod` for automatic Zod schema generation from table definitions
- **Schema Location**: `shared/schema.ts` — contains all table definitions and insert schemas
- **Migrations**: Drizzle Kit with `db:push` command for schema synchronization
- **Tables**: `users`, `products`, `services`, `orders`, `order_items`, `bookings`, `contacts`
- **Session Store**: PostgreSQL-backed via `connect-pg-simple`

### Shared Layer (`shared/`)
- `schema.ts` — Drizzle table definitions, relations, insert schemas (Zod), and TypeScript types
- `routes.ts` — Centralized API route definitions with paths, HTTP methods, Zod input/output schemas. Both client and server import from here to ensure type safety across the stack.

### Build Process
- **Development**: `tsx server/index.ts` runs the server which sets up Vite dev middleware for HMR
- **Production Build**: Custom build script (`script/build.ts`) that:
  1. Builds the client with Vite (output to `dist/public/`)
  2. Bundles the server with esbuild (output to `dist/index.cjs`)
  3. Selectively bundles key dependencies to reduce cold start times
- **Production Start**: `node dist/index.cjs` serves the built client as static files

### Key Design Decisions

1. **Shared route definitions**: The `shared/routes.ts` file acts as a contract between frontend and backend. Both sides reference the same path strings, Zod schemas for request validation, and response parsing. This eliminates API drift.

2. **Cart via Context + LocalStorage**: Cart state doesn't require server persistence. Using React Context with localStorage sync keeps it simple and works for guest users.

3. **Session-based auth over JWT**: The app uses traditional server-side sessions stored in PostgreSQL. This simplifies auth logic and works well for a server-rendered-compatible SPA.

4. **shadcn/ui components**: Components are copied into the project (not imported from a package), allowing full customization. They live in `client/src/components/ui/`.

## External Dependencies

### Required Services
- **PostgreSQL Database**: Required. Must be provisioned and connected via `DATABASE_URL` environment variable. Used for all data storage and session management.

### Key NPM Packages
- **Frontend**: React, Wouter, TanStack React Query, Framer Motion, React Hook Form, Zod, shadcn/ui (Radix UI primitives), Tailwind CSS, Embla Carousel, date-fns, Lucide React icons
- **Backend**: Express 5, Passport.js, passport-local, express-session, connect-pg-simple, Drizzle ORM, pg (node-postgres), nanoid
- **Shared**: Zod, drizzle-zod
- **Build**: Vite, esbuild, tsx, TypeScript

### Environment Variables
- `DATABASE_URL` — PostgreSQL connection string (required)
- `SESSION_SECRET` — Secret for express-session (defaults to "petshop_secret" if not set)

### External Assets
- Google Fonts: DM Sans, Outfit (loaded via CSS import)
- Unsplash images (referenced in templates for product/service imagery)