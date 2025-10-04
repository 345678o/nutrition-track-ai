# NutriGuard AI - Malnutrition Detection System

## Overview

NutriGuard AI is a healthcare-focused web application designed to detect and monitor malnutrition in patients using AI-powered analysis. The system enables healthcare providers to assess patient health data, track nutritional status, receive real-time alerts, and generate comprehensive reports for clinical decision-making.

**Core Capabilities:**
- Patient health record management and tracking
- AI-powered malnutrition detection from images and clinical data
- Risk score calculation and severity assessment
- Real-time alert system for critical cases
- Nutritional recommendations and intervention planning
- Trend analysis and reporting

**Target Users:** Healthcare providers, nutritionists, and medical staff working in clinical settings

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework:** React with TypeScript running on Vite
- **Routing:** Wouter for client-side navigation
- **State Management:** TanStack Query (React Query) for server state and caching
- **UI Framework:** Radix UI primitives with shadcn/ui component system
- **Styling:** Tailwind CSS with Material Design 3 principles adapted for healthcare

**Design System:**
- Custom healthcare-focused color palette with severity indicators (critical, warning, caution, healthy, info)
- Light and dark mode support via theme provider
- Typography: Inter for UI/body text, JetBrains Mono for data/metrics
- Accessibility-first approach with ARIA labels and semantic HTML

**Key UI Components:**
- Patient cards with risk scoring and status indicators
- Health metrics displays with trend visualization
- Alert management system with severity-based styling
- Image upload and analysis interface
- Chart components using Recharts for data visualization
- Responsive sidebar navigation

### Backend Architecture

**Server Framework:** Express.js with TypeScript
- **Runtime:** Node.js with ES modules
- **Build System:** esbuild for server bundling, Vite for client bundling
- **Development:** Hot module replacement via Vite middleware in dev mode

**Data Layer:**
- **ORM:** Drizzle ORM for type-safe database operations
- **Schema Definition:** Shared TypeScript schemas between client and server
- **Validation:** Zod schemas generated from Drizzle schemas for runtime validation

**Storage Interface:**
- Abstracted storage layer (`IStorage`) for flexibility
- In-memory storage implementation (`MemStorage`) for development
- Designed to swap with PostgreSQL implementation via Drizzle

**Database Schema:**
- **Patients Table:** Core patient demographics, BMI, risk scores, nutritional status
- **Health Records Table:** Time-series health data (weight, hemoglobin, albumin, symptoms, dietary intake, AI analysis results)
- JSON fields for flexible storage of analysis results and symptom arrays

### API Architecture

**Pattern:** RESTful API with `/api` prefix for all routes
- Currently using mock data for development
- Designed for future implementation of patient CRUD operations
- Health record management endpoints planned
- Image upload and AI analysis endpoints to be implemented

**Session Management:**
- Express sessions configured (setup visible in dependencies)
- PostgreSQL session store (`connect-pg-simple`) for production persistence

### Data Flow

1. **Patient Assessment Flow:**
   - Image upload → Client-side preview → Server analysis → AI results → Risk score calculation
   - Clinical data input → Validation → Database storage → Trend analysis

2. **Alert System:**
   - Threshold-based monitoring of risk scores and health metrics
   - Real-time alert generation based on severity levels
   - Alert dismissal and patient navigation

3. **Reporting:**
   - Aggregated statistics from patient and health record data
   - Time-range filtering for trend analysis
   - Export capabilities (planned)

### Security & Authentication

- Credential-based sessions with secure cookie configuration
- CSRF protection considerations built into session setup
- Input validation via Zod schemas
- Sanitized database queries through Drizzle ORM

## External Dependencies

### Database
- **Neon Serverless PostgreSQL:** Primary database via `@neondatabase/serverless`
- **Drizzle ORM:** Type-safe database operations and migrations
- **Migration System:** Drizzle Kit for schema management and database pushes

### UI Libraries
- **Radix UI:** Headless, accessible component primitives (dialogs, dropdowns, popovers, etc.)
- **shadcn/ui:** Pre-styled component collection built on Radix
- **Lucide React:** Icon library for consistent iconography
- **Recharts:** Chart library for data visualization
- **Embla Carousel:** Carousel/slider functionality

### Form & Validation
- **React Hook Form:** Form state management with `@hookform/resolvers`
- **Zod:** Runtime type validation and schema definition
- **Drizzle Zod:** Schema generation from database models

### Styling & Theming
- **Tailwind CSS:** Utility-first CSS framework
- **class-variance-authority:** Type-safe variant management
- **clsx & tailwind-merge:** Conditional class name utilities
- **PostCSS & Autoprefixer:** CSS processing

### Development Tools
- **Vite:** Frontend build tool and dev server
- **Replit Plugins:** Development banners, error overlays, cartographer for Replit environment
- **TypeScript:** Type safety across the stack
- **tsx:** TypeScript execution for server development

### Utilities
- **date-fns:** Date manipulation and formatting
- **nanoid:** Unique ID generation
- **cmdk:** Command palette functionality (for search/navigation)

### Session & Storage
- **express-session:** Session middleware
- **connect-pg-simple:** PostgreSQL session store

### Future Integrations (Planned)
- AI/ML API for malnutrition detection (image analysis)
- Medical data APIs for enhanced clinical insights
- Export/PDF generation for reports
- Email/SMS notification services for alerts