# Irina Studio

## Overview

Irina Studio is a **coastal lifestyle brand** website that combines two businesses under one umbrella: **Irina House** (coastal holiday guest houses — 2-bedroom and 1-bedroom units — with complimentary yoga) and **Irina Flying Dress** (fine-art photography). The website serves as a brand portfolio and enquiry-driven platform, not an e-commerce site. Irina House offers two private self-catering guest houses on the South Coast with ocean views, a pool, and yoga as an optional add-on for guests.

**Brand Positioning**: "A coastal space for movement, art, and feminine expression"

**Visual Themes**:
- Coastal living with ocean waves and flow
- Soft sunset tones and feminine elegance
- Calm luxury and artistic storytelling

The primary objectives are to establish Irina Studio as a premium brand, differentiate the two sub-brands while maintaining unity, showcase photography and visual storytelling, and drive enquiries via WhatsApp, Booking.com, and contact forms.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for smooth page transitions and micro-interactions
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with tsx for execution
- **API Pattern**: RESTful endpoints under `/api` prefix
- **Build Process**: esbuild for server bundling, Vite for client

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Validation**: Zod schemas with drizzle-zod integration
- **Current Storage**: In-memory storage (MemStorage class) for development
- **Database Ready**: Drizzle configuration prepared for PostgreSQL via `DATABASE_URL`

### Project Structure
```
├── client/           # React frontend application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Route page components
│   │   ├── hooks/       # Custom React hooks
│   │   └── lib/         # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data storage interface
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code between client/server
│   └── schema.ts     # Database schemas and Zod validators
└── migrations/       # Drizzle database migrations
```

### Key Design Patterns
- **Monorepo Structure**: Client, server, and shared code in single repository
- **Path Aliases**: `@/` for client source, `@shared/` for shared modules
- **Component Architecture**: Layout wrapper pattern with Header, Footer, and WhatsApp floating button
- **Form Handling**: React Hook Form with Zod resolver for validation

## External Dependencies

### Email Service
- **Provider**: ZeptoMail API for transactional emails
- **Configuration**: `ZEPTOMAIL_TOKEN` environment variable
- **Fallback**: Logs to console when token not configured

### Database
- **Type**: PostgreSQL (configured but optional for current functionality)
- **Connection**: `DATABASE_URL` environment variable
- **Session Store**: connect-pg-simple ready for session persistence

### Communication Channels
- **WhatsApp**: Floating button linking to +27 60 700 8521
- **Instagram**: Social links in footer (configured for future integration)

### Color Palette (Coastal Theme)
- **Background**: Very light, warm off-white / light stone (hsl 40 25% 97%)
- **Foreground**: Deep, muted color softer than pure black (hsl 200 15% 20%)
- **Primary**: Deep, calming ocean teal (hsl 185 45% 35%)
- **Secondary**: Light, sandy beige / warm gray (hsl 38 25% 88%)
- **Accent**: Muted gold for highlights and CTAs (hsl 42 40% 70%)
- **Avoid**: Pure black, harsh contrast, loud/neon colors, corporate blues/greys

### Fonts
- **Headings**: Playfair Display (elegant, expressive serif for artistic/poetic feel)
- **Body**: Lato (clean, readable, modern sans-serif for grounded balance)
- **Source**: Google Fonts CDN

### UI Components
- **Buttons**: Slightly rounded corners, solid primary color for main actions, subtle outline style for secondary actions
- **Cards & Containers**: Soft shadows for depth/layering, gently rounded corners for soft organic feel

### Development Tools
- **Replit Plugins**: Runtime error overlay, cartographer, and dev banner for Replit environment