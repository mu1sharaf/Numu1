# نمو - تطبيق التعليم المالي من بنك الانماء

## Overview

نمو هو تطبيق التعليم المالي الرسمي من بنك الانماء، مخصص لتعليم الأطفال والشباب أساسيات الإدارة المالية والادخار والاستثمار. يجمع التطبيق بين التعليم المالي التفاعلي والذكاء الاصطناعي وأدوات الادخار الآمنة، مع تركيز خاص على البيئة الآمنة للأطفال تحت إشراف أولياء الأمور.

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
- **Arabic-First Design**: Primary focus on Arabic language with RTL layout support
- **Alinma Bank Branding**: Official cream and brown color scheme (#F5F3F0, #8B6B47, #D4AF37) and visual identity
- **Parent-Child Architecture**: Dual interfaces for parents/guardians and children with safety controls
- **AI Integration**: Leveraging AI for personalized financial education and insights
- **Mobile-First**: Recognizing the target demographic's mobile usage patterns
- **Banking Standards**: Compliance with Alinma Bank's security and regulatory requirements
- **Gamification**: Achievement system to encourage financial literacy in children

### Recent Changes (July 27, 2025)
- ✓ Complete rebranding from "SmartFi" to "نمو" (Numu/Growth)
- ✓ Updated visual identity to match Alinma Bank's official branding
- ✓ Integrated Alinma Bank logo and color scheme throughout the application
- ✓ Redesigned landing page with Arabic-first approach and bank-style interface
- ✓ Updated HTML metadata with Arabic language and SEO optimization
- ✓ Fixed routing to display Landing page instead of Login for unauthenticated users
- ✓ Updated color scheme to Alinma Bank's cream and brown theme
- ✓ Replaced blue/green colors with cream (#F5F3F0), brown (#8B6B47), and gold (#D4AF37) tones
- ✓ Applied new color palette to all UI components, gradients, and interactive elements
- ✓ Professional design upgrade: Removed all childish emojis and colors
- ✓ AI assistant bot color changed to professional black
- ✓ Replaced all emojis with Lucide professional icons (ArrowUpRight, TrendingUp, BarChart3, LineChart)
- ✓ Updated achievements, savings goals, and financial growth icons with upward arrows and trend indicators
- ✓ Maintained colorful elements only in children's mode for age-appropriate experience
- ✓ Enhanced professional banking interface suitable for financial institutions
- ✓ Added password protection for switching from children's mode to adult mode (default: 1234)
- ✓ Removed "parental controls" references from adult wallet descriptions - controls are only for children's wallets
- ✓ Enhanced children's layout with secure password modal for mode switching
- ✓ Enhanced AI system to focus on emotional control and impulse management in financial decisions
- ✓ Added dedicated "Emotional Control Tips" section in Home page with practical advice
- ✓ Integrated behavioral finance advice: 24-hour rule, self-reflection questions, and breathing techniques
- ✓ Updated AI prompts to emphasize patience, self-discipline, and avoiding emotional spending triggers
- ✓ Fixed balance not updating issue by adding automatic refetch every 5 seconds
- ✓ Corrected account label from "حساب الأطفال" to "محفظة البالغين" in adult mode
- ✓ Adjusted AI chat bot position to avoid covering bottom navigation (moved from bottom-6 to bottom-20)
- ✓ Fixed home button navigation to point to /home instead of root for proper wallet access
- ✓ Enhanced children's layout with proper "الرئيسية" label instead of "البيت"
- ✓ Made emotional control tips section collapsible with expand/collapse functionality
- ✓ Added ChevronUp/ChevronDown icons for better user experience in collapsible sections
- ✓ Fixed all quick action buttons (Transfer, Goals, Learn, More) to navigate to appropriate pages
- ✓ Added clickable navigation to all section buttons ("Add Goal", "View All", "View More")
- ✓ Fixed achievements display to show "150 points" instead of 0
- ✓ Added comprehensive Educational Progress section with visual progress indicators
- ✓ Enhanced Education page with YouTube video integration for savings category
- ✓ Added video player with thumbnail, duration, and direct YouTube links
- ✓ Updated video title to "ثقافة الادخار 💰" and corrected duration to 1:11
- ✓ Fixed progress calculation to show realistic percentages based on completed lessons
- ✓ Added comprehensive educational content with AI-generated lessons for all categories
- ✓ Enhanced lessons with detailed content previews and progress tracking
- ✓ Added educational content for basics, investment, and budgeting sections
- ✓ Implemented separate balance system: Adults have 1500 SAR, Children have 150 SAR
- ✓ Added childBalance column to users table and updated database schema
- ✓ Created separate API endpoints for children's balance management
- ✓ Fixed balance separation between adult and children modes
- ✓ Added Smart Savings Calculator with professional Calculator icon
- ✓ Created comprehensive calculator page with monthly income, target amount, and duration inputs
- ✓ Implemented smart calculation logic showing monthly savings amount and feasibility percentage
- ✓ Added professional advice system with green/red feedback based on feasibility
- ✓ Integrated calculator into main navigation with 2x2 grid layout for better space utilization
- ✓ Created child-friendly "Magic Savings Calculator" with colorful design and emojis
- ✓ Added playful interface with cute animations, gradients, and child-appropriate language
- ✓ Integrated calculator into children's navigation bar and main dashboard
- ✓ Used terms like "toys" instead of "products" and "allowance" instead of "income" for kids
- ✓ Added encouraging messages and fun decorative elements throughout the interface
- ✓ AI assistant button now visible only on wallet pages (/home and /children) without auto-opening
- ✓ Consolidated games and stories under education section with collapsible dropdown menu
- ✓ Implemented complete wallet separation: adults and children have completely independent financial data
- ✓ Added walletType field to transactions, savings goals, and user achievements tables
- ✓ Updated all API endpoints to support wallet type filtering
- ✓ Created separate children's goals page with child-friendly interface and emojis
- ✓ Enhanced database schema to support complete data separation between adult and child wallets
- ✓ Updated storage layer to filter data by wallet type (adult/child)
- ✓ Implemented collapsible navigation menu with education section expandable to show games, stories, lessons, and calculator
- ✓ Separated calculator from education section: now has its own navigation button outside education dropdown
- ✓ Reorganized children's navigation: Home, Piggy Bank, Learn (expandable), Calculator, Goals
- ✓ Education section now contains only: lessons, games, and interactive stories
- ✓ Comprehensive branding update: replaced all "ريال" text with official Saudi Riyal symbol throughout the application
- ✓ Created reusable RiyalSymbol component with consistent sizing (sm/md/lg/xl) for inline usage across all interfaces
- ✓ Updated multiple interface files: ChildrenMode, ChildrenPiggyBank, ChildrenSavingsCalculator, SavingsCalculator with symbol integration
- ✓ Maintained professional adult interface and child-friendly design while incorporating modern Saudi Riyal branding
- ✓ Enhanced visual identity with authentic currency symbol for better user experience and brand consistency
- ✓ Mobile optimization for children's interfaces: reduced text sizes from text-xl/text-2xl to text-base/text-sm for iPhone 16 compatibility
- ✓ Compact padding changes: adjusted from py-6 px-8 to py-2 px-3 throughout children's pages for better mobile space utilization
- ✓ Icon size optimization: reduced from text-2xl/h-16 w-16 to text-lg/h-6 w-6 across ChildrenMode, ChildrenPiggyBank, and ChildrenGames
- ✓ Button size standardization: changed from size="lg" h-16 to size="sm" h-8/h-10 for mobile-friendly interaction
- ✓ Maintained colorful design and functionality while improving mobile readability and reducing visual clutter

### Recent Updates (July 29, 2025)
- ✓ Reorganized Home page layout with optimized Quick Actions: moved to 3-column grid (شحن، تحويل، حاسبة الادخار)  
- ✓ Removed redundant navigation items from header (goals and education) as they exist in bottom navigation
- ✓ Added professional Children's Wallets section with individual wallet cards and "Add Child" functionality
- ✓ Implemented visual wallet cards with gradients, balances, and easy navigation to child accounts
- ✓ Fixed parent mode navigation bug: now correctly redirects from children's mode to /home instead of wallet selection
- ✓ Enhanced user experience with proper navigation flow between adult and children interfaces
- ✓ Integrated Saudi Riyal symbol in children's wallet balance displays for consistency
- ✓ Implemented digital security education: "الشرطي الرقمي" for children and "وعي رقمي" for adults
- ✓ Created ChildrenSecurityGame with interactive scenarios against scammers and hackers
- ✓ Added "الوعي الرقمي" card to adult Education page with Shield icon and red-orange gradient
- ✓ Fixed TypeScript errors and Lock component conflicts in ChildrenLearn page
- ✓ Updated Home page Quick Actions to include "الوعي الرقمي" button with Shield icon
- ✓ Fixed "Page Not Found 404" error when switching from children's mode to parent mode
- ✓ Replaced window.location.href with wouter's setLocation for proper client-side navigation
- ✓ Updated both ChildrenLayout and ChildrenTopBar components to use React routing instead of page reloads
- ✓ Fixed mobile navigation button layout issues with proper positioning and spacing
- ✓ Enhanced children's navigation bar with max-width container and improved touch targets
- ✓ Created comprehensive ChildReports.tsx page for weekly and monthly children's financial reports
- ✓ Added interactive report navigation with week/month selection
- ✓ Implemented financial overview cards with income, expenses, savings, and goals tracking
- ✓ Added achievements display and spending category breakdowns with progress indicators
- ✓ Enhanced viewport settings for better mobile display scaling
- ✓ Started implementation of parent-accessible reports for monitoring children's financial activity

### Recent Deployment Fix (July 31, 2025)
- ✓ Fixed critical deployment error: "Build failed due to missing export 'formatCurrencyWithSymbol'"
- ✓ Created missing formatCurrencyWithSymbol.ts module with proper TypeScript function definitions
- ✓ Updated import statements in Goals.tsx, Home.tsx, and Wallet.tsx to use utils.ts as source
- ✓ Fixed function signature to accept optional size parameter for backward compatibility  
- ✓ Resolved all TypeScript errors including missing type annotations for 'goal' parameters
- ✓ Fixed undefined variable reference (setIsCreateGoalDialogOpen → setIsAddGoalOpen)
- ✓ Added proper export/import structure to prevent future deployment issues
- ✓ Verified successful build with no errors - application now ready for deployment

### Latest Updates (July 31, 2025)
- ✓ **Refined Olive Green Color Theme**: Updated entire application to use natural growth-focused palette
- ✓ **Primary Colors**: Olive Green (#6E8A5F), Warm Beige (#FDF9F6), Soft Brown (#4B3F2F)
- ✓ **Component Updates**: Children's layout, navigation, and UI elements now use olive green theme
- ✓ **Enhanced Visual Identity**: Calm, trustworthy color scheme reflecting financial growth and stability
- ✓ **Dark Mode Support**: Updated dark mode with complementary olive and brown tones
- ✓ **Authorization Bypass**: Removed mandatory Replit authorization screen for immediate app access
- ✓ **Demo Mode**: Implemented demo user system bypassing authentication requirements  
- ✓ **Route Access**: All app features now accessible directly without login process
- ✓ **Arabic Text Fix**: Corrected spelling error "محدخر" to "مدخر" in children's achievement badges
- ✓ **User Experience**: Streamlined access for demonstration and testing purposes
- ✓ **Balance Management**: Fixed immediate balance updates after top-up operations with optimistic UI updates
- ✓ **Global Balance System**: Created comprehensive balance management using React Query for consistency across all screens
- ✓ **Form Layout Update**: Changed name field order in registration forms - first name on right, family name on left
- ✓ **Example Name Update**: Changed family name placeholder from "محمد" to "الغامدي" for better cultural representation
- ✓ **Navigation Buttons**: Swapped positions of Next/Previous buttons - "التالي" (Next) now on right, "السابق" (Previous) on left
- ✓ **Date Format**: Changed date input to display in English format (LTR direction) for better usability
- ✓ **Favicon Update**: Added multiple favicon declarations including Apple touch icon and shortcut icon for broader browser compatibility
- ✓ **iPhone 16 Mobile Optimization**: Redesigned children's mode interface for iPhone 16 screen dimensions with compact spacing and smaller text sizes
- ✓ **Responsive Layout**: Reduced container width with max-w-md constraint and optimized padding for mobile devices
- ✓ **UI Element Scaling**: Minimized icons, buttons, and cards sizes for better mobile readability and touch interaction
- ✓ **Performance Improvements**: Reduced animation duration and simplified hover effects for better mobile performance
- ✓ **Children's Security Game Navigation**: Added comprehensive navigation controls with top control bar, exit buttons, and ChildrenLayout integration
- ✓ **Balance Display Optimization**: Centered balance amount on screen and moved Riyal symbol to left side for better Arabic layout consistency
- ✓ **Adult Digital Awareness Center**: Enhanced with navigation controls, YouTube video integration, and tabbed interface for videos and interactive quiz
- ✓ **Educational Video Content**: Integrated 6 fraud prevention videos in Digital Awareness section and moved 2 savings education videos to Education/Savings section with thumbnail previews and external link functionality
- ✓ **Interactive Security Quiz**: Added 5-question digital security quiz with scoring system and educational feedback for adult users

### Latest Updates (July 31, 2025) - Zapier AI Integration
- ✓ **Zapier Webhook Integration**: Replaced local AI responses with external Zapier webhook chatbot system
- ✓ **Smart Assistant Upgrade**: AI assistant now powered by https://hooks.zapier.com/hooks/catch/24031910/u4h5o4b/ webhook
- ✓ **Contextual Data Sharing**: Enhanced payload includes user details, balance, mode (adult/child), and transaction context
- ✓ **Bilingual Support**: Maintains Arabic language preference and culturally appropriate responses 
- ✓ **Error Resilience**: Added fallback responses for webhook failures with graceful error handling
- ✓ **Real-time Processing**: User messages sent instantly to external AI service for advanced financial guidance
- ✓ **Comprehensive Context**: Webhook receives user balance, wallet type, timestamp, and app identification for personalized responses
- ✓ **Navigation Consistency**: Both children's and adult digital awareness sections now have consistent navigation controls preventing users from getting stuck
- ✓ **Complete Wallet Separation**: Implemented full independence between adult and children's wallets with separate balances, goals, and transactions
- ✓ **Parental Oversight System**: Created dedicated parental oversight page for monitoring children's financial activities without direct intervention
- ✓ **Independent Financial Management**: Each wallet type (adult/child) maintains completely separate financial data using walletType filtering
- ✓ **Educational Content Reorganization**: Moved savings education videos from Digital Awareness to Education/Savings section for better content organization
- ✓ **Financial IQ Meter Widget**: Added smart scoring system (0-100) to children's dashboard based on savings vs spending behavior
- ✓ **Dynamic IQ Scoring**: Implemented scoring logic with +30 points for savings > spending, +20 per completed goal, +10 per challenge, -15 for overspending
- ✓ **Arabic IQ Interface**: Created "ذكاءك المالي" progress indicator with color-coded feedback and motivational messages
- ✓ **Smart Recommendations System**: Built context-aware parental guidance on parent dashboard based on child spending patterns
- ✓ **Behavioral Analysis**: Added recommendation logic for high spending alerts, savings achievements, and balanced financial habits
- ✓ **Parental Insights**: Integrated weekly spending analysis with category breakdown and actionable Arabic recommendations
- ✓ **Password Protection Restored**: Re-enabled password protection (default: 1234) for switching from children's mode to adult wallet interface
- ✓ **Day/Night Mode Toggle**: Added theme toggle button back to children's top taskbar for easy dark/light mode switching
- ✓ **Children's Top Taskbar**: Created fixed top navigation with theme toggle, app title, and parent mode access button
- ✓ **UI Cleanup**: Removed old bottom navigation design from all children's wallet pages, keeping only the clean new top taskbar design
- ✓ **Simplified Navigation**: Eliminated duplicate navigation components and complex expandable menus for cleaner user interface
- ✓ **Optimized Layout**: Reduced padding and improved spacing with clean design focused on top taskbar functionality
- ✓ **Prominent Language Toggle**: Created fixed floating language toggle button with teal color scheme, animations, and pulsing indicator for better user visibility
- ✓ **Enhanced Language Accessibility**: Added prominent language switching across all pages with visual attention-grabbing features and mobile optimization
- ✓ **Language Toggle Position Fix**: Moved floating language toggle to avoid covering page titles, hidden on wallet-type page where local toggle exists
- ✓ **Complete Translation Implementation**: Added comprehensive Arabic/English translations for WalletType page features and fixed all missing translation keys
- ✓ **Bug Fixes**: Resolved LanguageToggle component deletion issue and restored proper import statements across all pages