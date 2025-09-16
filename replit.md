# Overview

This is a full-stack web application built with a modern React frontend and Express.js backend. The project appears to be an admin dashboard system focused on case management, featuring various dashboard sections like assigned cases, case progress tracking, and user management. The application uses a monorepo structure with shared schemas and components, designed for managing customer support cases or similar workflow processes.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development tooling
- **UI Library**: Shadcn/UI components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management with custom query client configuration
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation through Hookform resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: TSX for TypeScript execution in development
- **Build**: ESBuild for production bundling with external package optimization
- **Storage**: Currently using in-memory storage with a pluggable interface design for future database integration

## Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Shared schema definitions using Drizzle with Zod validation
- **Database**: PostgreSQL (configured but not actively used yet, falling back to memory storage)
- **Migrations**: Drizzle Kit for database schema management

## Component Architecture
- **Design System**: Comprehensive UI component library with consistent theming
- **Layout**: Responsive design with sidebar navigation and dashboard sections
- **Sections**: Modular dashboard sections for different case management views
- **Icons**: Lucide React for consistent iconography

# External Dependencies

## UI and Styling
- **Radix UI**: Complete set of low-level UI primitives for accessibility and customization
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Class Variance Authority**: For component variant management
- **Embla Carousel**: For carousel/slider components

## Data and Forms
- **TanStack Query**: Server state management and data fetching
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation library
- **Date-fns**: Date manipulation utilities

## Database and Backend
- **Drizzle ORM**: Type-safe ORM for database operations
- **Neon Database**: Serverless PostgreSQL database provider
- **Connect PG Simple**: PostgreSQL session store for Express sessions

## Development Tools
- **Vite**: Build tool and development server with React plugin
- **TypeScript**: Static type checking across the entire stack
- **ESLint/Prettier**: Code formatting and linting (implied by structure)
- **Replit Integration**: Development environment with cartographer plugin for code mapping

## Additional Utilities
- **Nanoid**: Unique ID generation
- **CLSX/Tailwind Merge**: Conditional CSS class composition
- **CMDK**: Command menu component for search interfaces