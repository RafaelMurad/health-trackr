# Component Library Documentation

This document provides an overview of all reusable components in this boilerplate.

---

## UI Components (`src/components/ui/`)

### Button

A versatile button component with multiple variants and animations.

```tsx
import { Button } from '@/components/ui/button'

// Variants
<Button variant="default">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="gradient">Gradient</Button>
<Button variant="glow">Glow Effect</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon">🔔</Button>

// With loading state
<Button loading>Submitting...</Button>

// With icon
<Button>
  <IconComponent className="mr-2 h-4 w-4" />
  With Icon
</Button>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | string | `'default'` | Visual variant |
| `size` | string | `'default'` | Button size |
| `loading` | boolean | `false` | Show loading spinner |
| `disabled` | boolean | `false` | Disable button |

---

### Card

Container component with glass morphism styling.

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Optional description</CardDescription>
  </CardHeader>
  <CardContent>
    Main content goes here
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>

// Variants
<Card variant="default">Default</Card>
<Card variant="glass">Glass morphism</Card>
<Card variant="gradient">Gradient border</Card>
<Card variant="glow">Glow effect</Card>

// Interactive
<Card hover>Hover effect</Card>
<Card interactive>Click effect</Card>
```

---

### Input

Form input with label and error states.

```tsx
import { Input } from '@/components/ui/input'

// Basic
<Input placeholder="Enter text..." />

// With label
<Input label="Email" type="email" />

// With error
<Input label="Email" error="Invalid email address" />

// Textarea mode
<Input as="textarea" rows={4} label="Message" />
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | string | - | Label text |
| `error` | string | - | Error message |
| `as` | string | `'input'` | Element type |

---

### Badge

Status indicators and labels.

```tsx
import { Badge } from '@/components/ui/badge'

// Variants
<Badge variant="default">Default</Badge>
<Badge variant="brand">Brand</Badge>
<Badge variant="energy">Energy</Badge>
<Badge variant="calm">Calm</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="danger">Danger</Badge>
<Badge variant="outline">Outline</Badge>

// Sizes
<Badge size="sm">Small</Badge>
<Badge size="default">Default</Badge>
<Badge size="lg">Large</Badge>

// With icon
<Badge icon={<CheckIcon />}>Verified</Badge>

// Animated
<Badge animated>New!</Badge>
```

---

### Progress

Progress bars and circular progress indicators.

```tsx
import { Progress } from '@/components/ui/progress'

// Basic
<Progress value={75} />

// With label
<Progress value={75} showLabel />

// Variants
<Progress value={75} variant="default" />
<Progress value={75} variant="brand" />
<Progress value={75} variant="energy" />
<Progress value={75} variant="gradient" />

// Sizes
<Progress value={75} size="sm" />
<Progress value={75} size="default" />
<Progress value={75} size="lg" />
```

---

## Motion Components (`src/components/ui/motion.tsx`)

Reusable animation wrappers using Framer Motion.

### FadeIn

Simple fade-in animation.

```tsx
import { FadeIn } from '@/components/ui/motion'

<FadeIn>
  Content fades in when scrolled into view
</FadeIn>

// With delay
<FadeIn delay={0.2}>Delayed fade</FadeIn>

// With duration
<FadeIn duration={0.8}>Slower fade</FadeIn>
```

---

### FadeInUp

Fade in while sliding up.

```tsx
import { FadeInUp } from '@/components/ui/motion'

<FadeInUp>
  Slides up while fading in
</FadeInUp>

<FadeInUp y={40}>More dramatic slide</FadeInUp>
```

---

### StaggerContainer

Container that staggers children animations.

```tsx
import { StaggerContainer, FadeInUp } from '@/components/ui/motion'

<StaggerContainer>
  <FadeInUp>Item 1</FadeInUp>
  <FadeInUp>Item 2</FadeInUp>
  <FadeInUp>Item 3</FadeInUp>
</StaggerContainer>

// Custom stagger delay
<StaggerContainer staggerDelay={0.15}>
  ...
</StaggerContainer>
```

---

### HoverScale

Scale up on hover.

```tsx
import { HoverScale } from '@/components/ui/motion'

<HoverScale>
  <Card>Scales on hover</Card>
</HoverScale>

<HoverScale scale={1.1}>Bigger scale</HoverScale>
```

---

### Float

Continuous floating animation.

```tsx
import { Float } from '@/components/ui/motion'

<Float>
  <div>Floats up and down</div>
</Float>

<Float duration={4}>Slower float</Float>
```

---

### Parallax

Parallax scroll effect.

```tsx
import { Parallax } from '@/components/ui/motion'

<Parallax speed={0.5}>
  Moves at 50% scroll speed
</Parallax>

<Parallax speed={-0.3}>
  Moves opposite direction
</Parallax>
```

---

### Counter

Animated number counter.

```tsx
import { Counter } from '@/components/ui/motion'

<Counter to={1000} />
<Counter to={99.9} suffix="%" />
<Counter to={50} prefix="$" suffix="k" />
```

---

## Landing Page Components (`src/components/landing/`)

### Navbar

```tsx
import { Navbar } from '@/components/landing/navbar'

// Uses config from project.config.ts
<Navbar />
```

### Hero

```tsx
import { Hero } from '@/components/landing/hero'

// Uses content from project.config.ts
<Hero />
```

### Features

```tsx
import { Features } from '@/components/landing/features'

// Uses features from project.config.ts
<Features />
```

### Stats

```tsx
import { Stats } from '@/components/landing/stats'

// Uses stats from project.config.ts
<Stats />
```

### Testimonials

```tsx
import { Testimonials } from '@/components/landing/testimonials'

// Uses testimonials from project.config.ts
<Testimonials />
```

### CTA

```tsx
import { CTA } from '@/components/landing/cta'

<CTA />
```

### Footer

```tsx
import { Footer } from '@/components/landing/footer'

// Uses navigation.footer from project.config.ts
<Footer />
```

---

## Dashboard Components (`src/components/dashboard/`)

### Sidebar

```tsx
import { Sidebar } from '@/components/dashboard/sidebar'

// Uses navigation.dashboard from project.config.ts
<Sidebar />
```

### Header

```tsx
import { Header } from '@/components/dashboard/header'

<Header />
```

### MetricsOverview

```tsx
import { MetricsOverview } from '@/components/dashboard/metrics-overview'

// Pass your metrics data
<MetricsOverview metrics={[
  { label: 'Users', value: 1234, change: 12 },
  { label: 'Revenue', value: 5678, prefix: '$' },
]} />
```

### WeeklyChart

```tsx
import { WeeklyChart } from '@/components/dashboard/weekly-chart'

<WeeklyChart data={chartData} />
```

### ActivityFeed

```tsx
import { ActivityFeed } from '@/components/dashboard/activity-feed'

<ActivityFeed activities={activities} />
```

### GoalsProgress

```tsx
import { GoalsProgress } from '@/components/dashboard/goals-progress'

<GoalsProgress goals={goals} />
```

### QuickAddModal

```tsx
import { QuickAddModal } from '@/components/dashboard/quick-add-modal'

<QuickAddModal
  open={isOpen}
  onClose={() => setIsOpen(false)}
  onSubmit={handleSubmit}
/>
```

---

## Creating New Components

### Template

```tsx
'use client' // Only if using hooks/interactivity

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface MyComponentProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'primary' | 'secondary'
}

export function MyComponent({
  children,
  className,
  variant = 'default',
}: MyComponentProps) {
  const variants = {
    default: 'bg-white text-gray-900',
    primary: 'bg-brand-500 text-white',
    secondary: 'bg-gray-100 text-gray-700',
  }

  return (
    <motion.div
      className={cn(
        'base-classes',
        variants[variant],
        className
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {children}
    </motion.div>
  )
}
```

### Best Practices

1. **Use `cn()` for class merging** - Handles Tailwind conflicts properly
2. **Support className prop** - Allow customization
3. **Use TypeScript** - Define props interface
4. **Add 'use client'** - Only when needed (hooks, events)
5. **Use motion sparingly** - Not everything needs animation
6. **Support variants** - Make components flexible
7. **Follow naming convention** - PascalCase for components
