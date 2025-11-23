# Development Workflow & Collaboration Guide

This document outlines the recommended workflow for developing projects with this boilerplate.

---

## Quick Start

```bash
# 1. Clone and install
git clone <repo-url> my-project
cd my-project
npm install

# 2. Set up environment
cp .env.example .env

# 3. Initialize database
npx prisma generate
npx prisma db push

# 4. Start development
npm run dev
```

---

## Project Customization Checklist

### 1. Branding (`src/config/project.config.ts`)

- [ ] Update `name` and `tagline`
- [ ] Set your `logo` (icon/text)
- [ ] Customize `colors.primary.hue` for brand color
- [ ] Update `seo` metadata
- [ ] Configure `social` links

### 2. Content

- [ ] Update hero section content
- [ ] Customize feature cards
- [ ] Add your testimonials
- [ ] Update stats/metrics

### 3. Database (`prisma/schema.prisma`)

- [ ] Define your data models
- [ ] Run `npx prisma db push`
- [ ] Update seed data if needed

### 4. Authentication

- [ ] Configure providers in `src/lib/auth.ts`
- [ ] Set `NEXTAUTH_SECRET` in `.env`
- [ ] Add OAuth credentials if using social login

---

## File Structure

```
├── docs/                    # Documentation
│   ├── ARCHITECTURE.md      # Technical decisions
│   ├── WORKFLOW.md          # This file
│   └── COMPONENTS.md        # Component docs
│
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Seed data
│
├── public/                  # Static assets
│
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── (auth)/          # Auth pages
│   │   ├── (dashboard)/     # Protected pages
│   │   ├── api/             # API routes
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Landing page
│   │
│   ├── components/
│   │   ├── ui/              # Reusable primitives
│   │   ├── landing/         # Landing sections
│   │   └── dashboard/       # Dashboard components
│   │
│   ├── config/
│   │   └── project.config.ts # Centralized config
│   │
│   ├── lib/
│   │   ├── auth.ts          # NextAuth config
│   │   ├── db.ts            # Prisma client
│   │   └── utils.ts         # Utility functions
│   │
│   ├── store/
│   │   └── useStore.ts      # Zustand store
│   │
│   └── types/
│       └── next-auth.d.ts   # Type extensions
│
├── .env.example             # Environment template
├── tailwind.config.ts       # Tailwind configuration
└── package.json
```

---

## Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push schema to database |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:seed` | Seed database with sample data |

---

## Git Workflow

### Branch Naming

```
feature/add-user-profiles
fix/login-redirect-issue
refactor/optimize-dashboard
docs/update-readme
```

### Commit Messages

Follow conventional commits:

```
feat: add user profile page
fix: resolve login redirect loop
refactor: optimize dashboard queries
docs: update API documentation
style: format code with prettier
test: add auth tests
chore: update dependencies
```

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Checklist
- [ ] Code follows project style
- [ ] Self-review completed
- [ ] Tests pass
- [ ] Documentation updated
```

---

## Adding New Features

### 1. New Page

```bash
# Create new page
mkdir -p src/app/(dashboard)/dashboard/new-feature
touch src/app/(dashboard)/dashboard/new-feature/page.tsx
```

```typescript
// src/app/(dashboard)/dashboard/new-feature/page.tsx
import { FadeIn } from '@/components/ui/motion'

export const metadata = {
  title: 'New Feature | My App',
}

export default function NewFeaturePage() {
  return (
    <FadeIn className="space-y-6">
      <h1 className="text-2xl font-bold">New Feature</h1>
      {/* Content */}
    </FadeIn>
  )
}
```

### 2. New Component

```typescript
// src/components/ui/my-component.tsx
'use client'

import { cn } from '@/lib/utils'

interface MyComponentProps {
  className?: string
  children: React.ReactNode
}

export function MyComponent({ className, children }: MyComponentProps) {
  return (
    <div className={cn('base-styles', className)}>
      {children}
    </div>
  )
}
```

### 3. New API Route

```typescript
// src/app/api/my-endpoint/route.ts
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Your logic here
  return NextResponse.json({ data: 'success' })
}
```

### 4. New Database Model

```prisma
// prisma/schema.prisma
model NewModel {
  id        String   @id @default(cuid())
  name      String
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId])
}
```

Then run:
```bash
npx prisma db push
npx prisma generate
```

---

## Styling Guidelines

### Using Tailwind Classes

```tsx
// Good - Use utility classes
<div className="flex items-center gap-4 p-4 rounded-lg bg-white/10 backdrop-blur-sm">

// Avoid - Don't mix approaches
<div style={{ display: 'flex' }} className="items-center">
```

### Custom CSS (when needed)

Add to `src/app/globals.css`:

```css
/* Custom component that needs complex styling */
.custom-gradient {
  background: linear-gradient(135deg,
    rgb(var(--brand-500)) 0%,
    rgb(var(--energy-500)) 100%
  );
}
```

### Animation Classes

```tsx
// Use built-in animation utilities
<div className="animate-fade-in">Fades in</div>
<div className="animate-float">Floats up and down</div>
<div className="animate-pulse-glow">Pulses with glow</div>

// Or use Framer Motion components
<FadeIn>Content</FadeIn>
<Float>Floating content</Float>
```

---

## Environment Variables

### Required

```env
# Database
DATABASE_URL="file:./dev.db"

# Auth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"
```

### Optional

```env
# OAuth (if using)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""

# Analytics
NEXT_PUBLIC_GA_ID=""

# Production Database
DATABASE_URL="postgresql://..."
```

---

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Set environment variables
4. Deploy

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Checklist

- [ ] `DATABASE_URL` points to production database
- [ ] `NEXTAUTH_URL` set to production URL
- [ ] `NEXTAUTH_SECRET` is a strong, unique value
- [ ] OAuth credentials configured for production
- [ ] Environment variables in hosting platform

---

## Troubleshooting

### Prisma Issues

```bash
# Reset database
npx prisma db push --force-reset

# Regenerate client
npx prisma generate
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Clear node_modules
rm -rf node_modules && npm install
```

### Auth Issues

- Check `NEXTAUTH_SECRET` is set
- Verify `NEXTAUTH_URL` matches your domain
- Check OAuth callback URLs in provider settings

---

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth.js Docs](https://next-auth.js.org)
- [Zustand Docs](https://zustand-demo.pmnd.rs/)
