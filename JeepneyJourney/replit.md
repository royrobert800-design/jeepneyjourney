# Overview

HORIZONTE is a travel destination visualization app focused on the Philippines. The application displays Philippine destinations on an interactive map with a vertical carousel interface, allowing users to explore different locations with travel times, descriptions, and imagery. The project showcases destinations like Manila, Cebu City, Palawan, Davao, and Bohol with smooth animations and an elegant design aesthetic.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with minimal overhead
- **Styling**: Tailwind CSS with custom design system using CSS variables for consistent theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives for accessibility and customization
- **Animations**: Framer Motion for smooth transitions and interactive map animations
- **State Management**: React Query (@tanstack/react-query) for server state management with built-in caching and synchronization

## Backend Architecture  
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Build System**: Vite for fast development builds and hot module replacement
- **TypeScript**: Full-stack TypeScript support with shared types between client and server
- **Development Setup**: Custom Vite integration with Express middleware for seamless development experience

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema evolution
- **Connection**: Neon Database serverless PostgreSQL for cloud database hosting
- **Fallback Storage**: In-memory storage implementation for development and testing scenarios

## API Structure
- **REST Endpoints**: 
  - `GET /api/destinations` - Retrieve all destinations
  - `GET /api/destinations/:id` - Retrieve specific destination by ID
- **Response Format**: JSON with consistent error handling and status codes
- **Data Validation**: Zod schemas for runtime type validation and data integrity

## Component Architecture
- **Layout Components**: Header with navigation and brand identity
- **Interactive Components**: 
  - PhilippinesMap with SVG-based interactive destination markers
  - VerticalCarousel for destination selection and details
  - HeroSection combining map and carousel with responsive design
- **Design System**: Custom CSS variables for colors, typography, and spacing with dark mode support

## Development Workflow
- **Hot Reload**: Vite development server with Express API integration
- **Type Safety**: Shared TypeScript definitions between frontend and backend
- **Code Quality**: ESLint and TypeScript strict mode for code consistency
- **Build Process**: Separate client and server builds with optimized production bundles

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling and automatic scaling
- **Drizzle ORM**: Modern TypeScript ORM with compile-time type safety and excellent developer experience

## UI and Styling
- **shadcn/ui**: Comprehensive component library built on Radix UI primitives
- **Radix UI**: Headless UI components for accessibility-first development  
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Framer Motion**: Animation library for smooth transitions and interactive elements

## Development Tools
- **Vite**: Next-generation build tool with fast HMR and optimized builds
- **React Query**: Server state management with caching, synchronization, and background updates
- **Wouter**: Minimalist React router for client-side navigation
- **PostCSS**: CSS processing with Tailwind CSS integration

## Image and Assets
- **Unsplash**: External image service for destination photography
- **Custom Fonts**: Google Fonts integration for typography (DM Sans, Playfair Display, Fira Code, Geist Mono)

## Utilities
- **date-fns**: Modern JavaScript date utility library for date manipulation
- **clsx & class-variance-authority**: Conditional CSS class utilities for dynamic styling
- **Zod**: Schema validation library for runtime type checking and data validation