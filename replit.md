# e-Rocks Archive - Mineral Specimen Viewer

## Overview

The e-Rocks Archive is a React-based web application for browsing and viewing a collection of 86 TVM Cornish mineral specimens. The application provides a gallery-style interface with search and filtering capabilities, detailed specimen views, and a professional design system inspired by specialized catalog and collection management applications.

This is a proof-of-concept (POC) application that uses embedded static data rather than a dynamic database, making it lightweight and ideal for demonstration purposes. The architecture supports future expansion to a full database-driven system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack:**
- React 18 with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for data fetching and state management

**UI Component System:**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Class Variance Authority (CVA) for component variant management
- Theme provider supporting light/dark modes with localStorage persistence

**Design System:**
- Custom color palette with primary brand color (Red 600)
- System font stack for optimal performance
- Responsive design with mobile-first approach
- Custom CSS variables for theme switching
- Specialty effects including animated gradient borders

**State Management:**
- Local React state for UI interactions (search, filters, modal state)
- useMemo hooks for performance optimization of filtered data
- Theme context for global theme state

**Data Flow:**
- Static data embedded in `client/src/data/cornish-data.ts`
- Type-safe schema validation using Zod
- Client-side filtering and search without API calls

### Backend Architecture

**Server Framework:**
- Express.js server with TypeScript
- Minimal backend footprint since data is embedded in frontend
- Placeholder storage interface for future database integration

**Development Setup:**
- Vite middleware integration for HMR in development
- Static file serving in production
- Custom logging middleware for API requests

**API Structure:**
- Routes defined in `server/routes.ts` (currently minimal)
- Designed to be extended with `/api/*` endpoints when backend features are needed
- Error handling middleware configured

### Data Storage

**Current Implementation:**
- Static JSON data embedded in TypeScript file
- 86 specimen records with complete metadata
- Type safety enforced through Zod schemas

**Schema Design:**
```typescript
Specimen {
  nid: number           // Unique identifier
  title: string         // Specimen name
  sku: string          // SKU code
  image: string        // Image URL
  minerals: string[]   // Array of mineral names
  locality: string     // Short locality name
  locality_full: string // Full locality description
}
```

**Future Database Consideration:**
- Drizzle ORM configured for PostgreSQL migration path
- Schema definitions in `shared/schema.ts` ready for database integration
- Migration setup available in `drizzle.config.ts`

### Key Architectural Decisions

**Static Data Approach:**
- **Problem:** Need for quick POC without database overhead
- **Solution:** Embedded static data in TypeScript with full type safety
- **Pros:** Zero database costs, instant deployment, perfect for demos
- **Cons:** Not suitable for user-generated content or large datasets
- **Alternative Considered:** Full database from start (rejected due to POC scope)

**Component Architecture:**
- **Problem:** Need for reusable, maintainable UI components
- **Solution:** shadcn/ui pattern with Radix UI primitives
- **Pros:** Copy-paste friendly, highly customizable, accessible by default
- **Cons:** More code in repository vs. npm packages
- **Rationale:** Provides maximum flexibility for custom design requirements

**Client-Side Filtering:**
- **Problem:** How to handle search and filter operations
- **Solution:** Client-side filtering using useMemo for performance
- **Pros:** Instant results, no server load, works offline
- **Cons:** Not scalable beyond a few hundred items
- **Rationale:** Dataset size (86 items) makes client-side approach optimal

**Theme System:**
- **Problem:** Support for light and dark modes
- **Solution:** CSS variables with React context and localStorage persistence
- **Pros:** Smooth transitions, persistent user preference, minimal bundle size
- **Alternatives Considered:** CSS-in-JS solutions (rejected for performance)

**Image Optimization:**
- **Problem:** External image URLs with varying sizes/quality
- **Solution:** Weserv.nl proxy for on-the-fly image transformation
- **Pros:** Consistent sizing, format conversion, no build-time processing
- **Cons:** Dependency on third-party service
- **Rationale:** Simplifies deployment without image processing infrastructure

### External Dependencies

**Third-Party Services:**
- **Weserv.nl Image Proxy:** On-the-fly image resizing and format conversion
  - Used for specimen images in card grid and modal views
  - Provides fallback images for broken URLs

**UI Component Libraries:**
- **Radix UI:** Headless component primitives for accessibility
  - Dialog, Dropdown, Select, Toast, Tooltip, and other interactive components
  - Ensures WCAG compliance out of the box

- **shadcn/ui:** Pre-built component implementations
  - Customized components based on Radix UI
  - Tailwind CSS integration

**Utility Libraries:**
- **Lucide React:** Icon system
- **clsx + tailwind-merge:** Class name utilities
- **date-fns:** Date formatting (minimal usage)
- **nanoid:** Unique ID generation

**Database & ORM (Configured but Not Active):**
- **Drizzle ORM:** PostgreSQL ORM ready for future migration
- **@neondatabase/serverless:** Neon Database driver configured
- **Note:** Database infrastructure configured but not currently used

**Build Tools:**
- **Vite:** Development server and build tool
- **TypeScript:** Type checking
- **Tailwind CSS:** Utility-first styling
- **PostCSS:** CSS processing with autoprefixer

**Development Tools (Replit-specific):**
- `@replit/vite-plugin-runtime-error-modal`: Error overlay
- `@replit/vite-plugin-cartographer`: Development tools
- `@replit/vite-plugin-dev-banner`: Development banner