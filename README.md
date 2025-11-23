# Next.js Pro Boilerplate

A production-ready Next.js 14 boilerplate with TypeScript, Tailwind CSS, Framer Motion animations, authentication, and more. Built with best practices for rapid application development.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Features

- **Next.js 14** with App Router and Server Components
- **TypeScript** for type safety
- **Tailwind CSS** with custom design system
- **Framer Motion** for smooth animations and transitions
- **Prisma ORM** with SQLite (dev) / PostgreSQL (prod) support
- **NextAuth.js** for authentication
- **Zustand** for client state management
- **Radix UI** primitives for accessible components
- **Dark mode** support with next-themes
- **Responsive** design throughout
- **SEO** optimized with metadata API

## Quick Start

```bash
# Clone the repository
git clone <your-repo-url> my-project
cd my-project

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Initialize database
npx prisma generate
npx prisma db push

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

## Project Structure

```
├── docs/                    # Documentation
│   ├── ARCHITECTURE.md      # Technical decisions (ADR)
│   ├── WORKFLOW.md          # Development workflow
│   └── COMPONENTS.md        # Component library docs
│
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Seed data script
│
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── (auth)/          # Auth pages (login, register)
│   │   ├── (dashboard)/     # Protected dashboard pages
│   │   ├── api/             # API routes
│   │   └── page.tsx         # Landing page
│   │
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   ├── landing/         # Landing page sections
│   │   └── dashboard/       # Dashboard components
│   │
│   ├── config/
│   │   └── project.config.ts # Centralized configuration
│   │
│   ├── lib/                 # Utilities and configs
│   └── store/               # Zustand store
│
└── tailwind.config.ts       # Tailwind configuration
```

## Configuration

All project customization is centralized in `src/config/project.config.ts`:

```typescript
export const projectConfig = {
  name: 'My App',
  tagline: 'Your tagline here',
  logo: {
    icon: '✦',
    text: 'MyApp',
  },
  features: {
    auth: { enabled: true },
    darkMode: true,
  },
  // ... more options
}
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push schema to database |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:seed` | Seed database |

## UI Components

The boilerplate includes a comprehensive component library:

### Primitives
- **Button** - Multiple variants (default, secondary, outline, ghost, gradient, glow)
- **Card** - Glass morphism cards with hover effects
- **Input** - Form inputs with labels and error states
- **Badge** - Status indicators
- **Progress** - Progress bars with animations

### Motion Components
- **FadeIn** - Fade in on scroll
- **FadeInUp** - Slide up while fading
- **StaggerContainer** - Staggered children animations
- **HoverScale** - Scale on hover
- **Float** - Floating animation
- **Parallax** - Scroll parallax effect

See [docs/COMPONENTS.md](docs/COMPONENTS.md) for full documentation.

## Authentication

Authentication is handled by NextAuth.js with credentials provider by default.

```typescript
// src/lib/auth.ts - Configure providers
export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      // Your configuration
    }),
    // Add more providers (Google, GitHub, etc.)
  ],
}
```

## Database

Prisma ORM with a flexible schema:

```prisma
// prisma/schema.prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  // Add your fields
}
```

Commands:
```bash
npx prisma db push    # Apply schema changes
npx prisma studio     # Visual database editor
npx prisma generate   # Generate client
```

## Styling

### Tailwind Configuration

Custom design tokens in `tailwind.config.ts`:

- **Colors**: Brand, energy, calm, info, dark palettes
- **Animations**: fade-in, float, pulse-glow, shimmer
- **Shadows**: Custom glow effects

### CSS Variables

Theme variables in `src/app/globals.css`:

```css
:root {
  --brand-500: 34 197 94;
  --background: 255 255 255;
  /* ... */
}
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci && npx prisma generate && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Environment Variables

```env
# Database
DATABASE_URL="file:./dev.db"

# Auth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# Optional: OAuth
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
```

## Documentation

- [Architecture Decisions](docs/ARCHITECTURE.md) - Technical decisions and rationale
- [Development Workflow](docs/WORKFLOW.md) - Git workflow, adding features
- [Component Library](docs/COMPONENTS.md) - UI component documentation

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Database | Prisma + SQLite/PostgreSQL |
| Auth | NextAuth.js |
| State | Zustand |
| UI | Radix Primitives |
| Icons | Lucide React |

## License

MIT License - feel free to use for personal and commercial projects.

---

Built with care for the freelancing journey.
