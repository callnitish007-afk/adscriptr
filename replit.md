# Ad Concept Analyzer

## Overview

Ad Concept Analyzer is a psychology-backed ad performance analysis tool that helps marketers evaluate their advertising scripts using cognitive science and behavioral psychology principles. Users paste their ad script or concept, select their campaign goal and target audience type, and receive a comprehensive AI-powered analysis including performance predictions, cognitive bias identification, mental model applications, and actionable improvements.

The application provides:
- Performance scoring (hook effectiveness, cold/warm audience predictions)
- Cognitive bias analysis (used vs. missing)
- Mental model evaluations
- Script improvement suggestions
- Alternative hook recommendations
- Shot-by-shot production guidance
- Pacing recommendations
- Blog CMS for publishing marketing insights and copywriting tips

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling:**
- React with TypeScript using Vite as the build tool
- Client-side routing with Wouter (lightweight router)
- TanStack Query (React Query) for server state management
- React Hook Form with Zod for form validation

**UI Component System:**
- shadcn/ui component library (Radix UI primitives)
- Tailwind CSS for styling with custom design tokens
- Design system inspired by Notion (clean, minimal, professional)
- Typography: Inter (body/UI) and Space Grotesk (headings/numbers)
- Color scheme using HSL CSS variables for theme consistency
- Responsive mobile-first design approach

**State Management:**
- View state managed locally (input → loading → report flow)
- Authentication state via React Query
- Form state via React Hook Form
- No global state management library needed

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- HTTP server created via Node's `http` module
- Development mode uses Vite middleware for HMR
- Production serves static built assets

**Authentication:**
- Replit Auth integration using OpenID Connect (OIDC)
- Passport.js for authentication strategy
- Session-based authentication using express-session
- PostgreSQL-backed session store (connect-pg-simple)
- Mandatory user and session tables for Replit Auth compliance

**API Design:**
- RESTful endpoints under `/api` namespace
- Authentication middleware (`isAuthenticated`) protects routes
- Zod schemas for request validation
- Structured error handling with appropriate HTTP status codes

**AI Integration:**
- Anthropic Claude API (claude-sonnet-4-20250514) for ad script analysis
- Structured JSON responses with comprehensive analysis data
- System prompt designed for cognitive psychology-based evaluation
- Analysis includes: scores, biases, mental models, improvements, hooks, shot lists, pacing

### Database Architecture

**ORM & Schema:**
- Drizzle ORM with PostgreSQL dialect
- Type-safe database operations with schema inference
- Drizzle-Zod for schema validation integration

**Database Provider:**
- Neon serverless PostgreSQL with WebSocket support
- Connection pooling via @neondatabase/serverless

**Schema Design:**
- `sessions` table: Stores session data (mandatory for Replit Auth)
- `users` table: Stores user profiles with OAuth data (mandatory for Replit Auth)
- `blogs` table: Stores blog posts with title, slug, excerpt, content, cover image, published status, and timestamps
- Schema defined in `shared/schema.ts` for type sharing between client/server

**Migration Strategy:**
- Drizzle Kit for schema migrations
- Schema push via `npm run db:push` command
- Migration files stored in `/migrations` directory

### Build & Deployment

**Build Process:**
- Client built with Vite → outputs to `dist/public`
- Server bundled with esbuild → outputs to `dist/index.cjs`
- Selective dependency bundling (allowlist for common deps, externals for others)
- Custom build script in `script/build.ts`

**Development Workflow:**
- Hot module replacement (HMR) via Vite in development
- TypeScript compilation checking via `npm run check`
- Development server runs on tsx with NODE_ENV=development

**Production:**
- Single bundled server file with static assets
- Express serves built client from `dist/public`
- Fallback to index.html for client-side routing

## External Dependencies

### Authentication Service
- **Replit Auth (OIDC)**: OAuth-based authentication with session management
- Required environment variables: `ISSUER_URL`, `REPL_ID`, `SESSION_SECRET`

### AI/ML Services
- **Anthropic Claude API**: Claude-based ad script analysis (claude-sonnet-4-20250514)
- Required environment variable: `ANTHROPIC_API_KEY`
- Structured prompts for psychology-backed evaluations

### Database
- **Neon Serverless PostgreSQL**: Hosted PostgreSQL database
- WebSocket support for serverless connections
- Required environment variable: `DATABASE_URL`

### Third-Party UI Libraries
- **Radix UI**: Headless component primitives (dialogs, dropdowns, tooltips, etc.)
- **Lucide React**: Icon library
- **date-fns**: Date formatting and manipulation
- **cmdk**: Command palette component

### Build & Development Tools
- **Vite**: Frontend build tool and dev server
- **esbuild**: Backend bundling
- **tsx**: TypeScript execution for development
- **Tailwind CSS**: Utility-first CSS framework with PostCSS

### Session & State Management
- **connect-pg-simple**: PostgreSQL session store for Express
- **TanStack Query**: Server state caching and synchronization