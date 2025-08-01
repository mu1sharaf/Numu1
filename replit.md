# نمو - تطبيق التعليم المالي من بنك الانماء

## Overview
نمو is the official financial education application from Alinma Bank, designed to teach children and youth the fundamentals of financial management, saving, and investing. The application combines interactive financial education with AI and secure savings tools, focusing on a safe environment for children under parental supervision. Its vision is to foster financial literacy from a young age, leveraging interactive and AI-driven methods within a trusted banking framework.

## User Preferences
Preferred communication style: Simple, everyday language.

## Recent Changes (August 1, 2025)
✅ **Complete Wallet Separation Implemented**
- Completely separated adult and child savings goals by `walletType`
- Updated children's dashboard API to properly fetch child-specific goals (`getSavingsGoalsByUser(userId, "child")`)
- Enhanced children's savings endpoint to use actual child data instead of hardcoded values
- Added dedicated children transactions endpoint for complete independence
- Added WalletSeparationInfo component to visually demonstrate the independence
- Each wallet type now has completely independent: goals, transactions, balance, and financial data
- Parents can only monitor children's data through oversight interface, cannot directly modify child wallets

✅ **Digital Police Game Fully Functional** (Latest)
- Fixed routing issues - game now properly wrapped in ChildrenLayout from App.tsx
- Completely rebuilt the game with 10 comprehensive fraud-awareness questions
- Questions cover: suspicious links, scam calls, fake ads, personal info requests, banking fraud
- Progressive difficulty levels (easy, medium, hard) with educational explanations
- Interactive quiz format with visual feedback and scoring system
- Child-friendly green gradient background theme matching children's interface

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
- **Financial Management**: Complete wallet independence with full separation between adult and child financial systems. Each wallet type has dedicated goals, transactions, and balances. Child savings goals are fetched and managed independently using `walletType: "child"` while adult goals use `walletType: "adult"`. Parents can monitor children's financial activity through oversight interface but cannot directly modify child wallet data, ensuring complete autonomy and security.
- **AI Integration**: Smart AI Assistant powered by OpenAI GPT-4o with dual-mode operation: Child Mode (ages 6-14) provides fun, simple financial tips in Arabic with age-appropriate language and emoji; Parent Mode offers comprehensive financial analysis, spending tracking insights, and educational guidance. Features include integrated calculator functionality, real-time user context awareness, fallback responses, and extensive console logging for debugging. Temperature set to 0.6 for balanced creativity and accuracy.
- **Educational System**: Structured content with difficulty levels, progress tracking, gamified achievements, interactive learning journeys. Complete 8-category system with 36 interactive activities including: basic financial literacy, savings planning, smart spending, financial security, interactive stories (4 stories), digital police game (3 levels), and interactive games (5 games). Includes comprehensive parental controls.
- **Navigation Structure**: Children interface with 4 main tabs: Home, Piggy Bank, Learn, Goals, and Profile (replacing calculator). Adult interface completely separated from child wallets - parents access child data only through parental oversight page. Comprehensive back button navigation implemented across all pages with consistent design using a reusable BackButton component.
- **Reporting & Insights**: Comprehensive parental oversight dashboard with complete child financial monitoring including: balance tracking, savings goals progress, learning achievements, transaction history, and financial IQ metrics. Parents access all child data through centralized oversight interface only.
- **Calculators**: Smart Savings Calculator for adults, child-friendly "Magic Savings Calculator" with playful interface.
- **Theming**: Dark/light mode support with professional Alinma branding colors and an updated olive green theme.

## External Dependencies
- **Database**: Neon PostgreSQL (serverless hosting).
- **Authentication**: Replit Auth service.
- **AI Services**: OpenAI API, Zapier Webhook.
- **Hosting**: Replit environment.
- **UI/UX Libraries**: Radix UI primitives, shadcn/ui, Lucide React (icons), Tailwind CSS.