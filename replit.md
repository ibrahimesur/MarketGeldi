# Online Grocery Store

## Overview

This is a modern e-commerce application for grocery delivery, similar to Getir or other quick delivery services. The application allows users to browse products by category, search for items, add them to a shopping cart, and complete orders with customer information and payment method selection. It's built as a full-stack web application with a React frontend and Express.js backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development tooling
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: Zustand for global state (cart management) with persistence
- **Data Fetching**: TanStack React Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API endpoints for products, cart operations, and order management
- **Data Persistence**: Dual storage approach with in-memory storage (MemStorage) and database support
- **Session Management**: Session-based cart tracking using generated session IDs
- **Development Setup**: Vite integration for hot module replacement in development

### Data Storage Solutions
- **Primary Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle ORM with Zod schema validation for type-safe database operations
- **Development Fallback**: In-memory storage implementation for development without database
- **Database Provider**: Neon serverless PostgreSQL for production deployment
- **Schema Management**: Database migrations handled through Drizzle Kit

### Authentication and Authorization
- **Session Management**: Simple session-based approach using generated session IDs
- **Cart Persistence**: Session IDs stored in browser localStorage via Zustand persistence
- **Security**: Basic request validation with no complex authentication system (suitable for demo/MVP)

### External Dependencies
- **Database**: Neon Serverless PostgreSQL (@neondatabase/serverless)
- **UI Components**: Radix UI primitives for accessible component foundations
- **Validation**: Zod for runtime type checking and schema validation
- **State Management**: Zustand with persistence middleware
- **Development Tools**: Replit-specific plugins for development environment integration
- **Build Tools**: ESBuild for server bundling, Vite for client bundling
- **Styling**: Tailwind CSS with PostCSS for processing

### Key Design Patterns
- **Component Architecture**: Modular React components with clear separation of concerns
- **API Layer**: Centralized API request handling with error management
- **Type Safety**: End-to-end TypeScript with shared schemas between client and server
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Error Handling**: Toast notifications for user feedback and centralized error management
- **Performance**: Query caching, lazy loading, and optimized bundle splitting