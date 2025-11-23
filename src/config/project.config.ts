/**
 * Project Configuration
 *
 * Centralized configuration for branding, features, and app settings.
 * Modify this file to customize your project.
 */

export const projectConfig = {
  // ============================================
  // BRANDING
  // ============================================
  name: 'My App',
  tagline: 'Your tagline goes here',
  description: 'A modern web application built with Next.js 14',

  // Logo settings
  logo: {
    icon: '✦', // Emoji or path to SVG
    text: 'MyApp',
  },

  // ============================================
  // THEME COLORS
  // ============================================
  // These map to Tailwind CSS variables
  colors: {
    // Primary brand color
    primary: {
      name: 'brand',
      hue: 142, // Green by default (HSL hue value)
    },
    // Accent colors for different features
    accents: {
      energy: { hue: 24, name: 'Energy' },    // Orange
      calm: { hue: 270, name: 'Calm' },       // Purple
      info: { hue: 187, name: 'Info' },       // Cyan
      alert: { hue: 0, name: 'Alert' },       // Red
    },
  },

  // ============================================
  // FEATURES
  // ============================================
  features: {
    auth: {
      enabled: true,
      providers: ['credentials'], // 'credentials', 'google', 'github'
      requireEmailVerification: false,
    },
    dashboard: {
      enabled: true,
      sidebar: true,
    },
    landing: {
      enabled: true,
      sections: ['hero', 'features', 'stats', 'testimonials', 'cta'],
    },
    darkMode: true,
    analytics: false,
  },

  // ============================================
  // NAVIGATION
  // ============================================
  navigation: {
    main: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'About', href: '#about' },
    ],
    dashboard: [
      { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'Analytics', href: '/dashboard/analytics', icon: 'BarChart3' },
      { label: 'Settings', href: '/dashboard/settings', icon: 'Settings' },
    ],
    footer: {
      product: [
        { label: 'Features', href: '#features' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Changelog', href: '/changelog' },
      ],
      company: [
        { label: 'About', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Careers', href: '/careers' },
      ],
      legal: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
      ],
    },
  },

  // ============================================
  // SOCIAL LINKS
  // ============================================
  social: {
    twitter: 'https://twitter.com/yourusername',
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
  },

  // ============================================
  // SEO & METADATA
  // ============================================
  seo: {
    title: 'My App - Your Tagline',
    description: 'A modern web application built with Next.js 14',
    keywords: ['nextjs', 'react', 'typescript', 'tailwind'],
    ogImage: '/og-image.png',
    twitterHandle: '@yourusername',
  },

  // ============================================
  // CONTENT PLACEHOLDERS
  // ============================================
  content: {
    hero: {
      title: 'Build Something Amazing',
      titleHighlight: 'Amazing',
      subtitle: 'A modern, production-ready starter template with everything you need to launch your next project.',
      cta: {
        primary: { text: 'Get Started', href: '/register' },
        secondary: { text: 'Learn More', href: '#features' },
      },
    },
    features: [
      {
        icon: 'Zap',
        title: 'Lightning Fast',
        description: 'Built on Next.js 14 with App Router for optimal performance.',
        color: 'brand',
      },
      {
        icon: 'Shield',
        title: 'Secure by Default',
        description: 'Authentication and security best practices built-in.',
        color: 'calm',
      },
      {
        icon: 'Palette',
        title: 'Beautiful UI',
        description: 'Stunning animations and responsive design out of the box.',
        color: 'energy',
      },
      {
        icon: 'Code',
        title: 'Developer Experience',
        description: 'TypeScript, ESLint, and modern tooling configured.',
        color: 'info',
      },
    ],
    stats: [
      { value: '99.9%', label: 'Uptime' },
      { value: '10x', label: 'Faster Development' },
      { value: '50+', label: 'Components' },
      { value: '24/7', label: 'Support' },
    ],
    testimonials: [
      {
        quote: 'This boilerplate saved us weeks of development time.',
        author: 'Jane Doe',
        role: 'CTO, TechCorp',
        avatar: '/avatars/1.jpg',
      },
      {
        quote: 'The code quality and architecture are top-notch.',
        author: 'John Smith',
        role: 'Lead Developer, StartupXYZ',
        avatar: '/avatars/2.jpg',
      },
    ],
  },
} as const

export type ProjectConfig = typeof projectConfig
