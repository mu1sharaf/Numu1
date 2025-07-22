# SmartFi - Smart Digital Wallet

## Overview

SmartFi is a comprehensive digital wallet application designed for youth and children, combining digital payments, financial education, cybersecurity, and AI-powered analytics. The platform provides an integrated experience from financial education to practical money management, serving multiple user demographics with features tailored to their needs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Mobile-First Design**: Responsive design optimized for mobile devices with bottom navigation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Authentication**: Replit Auth integration with OpenID Connect
- **Session Management**: Express sessions with PostgreSQL store
- **API Design**: RESTful APIs with structured error handling

### Database Architecture
- **Primary Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM with type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection Pooling**: Neon serverless connection pooling

## Key Components

### Authentication System
- **Provider**: Replit Auth with OpenID Connect
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **User Management**: Mandatory user table structure for Replit Auth compatibility
- **Security**: HTTP-only cookies with secure session management
- **Children's Mode**: Dedicated authentication flow with parental controls and email verification
- **Mode Selection**: Adult/Child mode selection with appropriate UI and safety measures

### Financial Management
- **Wallet Operations**: Balance management, transaction recording, and spending analytics
- **Categories**: Flexible expense categorization system
- **Savings Goals**: Target-based saving with progress tracking
- **Transaction History**: Comprehensive transaction logging with metadata

### AI Integration
- **Service**: OpenAI GPT-4o integration for financial insights
- **Features**: Spending pattern analysis, personalized recommendations, and educational content generation
- **Fallback**: Static insights when AI service is unavailable
- **Multi-language**: Arabic and English support for AI-generated content
- **AI Assistant**: Floating chat interface available on all pages with context-aware responses
- **Child Safety**: Specialized child-safe AI responses and content filtering
- **Security Monitoring**: Automated suspicious activity detection and real-time alerts

### Educational System
- **Content Management**: Structured educational content with difficulty levels
- **Progress Tracking**: User progress monitoring across educational modules
- **Achievements**: Gamified learning with achievement system
- **Interactive Learning**: Progress-based educational journeys
- **Children's Games**: Educational games including coin catch, savings challenge, and money matching
- **Interactive Stories**: Engaging financial education stories with page navigation and progress tracking
- **Parental Controls**: Safe learning environment with spending limits and supervision features

### Mobile-Optimized UI
- **Design System**: shadcn/ui with custom Arabic-friendly styling
- **Navigation**: Bottom navigation bar for mobile-first experience
- **Theming**: Dark/light mode support with CSS custom properties
- **Responsive**: Mobile-first design with desktop compatibility

## Data Flow

### User Journey
1. **Authentication**: Users authenticate via Replit Auth
2. **Dashboard**: Personalized dashboard with financial overview
3. **Transactions**: Users can add transactions, transfer money, and track spending
4. **Education**: Access to financial education content with progress tracking
5. **Goals**: Set and track savings goals with AI-powered recommendations
6. **Analytics**: AI-generated insights based on spending patterns

### Data Pipeline
1. **Input**: User interactions through React components
2. **API Layer**: Express.js routes handle business logic
3. **Database**: Drizzle ORM manages PostgreSQL operations
4. **AI Processing**: OpenAI integration for advanced analytics
5. **Response**: Structured JSON responses with error handling

### State Management
- **Server State**: TanStack Query manages API calls and caching
- **Client State**: React hooks for local component state
- **Session State**: Express sessions for authentication persistence
- **Theme State**: React context for theme management

## External Dependencies

### Core Infrastructure
- **Database**: Neon PostgreSQL serverless database
- **Authentication**: Replit Auth service
- **AI Services**: OpenAI API for intelligent features
- **Hosting**: Replit environment with custom domains

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript for type safety
- **Development**: Hot module replacement and error overlay
- **Database Tools**: Drizzle Kit for schema management

### UI/UX Libraries
- **Component Library**: Radix UI primitives with shadcn/ui styling
- **Icons**: Lucide React for consistent iconography
- **Styling**: Tailwind CSS with custom Arabic-friendly design tokens
- **Animations**: Class-based animations with CSS transitions

## Deployment Strategy

### Development Environment
- **Local Development**: Vite dev server with Express backend
- **Hot Reloading**: Automatic refresh for both client and server code
- **Database**: Development database with Drizzle migrations
- **Environment Variables**: Secure configuration management

### Production Deployment
- **Build Process**: Vite builds optimized client bundle, esbuild bundles server
- **Server**: Express server serves both API and static files
- **Database**: Production PostgreSQL with connection pooling
- **Environment**: Production environment variables and security headers

### Architecture Benefits
- **Scalability**: Serverless database and modular architecture
- **Maintainability**: TypeScript throughout the stack with clear separation of concerns
- **Performance**: Optimized builds, efficient query patterns, and caching strategies
- **Security**: Secure authentication, session management, and data validation
- **Internationalization**: Built-in Arabic and English support for Middle Eastern markets

### Key Design Decisions
- **Mobile-First**: Recognizing the target demographic's mobile usage patterns
- **AI Integration**: Leveraging AI for personalized financial education and insights
- **Bilingual Support**: Arabic and English to serve the regional market
- **Gamification**: Achievement system to encourage financial literacy
- **Security Focus**: Comprehensive security measures for financial data protection