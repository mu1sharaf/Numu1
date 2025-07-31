# نمو - تطبيق التعليم المالي من بنك الانماء

## Overview
نمو is the official financial education application from Alinma Bank, designed to teach children and youth the fundamentals of financial management, saving, and investing. The application combines interactive financial education with AI and secure savings tools, focusing on a safe environment for children under parental supervision. Its vision is to foster financial literacy from a young age, leveraging interactive and AI-driven methods within a trusted banking framework.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture
### Design Principles
- **Arabic-First Design**: Primary focus on Arabic language with RTL layout support.
- **Alinma Bank Branding**: Official cream and brown color scheme, and visual identity.
- **Parent-Child Architecture**: Dual interfaces for parents/guardians and children with safety controls and independent financial data.
- **AI Integration**: Leveraging AI for personalized financial education and insights.
- **Mobile-First**: Optimized for mobile usage patterns with responsive design.
- **Banking Standards**: Compliance with Alinma Bank's security and regulatory requirements.
- **Gamification**: Achievement system and interactive elements to encourage financial literacy.

### Technical Stack
- **Frontend**: React with TypeScript (Vite), Tailwind CSS (shadcn/ui), TanStack Query for state management, Wouter for routing.
- **Backend**: Node.js with Express.js (TypeScript, ES modules), Replit Auth (OpenID Connect), Express sessions with PostgreSQL store.
- **Database**: PostgreSQL (Neon serverless), Drizzle ORM (type-safe operations), Drizzle Kit for schema management.

### Key Features
- **Authentication**: Replit Auth with OpenID Connect, HTTP-only cookies, dedicated authentication flow for children with parental controls. Demo mode available for immediate access.
- **Financial Management**: Wallet operations (balance, transactions, analytics), flexible expense categorization, target-based savings goals, comprehensive transaction logging.
- **AI Integration**: OpenAI GPT-4o for financial insights (spending analysis, recommendations, educational content), multi-language support (Arabic/English), child-safe AI responses, security monitoring for suspicious activity. Integrated with Zapier webhook for advanced chatbot capabilities.
- **Educational System**: Structured content with difficulty levels, progress tracking, gamified achievements, interactive learning journeys, children's games (coin catch, savings challenge, money matching), interactive stories, parental controls for spending limits. Includes "الشرطي الرقمي" (Digital Policeman) game for children and "وعي رقمي" (Digital Awareness) content for adults.
- **Reporting & Insights**: Weekly/monthly children's financial reports for parents, financial overview cards, spending category breakdowns. Financial IQ Meter widget for children based on savings vs. spending behavior.
- **Calculators**: Smart Savings Calculator for adults, child-friendly "Magic Savings Calculator" with playful interface.
- **Theming**: Dark/light mode support with professional Alinma branding colors and an updated olive green theme.

## External Dependencies
- **Database**: Neon PostgreSQL (serverless hosting).
- **Authentication**: Replit Auth service.
- **AI Services**: OpenAI API, Zapier Webhook.
- **Hosting**: Replit environment.
- **UI/UX Libraries**: Radix UI primitives, shadcn/ui, Lucide React (icons), Tailwind CSS.