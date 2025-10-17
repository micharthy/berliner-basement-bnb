# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Architecture Overview

This is a **fullstack monorepo** for a basement rental platform in Berlin, with separate frontend and backend applications orchestrated via Docker.

**Frontend**: React + TypeScript + Vite (located in `/src`)
**Backend**: Express.js + PostgreSQL (located in `/backend`)
**Database**: PostgreSQL 13 with predefined schema

### Key Technology Stack
- **Frontend**: React 18.3, TypeScript 5.8, Vite 5.4, shadcn-ui, Tailwind CSS, React Router v6, TanStack Query, React Hook Form + Zod
- **Backend**: Express 4.18, PostgreSQL (pg 8.11), Google Auth Library
- **Infrastructure**: Docker, Docker Compose, Nginx (production)

## Development Commands

### Starting Development
```bash
# Start all services (frontend, backend, database)
npm run dev

# Stop all services
npm run dev:down
```

**Development URLs**:
- Frontend: `http://localhost:8081`
- Backend API: `http://localhost:3001/api/*` (proxied through Vite in dev)
- Vite Dev Server: `http://localhost:8080`
- Database: `localhost:5432`

### Production Deployment
```bash
# Start production build with Nginx
npm run prod

# Stop production services
npm run prod:down
```

### Building & Linting
```bash
# Build frontend for production
npm run build

# Build frontend in development mode
npm run build:dev

# Run ESLint
npm run lint

# Preview production build locally
npm run preview
```

### Backend Development
```bash
cd backend

# Start backend only (dev with hot reload)
npm run dev

# Start backend in production mode
npm start
```

## Project Structure

```
berliner-basement-bnb/
├── src/                    # Frontend React application
│   ├── components/        # Reusable components
│   │   ├── ui/           # shadcn-ui component library (30+ components)
│   │   └── ...           # Custom components (Navbar, Hero, ListingCard, etc.)
│   ├── pages/            # Route-level page components
│   ├── contexts/         # React Context (AuthContext)
│   ├── hooks/            # Custom hooks (useListings, use-toast, use-mobile)
│   ├── lib/              # Utilities (api.ts for API client, utils.ts)
│   └── App.tsx           # Main app with routing
├── backend/              # Backend Express.js application
│   ├── server.js        # Main Express server with all routes
│   └── package.json     # Backend dependencies
├── init.sql             # Database schema initialization
└── package.json         # Root monorepo dependencies & scripts
```

## Important Architectural Patterns

### Frontend Patterns
1. **API Layer**: All backend calls go through `/src/lib/api.ts` - centralized fetch wrapper
2. **Path Alias**: Use `@/` to import from `/src` directory (configured in vite.config.ts)
3. **Authentication**: Managed via `AuthContext` in `/src/contexts/AuthContext.tsx`
4. **Data Fetching**: Custom hook pattern - see `/src/hooks/useListings.ts`
5. **shadcn-ui Components**: Import from `@/components/ui/*` - do not modify directly
6. **Routing**: All routes defined in `/src/App.tsx` using React Router v6

### Backend Patterns
1. **Monolithic Server**: All routes in `/backend/server.js`
2. **Direct SQL**: Uses `pg` library with raw SQL queries (no ORM)
3. **Google OAuth**: Authentication via Google Auth Library
4. **CORS Enabled**: Configured for cross-origin requests

### Database Schema
- **users**: User profiles with Google OAuth integration (`google_id`, `email`, `full_name`, `avatar_url`)
- **listings**: Property listings (`title`, `location`, `price_per_month`, `rating`, `capacity`, `type`, `owner_id`)
- **bookings**: Reservations (`user_id`, `listing_id`, `start_date`, `end_date`)
- **conversations** + **conversation_participants**: Multi-user messaging
- **messages**: Message content (`conversation_id`, `sender_id`, `content`, `read_at`)

## Environment Variables

The project requires environment variables for:
- **Frontend**: Google OAuth client ID (`VITE_GOOGLE_CLIENT_ID`)
- **Backend**: Database connection (`DATABASE_URL`), Google OAuth client ID
- See `.env.example` for templates

## Docker Architecture

### Development Mode
- Frontend: Vite dev server with hot reload (port 8080 → exposed as 8081)
- Backend: Nodemon with hot reload (port 3000 → exposed as 3001)
- Database: PostgreSQL with volume mounting for persistence

### Production Mode
- Frontend: Multi-stage build (Vite build → Nginx static serving)
- Backend: Node.js production server
- Database: PostgreSQL with persistent volumes

## Common Development Tasks

### Running a Single Test
Currently no test suite is configured. To add tests, install a testing framework (e.g., Vitest for frontend, Jest for backend).

### Adding a New shadcn-ui Component
```bash
npx shadcn@latest add [component-name]
```
This will add the component to `/src/components/ui/`.

### Database Changes
1. Modify `/init.sql` for schema changes
2. Rebuild database container:
```bash
npm run dev:down
docker volume rm berliner-basement-bnb_postgres-data
npm run dev
```

### Adding a New Page
1. Create component in `/src/pages/`
2. Add route in `/src/App.tsx`
3. If needed, add navigation link in `/src/components/Navbar.tsx`

### Backend API Endpoints
All API routes are defined in `/backend/server.js`. The backend uses:
- `/api/auth/*` - Authentication routes
- `/api/listings/*` - Listing CRUD operations
- `/api/bookings/*` - Booking operations
- `/api/conversations/*` - Messaging operations
- `/api/users/*` - User profile operations

## Development with Lovable
This project is built with Lovable. The `lovable-tagger` plugin is enabled in development mode for component tagging assistance.

## Important Notes
- **Never commit on main branch directly** - Always create a feature branch and submit a PR
- **Port conflicts**: Ensure ports 8081, 3001, and 5432 are available before starting services
- **Database persistence**: Database data persists in Docker volumes between restarts
- **API Proxy**: In development, `/api/*` requests from frontend are proxied to backend (configured in vite.config.ts:12)
