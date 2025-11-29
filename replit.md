# KIFZLDEV Aurora Panel 2025

## Overview

KIFZLDEV Aurora Panel is a modern, futuristic platform for hosting Telegram bots with a premium tech aesthetic. The platform provides both user and admin panels for managing bot hosting, with support for multiple bot engines (NodeJS V1 and Python V2), automated configuration injection, and enterprise-level security features.

The application targets users who want hassle-free 24/7 Telegram bot hosting with a sleek, neon-themed interface inspired by Linear, Vercel, and Discord, featuring glassmorphism effects and aurora gradient animations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR support
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and data fetching

**UI Component System:**
- Shadcn/ui components built on Radix UI primitives for accessibility
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theming system with neon purple (#a855f7), cyan (#06b6d4), and pink accent colors
- Glassmorphism effects using backdrop-blur and semi-transparent backgrounds
- Dark-first theme with aurora gradient animations

**Typography:**
- Google Fonts: Inter/Poppins for UI, Space Grotesk/Orbitron for headings, JetBrains Mono for code
- Custom font hierarchy system defined in design guidelines

**Page Structure:**
- Landing page with hero section, features grid, and pricing information
- Dashboard for authenticated users showing bot management
- Multiple informational pages (About, Guide, Features, FAQ, Documentation, Developer API docs, Security, Privacy, Terms, Contact, Changelog, Pricing)
- Conditional rendering based on authentication state (Landing vs Dashboard on home route)

**Authentication Flow:**
- Replit OAuth integration for user authentication
- Session-based auth with cookies
- Protected routes redirect to login when unauthenticated
- User state managed via React Query with error handling for 401 responses

### Backend Architecture

**Runtime & Framework:**
- Node.js with Express.js server
- TypeScript throughout the codebase with ES modules
- HTTP server creation using Node's built-in `http` module for WebSocket upgrade capability

**Authentication & Session Management:**
- OpenID Connect (OIDC) integration with Replit's authentication service
- Passport.js for authentication strategy implementation
- Express-session with PostgreSQL session store (connect-pg-simple)
- Session TTL: 7 days with secure, httpOnly cookies
- Token refresh logic for expired access tokens

**API Design:**
- RESTful API endpoints under `/api` prefix
- Authentication middleware (`isAuthenticated`) protecting sensitive routes
- Request/response logging with timing metrics
- JSON body parsing with raw body preservation for webhook validation
- Error handling with appropriate HTTP status codes

**Storage Layer:**
- Abstraction through `IStorage` interface in `server/storage.ts`
- `DatabaseStorage` implementation using Drizzle ORM
- Supports CRUD operations for: Users, Bots, Payments, Security Logs, Admin Messages, Contact Submissions

**File Structure:**
- `/bots/<userId>/<botId>/v1` - NodeJS bot files
- `/bots/<userId>/<botId>/v2` - Python bot files with virtual environments
- `/bots/admin/<botId>` - Admin-controlled bots
- `/payments/qris` - Payment proof uploads
- `/backup` - System backups
- `/system/logs` - Application and security logs

### Data Storage Solutions

**Database:**
- PostgreSQL via Neon serverless (@neondatabase/serverless)
- WebSocket-based connection pooling
- Drizzle ORM for type-safe database queries and schema management
- Database migrations stored in `/migrations` directory

**Schema Design:**

*Users Table:*
- UUID primary key with visible ID format (KIFZUSR-XXXXXX)
- OAuth profile data (email, name, profile image)
- Telegram ID for OTP verification
- Role-based access (user, admin)
- Premium subscription tracking (plan, expiry, bot limits)
- Account locking mechanism for security

*Bots Table:*
- User relationship for ownership
- Token storage (encrypted)
- Engine version (v1 NodeJS, v2 Python)
- Status tracking (online, offline, error, starting)
- Callback timestamp for heartbeat monitoring
- CPU priority levels
- Configuration and log file paths

*Payments Table:*
- User relationship
- Amount, plan type, status tracking
- QRIS proof image storage
- Admin verification workflow

*Security Logs Table:*
- Event type and severity tracking
- User and IP logging
- Detailed metadata in JSONB field

*Sessions Table:*
- Indexed by expiration for cleanup
- JSONB session data storage

**Drizzle Configuration:**
- Schema location: `./shared/schema.ts`
- Migrations output: `./migrations`
- PostgreSQL dialect with connection from `DATABASE_URL` environment variable

### Authentication and Authorization

**Authentication Methods:**
1. Replit OAuth (Google/Email)
2. Email + OTP via Telegram (planned based on schema)

**Session Security:**
- 7-day session lifetime
- Secure, httpOnly cookies
- Session data stored in PostgreSQL
- Automatic token refresh for expired access tokens
- User claims cached in session (sub, exp, access_token, refresh_token)

**Authorization Levels:**
- User role (default): Access to personal dashboard, bot management
- Admin role: Access to admin panel, payment validation, system monitoring
- Premium users: Access to V2 bots, multi-bot support, higher CPU priority

**Account Security:**
- Lockdown mode after failed login attempts
- `isLocked` flag with reason tracking
- Last login timestamp tracking

### External Dependencies

**Third-Party Services:**
- **Replit Authentication**: OIDC provider for user login (ISSUER_URL: https://replit.com/oidc)
- **Neon Database**: Serverless PostgreSQL hosting
- **Telegram Bot API**: For bot hosting and OTP delivery
- **Google Fonts**: Typography (Inter, Poppins, Space Grotesk, JetBrains Mono)

**NPM Packages (Key Dependencies):**
- `express` - Web framework
- `drizzle-orm` - Database ORM
- `@neondatabase/serverless` - Neon PostgreSQL client
- `react` & `react-dom` - UI framework
- `@tanstack/react-query` - Server state management
- `wouter` - Routing
- `passport` & `passport-local` - Authentication
- `openid-client` - OIDC implementation
- `express-session` - Session management
- `connect-pg-simple` - PostgreSQL session store
- `zod` - Schema validation
- `@radix-ui/*` - Accessible UI primitives
- `tailwindcss` - Utility CSS framework
- `ws` - WebSocket support for Neon

**Build Tools:**
- `vite` - Frontend build and dev server
- `esbuild` - Server-side bundling
- `typescript` - Type checking
- `drizzle-kit` - Database migrations

**Development Tools:**
- `@replit/vite-plugin-runtime-error-modal` - Error overlay
- `@replit/vite-plugin-cartographer` - Replit integration
- `@replit/vite-plugin-dev-banner` - Development banner

**Environment Variables Required:**
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Session encryption key
- `ISSUER_URL` - OIDC issuer (defaults to https://replit.com/oidc)
- `REPL_ID` - Replit application identifier

**API Integrations (Planned/Future):**
- Stripe for payment processing
- Nodemailer for email notifications
- OpenAI/Google Generative AI for potential bot features