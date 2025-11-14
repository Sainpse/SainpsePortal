# Copilot Instructions for Sainpse Portal

## Architecture Overview

This is a modern React TypeScript SPA with Supabase backend, built for high-performance UX with advanced animations. The codebase follows a component-first architecture with centralized state management.

**Key Technologies:**
- **Vite + React 18** - Fast development with SWC compiler
- **Supabase** - Backend-as-a-service for auth, database, real-time features
- **Zustand + Immer** - Ultra-modern state management with immutable updates
- **Framer Motion + GSAP** - Advanced animations and interactions
- **shadcn/ui + Tailwind** - Design system with custom theming
- **TanStack Query** - Server state management and caching
- **Biome** - All-in-one toolchain for linting, formatting, type checking

## Development Workflow

**Start Development:**
```bash
bun install        # Preferred package manager
bun run dev        # Starts on :8080
```

**Quality Checks:**
```bash
bun run lint       # Biome linting (NOT ESLint)
bun run format     # Biome formatting
bun run type-check # TypeScript checking
```

**Build & Deploy:**
- Production builds via GitHub Actions to Azure Static Web Apps
- Development preview via `bun run build:dev`

## Project Conventions

### File Organization
- **`src/pages/`** - Route components (React Router v6)
- **`src/components/`** - Reusable UI components
- **`src/components/ui/`** - shadcn/ui primitives (DO NOT modify directly)
- **`src/services/`** - API layer (Supabase interactions)
- **`src/stores/`** - Zustand stores with Immer for immutability
- **`src/types/`** - TypeScript interfaces and types
- **`src/lib/`** - Utilities and configurations

### Component Patterns

**Motion Components:**
```tsx
// Use Framer Motion for animations - performance-optimized patterns
const Component = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);
  
  return (
    <motion.div
      style={{ y: shouldReduceMotion ? 0 : y }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    />
  );
};
```

**Supabase Data Fetching:**
```tsx
// Use toolsService pattern for consistent API calls
import { toolsService } from '@/services/toolsService';

// Always use TanStack Query for server state
const { data: tools, error } = useQuery({
  queryKey: ['tools'],
  queryFn: toolsService.getTools
});
```

### State Management
- **Zustand store** at `src/stores/app-store.ts` - global app state
- **Immer middleware** - always use for state mutations
- **TanStack Query** - server state caching and synchronization
- **Local component state** - for UI-only state

### Styling Conventions
- **Tailwind classes** - utility-first approach
- **Custom CSS variables** - defined in Tailwind config for theming
- **Brand colors:** `accent` (#38ADA9), `darkShade` (#2F3640), `midnight` (rgb(8,8,12))
- **Responsive design** - mobile-first with container queries

### Environment Variables
- **Required:** `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- **Optional:** `VITE_GITHUB_TOKEN` (for trending repos higher rate limits)
- Use `.env.local` for development (see `.env.example`)

## Critical Integration Points

### Supabase Database Schema
- **`tools`** table with JSONB `rating` field and text search
- **`categories`** table with `order_field` (NOT `order`)
- **`join_applications`** table for user applications
- **Row-level security** enabled - check policies when adding features

### Route Structure
- Nested routes: `/tools` and `/tools/admin` 
- Service pages: `/services/{modernize|automation|ai-development|data-science}`
- Admin layout wrapper for protected routes

### Performance Optimizations
- **React.lazy()** for code splitting (see NetworkAnimation)
- **Suspense boundaries** for loading states
- **useReducedMotion** respect for accessibility
- **Bun** as package manager for faster installs

## Common Gotchas

1. **Biome vs ESLint** - This project uses Biome, not ESLint
2. **shadcn/ui updates** - Run `bunx shadcn@latest add component-name` 
3. **Supabase queries** - Use `order_field` not `order` for categories
4. **Motion animations** - Always check `useReducedMotion()` for accessibility
5. **Import aliases** - Use `@/` prefix for src imports (configured in Vite)

## Testing
- **Vitest** for unit tests (see `src/tests/`)
- **Component testing** with React Testing Library patterns
- **E2E** via GitHub Actions CI/CD pipeline
