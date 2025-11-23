# Architecture Decision Records (ADR)

This document captures the key architectural decisions made for this boilerplate and the reasoning behind them.

---

## ADR-001: Next.js 14 with App Router

**Status:** Accepted

**Context:**
We needed a React framework that provides excellent developer experience, performance, and production readiness.

**Decision:**
Use Next.js 14 with the App Router (not Pages Router).

**Rationale:**
- Server Components reduce client-side JavaScript
- Streaming and Suspense support for better UX
- Built-in optimizations (images, fonts, scripts)
- File-based routing with layouts and nested routes
- API routes for backend functionality
- Middleware for auth, redirects, etc.

**Consequences:**
- Team must understand Server vs Client components
- Some libraries may not be fully compatible with RSC

---

## ADR-002: TypeScript Strict Mode

**Status:** Accepted

**Context:**
Need type safety and better developer experience across the codebase.

**Decision:**
Use TypeScript with strict mode enabled.

**Rationale:**
- Catches errors at compile time
- Better IDE support and autocomplete
- Self-documenting code
- Easier refactoring
- Industry standard for production apps

**Consequences:**
- Slightly more verbose code
- Need type definitions for third-party libraries

---

## ADR-003: Tailwind CSS with Custom Design System

**Status:** Accepted

**Context:**
Need a styling solution that is fast to develop with and produces optimized CSS.

**Decision:**
Use Tailwind CSS with an extensive custom configuration.

**Rationale:**
- Utility-first approach speeds up development
- PurgeCSS ensures minimal production bundle
- Custom design tokens in config for consistency
- No context switching between files
- Great documentation and community

**Custom Extensions:**
```typescript
// tailwind.config.ts
{
  colors: {
    brand: { /* Custom brand colors */ },
    energy: { /* Accent palette */ },
    // ...
  },
  animation: {
    'fade-in': '...',
    'float': '...',
    'pulse-glow': '...',
  }
}
```

**Consequences:**
- HTML can become verbose with many classes
- Team needs Tailwind knowledge

---

## ADR-004: Framer Motion for Animations

**Status:** Accepted

**Context:**
Need smooth, performant animations for an immersive UI experience.

**Decision:**
Use Framer Motion as the animation library.

**Rationale:**
- Declarative API that integrates well with React
- Hardware-accelerated animations
- Gesture support (drag, hover, tap)
- Layout animations
- Exit animations with AnimatePresence
- Great scroll-triggered animations

**Implementation Pattern:**
```typescript
// Reusable motion components in src/components/ui/motion.tsx
<FadeIn>Content</FadeIn>
<StaggerContainer>
  <FadeInUp>Item 1</FadeInUp>
  <FadeInUp>Item 2</FadeInUp>
</StaggerContainer>
```

**Consequences:**
- Adds ~30KB to bundle (but worth it for UX)
- Need to be careful with motion on low-end devices

---

## ADR-005: Prisma ORM with SQLite/PostgreSQL

**Status:** Accepted

**Context:**
Need a database layer that is type-safe and easy to work with.

**Decision:**
Use Prisma ORM with SQLite for development and PostgreSQL for production.

**Rationale:**
- Type-safe database queries
- Auto-generated TypeScript types
- Intuitive schema definition
- Built-in migrations
- Prisma Studio for data browsing
- Easy switch between databases

**Schema Location:** `prisma/schema.prisma`

**Consequences:**
- Learning curve for Prisma schema syntax
- Need to run `prisma generate` after schema changes

---

## ADR-006: NextAuth.js for Authentication

**Status:** Accepted

**Context:**
Need a flexible authentication solution that supports multiple providers.

**Decision:**
Use NextAuth.js (Auth.js) v4.

**Rationale:**
- Built for Next.js
- Supports OAuth providers (Google, GitHub, etc.)
- Credentials provider for email/password
- JWT or database sessions
- Built-in CSRF protection
- TypeScript support

**Configuration:** `src/lib/auth.ts`

**Consequences:**
- Some configuration complexity
- v5 migration path to consider

---

## ADR-007: Zustand for Client State

**Status:** Accepted

**Context:**
Need simple, performant client-side state management.

**Decision:**
Use Zustand instead of Redux or Context.

**Rationale:**
- Minimal boilerplate
- No providers needed
- Great TypeScript support
- Supports middleware (persist, devtools)
- Small bundle size (~1KB)
- Works well with React 18

**Usage Pattern:**
```typescript
// src/store/useStore.ts
const useStore = create<AppState>((set) => ({
  // state and actions
}))
```

**Consequences:**
- Less opinionated than Redux
- Team needs to establish patterns

---

## ADR-008: Component Architecture

**Status:** Accepted

**Context:**
Need a consistent, scalable component structure.

**Decision:**
Organize components by domain with a shared UI library.

**Structure:**
```
src/
├── components/
│   ├── ui/           # Reusable primitives (Button, Card, Input)
│   ├── landing/      # Landing page components
│   ├── dashboard/    # Dashboard components
│   └── [feature]/    # Feature-specific components
├── app/
│   ├── (auth)/       # Auth routes (login, register)
│   ├── (dashboard)/  # Protected dashboard routes
│   └── (marketing)/  # Public marketing pages
```

**Rationale:**
- Clear separation of concerns
- Easy to find components
- Supports code splitting by route
- Reusable UI primitives

---

## ADR-009: Route Groups for Layouts

**Status:** Accepted

**Context:**
Different sections need different layouts (marketing vs dashboard).

**Decision:**
Use Next.js route groups with parentheses.

**Implementation:**
```
app/
├── (auth)/
│   ├── layout.tsx    # Centered, minimal layout
│   ├── login/
│   └── register/
├── (dashboard)/
│   ├── layout.tsx    # Sidebar layout
│   └── dashboard/
└── page.tsx          # Landing page (root layout)
```

**Rationale:**
- Clean URL structure (no /auth/ prefix)
- Shared layouts per section
- Middleware can target groups

---

## ADR-010: Configuration-Driven Customization

**Status:** Accepted

**Context:**
Boilerplate should be easily customizable for different projects.

**Decision:**
Centralize all customization in a config file.

**Implementation:** `src/config/project.config.ts`

**Customizable:**
- Branding (name, logo, colors)
- Features (enable/disable)
- Navigation structure
- Content (hero, features, etc.)
- SEO metadata

**Rationale:**
- Single source of truth
- Easy onboarding for new projects
- Type-safe configuration
- No need to search through files

---

## Technology Stack Summary

| Category | Technology | Why |
|----------|------------|-----|
| Framework | Next.js 14 | Best-in-class React framework |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Utility-first, fast development |
| Animation | Framer Motion | Smooth, declarative animations |
| Database | Prisma + SQLite/PG | Type-safe ORM |
| Auth | NextAuth.js | Flexible, secure |
| State | Zustand | Simple, performant |
| UI | Radix Primitives | Accessible, unstyled components |
| Charts | Recharts | Composable chart library |
| Icons | Lucide React | Beautiful, consistent icons |

---

## Development Workflow

1. **Clone boilerplate**
2. **Update `src/config/project.config.ts`** with your branding
3. **Update `prisma/schema.prisma`** with your data model
4. **Run `npm run db:push`** to create database
5. **Build features** using existing components
6. **Deploy** to Vercel/Railway/etc.

---

## Future Considerations

- [ ] Upgrade to NextAuth v5 when stable
- [ ] Add testing setup (Vitest + Testing Library)
- [ ] Add Storybook for component documentation
- [ ] Add CI/CD pipeline templates
- [ ] Add email templates (React Email)
- [ ] Add payment integration (Stripe)
