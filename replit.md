# Multi-Step Form Application

## Overview

A professional multi-step subscription form application built with React and Express, featuring a marine blue theme inspired by modern design. Users complete a 4-step wizard to configure their subscription: personal info, plan selection (Arcade/Advanced/Pro), add-ons, and confirmation. The application stores form submissions in memory.

## Recent Changes (January 2026)

- Implemented complete 4-step subscription wizard with smooth animations
- Marine blue color theme with Ubuntu font family
- Full accessibility support with ARIA roles (radiogroup, radio, checkbox, switch)
- Keyboard navigation with visible focus indicators
- Mobile-responsive design with adaptive layouts
- Form validation using Zod schemas
- In-memory storage for form submissions

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: React Query for server state, React useState for local form state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for step transitions
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite

### Backend Architecture
- **Framework**: Express 5 on Node.js
- **API Pattern**: RESTful endpoints under `/api` prefix
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Validation**: Zod with drizzle-zod integration

### Data Storage
- **Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **Schema Location**: `shared/schema.ts` defines both database tables and validation schemas
- **Tables**: `users` and `form_submissions`
- **In-Memory Fallback**: MemStorage class in `server/storage.ts` for development without database

### Project Structure
- `client/` - React frontend application
- `server/` - Express backend API
- `shared/` - Shared TypeScript types and Zod schemas
- `migrations/` - Drizzle database migrations output

### Key Design Decisions
1. **Shared Schema**: Database schemas and TypeScript types are defined once in `shared/schema.ts` and used by both frontend (validation) and backend (database operations)
2. **Multi-Step Form Pattern**: Form state is managed in the parent `MultiStepForm` component and passed down to step components
3. **Component Library**: Uses shadcn/ui components (stored in `client/src/components/ui/`) which are customizable copies rather than npm dependencies

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle Kit**: Database migration tool (`npm run db:push` to sync schema)

### Key NPM Packages
- `@tanstack/react-query`: Server state management
- `drizzle-orm` / `drizzle-zod`: Database ORM and schema validation
- `react-hook-form` / `@hookform/resolvers`: Form state management
- `framer-motion`: Animation library
- `wouter`: Client-side routing
- Full shadcn/ui component set via Radix primitives

### Build & Development
- `vite`: Frontend bundler with HMR
- `tsx`: TypeScript execution for server
- `esbuild`: Production server bundling