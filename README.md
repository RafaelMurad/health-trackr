# HealthTrackr 🏃‍♂️💪

A modern, AI-powered health tracking application built with Next.js 14, featuring an immersive UI inspired by award-winning designs.

![HealthTrackr Preview](./public/og-image.png)

## Features

### 🎯 Comprehensive Health Tracking
- **Weight Tracking** - Monitor your weight journey with beautiful visualizations
- **Sleep Analysis** - Track sleep patterns, quality, and duration
- **Mood Tracking** - Log emotions and discover patterns with AI insights
- **Activity Monitor** - Track steps, workouts, and active minutes
- **Hydration Tracker** - Stay hydrated with smart reminders
- **Nutrition Logging** - Log meals and track macros

### 🤖 AI-Powered Insights
- Personalized health recommendations
- Pattern recognition and correlations
- Smart goal suggestions
- Predictive analytics

### ✨ Modern UI/UX
- Immersive scroll animations
- Glass morphism design
- Dark/Light theme support
- Responsive design
- Micro-interactions
- Beautiful data visualizations

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Database**: [Prisma](https://www.prisma.io/) + SQLite (dev) / PostgreSQL (prod)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Charts**: [Recharts](https://recharts.org/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/health-trackr.git
cd health-trackr
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env
\`\`\`

4. Initialize the database:
\`\`\`bash
npx prisma db push
npm run db:seed
\`\`\`

5. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Account

After seeding the database, you can log in with:
- **Email**: demo@healthtrackr.app
- **Password**: password123

## Project Structure

\`\`\`
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Dashboard pages
│   └── api/               # API routes
├── components/
│   ├── dashboard/         # Dashboard components
│   ├── landing/           # Landing page components
│   └── ui/                # Reusable UI components
├── lib/                   # Utilities and configurations
├── store/                 # Zustand state management
└── types/                 # TypeScript types
\`\`\`

## Scripts

\`\`\`bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run db:push    # Push Prisma schema to database
npm run db:studio  # Open Prisma Studio
npm run db:seed    # Seed database with sample data
\`\`\`

## Environment Variables

\`\`\`env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# App
NEXT_PUBLIC_APP_NAME="HealthTrackr"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
\`\`\`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Docker

\`\`\`bash
docker build -t health-trackr .
docker run -p 3000:3000 health-trackr
\`\`\`

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Design inspiration from [Awwwards](https://www.awwwards.com/)
- Icons from [Lucide](https://lucide.dev/)
- UI components from [Radix UI](https://www.radix-ui.com/)

---

Built with ❤️ for better health
