# SmartFi - Complete Codebase

## Repository Overview
SmartFi is an innovative Arabic digital wallet and financial education platform specifically designed to empower youth and families through engaging, interactive financial management tools.

## Project Structure
```
smartfi/
├── client/src/                 # Frontend React application
├── server/                     # Backend Express API
├── shared/                     # Shared types and schemas
├── package.json               # Dependencies
└── configuration files
```

---

## Package.json
```json
{
  "name": "rest-express",
  "version": "1.0.0",
  "type": "module",
  "license": "MIT",
  "scripts": {
    "dev": "NODE_ENV=development tsx server/index.ts",
    "build": "vite build && esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist",
    "start": "NODE_ENV=production node dist/index.js",
    "check": "tsc",
    "db:push": "drizzle-kit push"
  },
  "dependencies": {
    "@anthropic-ai/sdk": "^0.37.0",
    "@hookform/resolvers": "^3.10.0",
    "@neondatabase/serverless": "^0.10.4",
    "@radix-ui/react-accordion": "^1.2.4",
    "@radix-ui/react-alert-dialog": "^1.1.7",
    "@radix-ui/react-avatar": "^1.1.4",
    "@radix-ui/react-checkbox": "^1.1.5",
    "@radix-ui/react-dialog": "^1.1.7",
    "@radix-ui/react-dropdown-menu": "^2.1.7",
    "@radix-ui/react-label": "^2.1.3",
    "@radix-ui/react-popover": "^1.1.7",
    "@radix-ui/react-progress": "^1.1.3",
    "@radix-ui/react-select": "^2.1.7",
    "@radix-ui/react-slider": "^1.2.4",
    "@radix-ui/react-tabs": "^1.1.4",
    "@radix-ui/react-toast": "^1.2.7",
    "@radix-ui/react-tooltip": "^1.2.0",
    "@tanstack/react-query": "^5.60.5",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "connect-pg-simple": "^10.0.0",
    "date-fns": "^3.6.0",
    "drizzle-orm": "^0.39.1",
    "drizzle-zod": "^0.7.0",
    "embla-carousel-react": "^8.6.0",
    "express": "^4.21.2",
    "express-session": "^1.18.1",
    "framer-motion": "^11.13.1",
    "input-otp": "^1.4.2",
    "lucide-react": "^0.453.0",
    "openai": "^5.11.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.55.0",
    "react-icons": "^5.4.0",
    "recharts": "^2.15.2",
    "tailwind-merge": "^2.6.0",
    "tailwindcss-animate": "^1.0.7",
    "wouter": "^3.3.5",
    "zod": "^3.24.2"
  }
}
```

---

## Shared Schema (shared/schema.ts)
```typescript
import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  decimal,
  integer,
  boolean,
  uuid,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  balance: decimal("balance", { precision: 10, scale: 2 }).default("1500.00"),
  childBalance: decimal("child_balance", { precision: 10, scale: 2 }).default("150.00"),
  points: integer("points").default(0),
  isChild: boolean("is_child").default(false),
  parentId: varchar("parent_id"),
  nafathId: varchar("nafath_id").unique(),
  pin: varchar("pin"),
  theme: varchar("theme").default("light"),
  language: varchar("language").default("ar"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const categories = pgTable("categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  nameAr: text("name_ar").notNull(),
  icon: text("icon").notNull(),
  color: text("color").notNull(),
  isDefault: boolean("is_default").default(true),
  userId: varchar("user_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const transactions = pgTable("transactions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id").notNull(),
  walletType: varchar("wallet_type").default("adult"), // 'adult' or 'child'
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  type: varchar("type").notNull(), // 'income', 'expense', 'transfer'
  categoryId: uuid("category_id"),
  description: text("description"),
  descriptionAr: text("description_ar"),
  merchant: text("merchant"),
  merchantAr: text("merchant_ar"),
  status: varchar("status").default("completed"), // 'pending', 'completed', 'failed'
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const savingsGoals = pgTable("savings_goals", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id").notNull(),
  walletType: varchar("wallet_type").default("adult"), // 'adult' or 'child'
  title: text("title").notNull(),
  titleAr: text("title_ar").notNull(),
  targetAmount: decimal("target_amount", { precision: 10, scale: 2 }).notNull(),
  currentAmount: decimal("current_amount", { precision: 10, scale: 2 }).default("0.00"),
  emoji: text("emoji").default("🎯"),
  targetDate: timestamp("target_date"),
  isCompleted: boolean("is_completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Achievement system
export const achievements = pgTable("achievements", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  nameAr: text("name_ar").notNull(),
  description: text("description"),
  descriptionAr: text("description_ar"),
  emoji: text("emoji").notNull(),
  points: integer("points").notNull(),
  condition: text("condition").notNull(), // JSON string describing the condition
  isDefault: boolean("is_default").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userAchievements = pgTable("user_achievements", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id").notNull(),
  walletType: varchar("wallet_type").default("adult"), // 'adult' or 'child'
  achievementId: uuid("achievement_id").notNull(),
  unlockedAt: timestamp("unlocked_at").defaultNow(),
});

// Education system
export const educationContent = pgTable("education_content", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  titleAr: text("title_ar").notNull(),
  content: text("content").notNull(),
  contentAr: text("content_ar").notNull(),
  type: varchar("type").notNull(), // 'article', 'video', 'quiz', 'lesson'
  difficulty: varchar("difficulty").default("beginner"), // 'beginner', 'intermediate', 'advanced'
  duration: integer("duration"), // in minutes
  emoji: text("emoji").default("📚"),
  isPublished: boolean("is_published").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userProgress = pgTable("user_progress", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id").notNull(),
  contentId: uuid("content_id").notNull(),
  progress: integer("progress").default(0), // percentage 0-100
  isCompleted: boolean("is_completed").default(false),
  timeSpent: integer("time_spent").default(0), // in minutes
  lastAccessedAt: timestamp("last_accessed_at").defaultNow(),
});

// AI Insights system
export const aiInsights = pgTable("ai_insights", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id").notNull(),
  type: varchar("type").notNull(), // 'spending_tip', 'savings_advice', 'budget_warning'
  title: text("title").notNull(),
  titleAr: text("title_ar").notNull(),
  message: text("message").notNull(),
  messageAr: text("message_ar").notNull(),
  data: jsonb("data"), // additional data used to generate the insight
  isRead: boolean("is_read").default(false),
  validUntil: timestamp("valid_until"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Parental control system
export const parentalTasks = pgTable("parental_tasks", {
  id: uuid("id").primaryKey().defaultRandom(),
  parentId: varchar("parent_id").notNull(),
  childId: varchar("child_id").notNull(),
  title: text("title").notNull(),
  titleAr: text("title_ar").notNull(),
  description: text("description").notNull(),
  descriptionAr: text("description_ar").notNull(),
  rewardAmount: decimal("reward_amount", { precision: 10, scale: 2 }).notNull(),
  requiredCount: integer("required_count").default(1),
  currentCount: integer("current_count").default(0),
  isCompleted: boolean("is_completed").default(false),
  isRewardPaid: boolean("is_reward_paid").default(false),
  emoji: text("emoji").default("🎯"),
  dueDate: timestamp("due_date"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const taskProgress = pgTable("task_progress", {
  id: uuid("id").primaryKey().defaultRandom(),
  taskId: uuid("task_id").notNull(),
  childId: varchar("child_id").notNull(),
  completedAt: timestamp("completed_at").defaultNow(),
  notes: text("notes"),
  notesAr: text("notes_ar"),
  parentApproved: boolean("parent_approved").default(false),
  approvedAt: timestamp("approved_at"),
});

// Parental reports system
export const parentalReports = pgTable("parental_reports", {
  id: uuid("id").primaryKey().defaultRandom(),
  parentId: varchar("parent_id").notNull(),
  childId: varchar("child_id").notNull(),
  reportType: varchar("report_type").$type<"weekly" | "monthly" | "spending_alert" | "achievement">().notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  aiGenerated: boolean("ai_generated").default(true),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Investment simulator for children
export const investmentSimulator = pgTable("investment_simulator", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id").notNull(),
  symbol: varchar("symbol").notNull(), // ARAMCO, ALINMA, SABIC
  shares: integer("shares").default(0),
  totalInvested: decimal("total_invested", { precision: 10, scale: 2 }).default("0.00"),
  currentValue: decimal("current_value", { precision: 10, scale: 2 }).default("0.00"),
  lastUpdated: timestamp("last_updated").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const stockPrices = pgTable("stock_prices", {
  id: uuid("id").primaryKey().defaultRandom(),
  symbol: varchar("symbol").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  change: decimal("change", { precision: 10, scale: 2 }).default("0.00"),
  changePercent: decimal("change_percent", { precision: 5, scale: 2 }).default("0.00"),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

// Type definitions
export type User = typeof users.$inferSelect;
export type UpsertUser = typeof users.$inferInsert;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type SavingsGoal = typeof savingsGoals.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type Achievement = typeof achievements.$inferSelect;
export type UserAchievement = typeof userAchievements.$inferSelect;
export type EducationContent = typeof educationContent.$inferSelect;
export type UserProgress = typeof userProgress.$inferSelect;
export type AiInsight = typeof aiInsights.$inferSelect;
export type ParentalTask = typeof parentalTasks.$inferSelect;
export type TaskProgress = typeof taskProgress.$inferSelect;
export type ParentalReport = typeof parentalReports.$inferSelect;

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
});

export const insertSavingsGoalSchema = createInsertSchema(savingsGoals).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
  createdAt: true,
});

export const insertParentalTaskSchema = createInsertSchema(parentalTasks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAiInsightSchema = createInsertSchema(aiInsights).omit({
  id: true,
  createdAt: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
  lastAccessedAt: true,
});
```

---

## Server Entry Point (server/index.ts)
```typescript
import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // Setup Vite in development mode
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = parseInt(process.env.PORT || '5000', 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})();
```

---

## Main Route Handler (server/routes.ts)
```typescript
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { registerParentalRoutes } from "./routes/parental";
import { 
  insertTransactionSchema, 
  insertSavingsGoalSchema, 
  insertCategorySchema,
  insertUserProgressSchema,
  insertAiInsightSchema 
} from "@shared/schema";
import { analyzeSpendingPatterns, generateSavingsAdvice, generateEducationalContent, generateEmotionalControlAdvice } from "./openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Demo mode configuration
  const demoUser = {
    id: "demo-user",
    email: "demo@smartfi.app", 
    firstName: "Demo",
    lastName: "User",
    balance: "5000.00",
    childBalance: "200.00",
    points: 150,
    profileImageUrl: null
  };

  // Create demo user in storage
  try {
    await storage.upsertUser(demoUser);
  } catch (error) {
    console.log("Demo user already exists or storage not available");
  }

  await setupAuth(app);

  // Demo mode middleware
  const demoMiddleware = (req: any, res: any, next: any) => {
    req.user = { claims: { sub: "demo-user" } };
    next();
  };

  // Auth routes
  app.get('/api/auth/user', async (req: any, res) => {
    res.json(demoUser);
  });

  // Register parental control routes
  registerParentalRoutes(app);

  // Dashboard endpoint
  app.get('/api/dashboard', demoMiddleware, async (req: any, res) => {
    try {
      const user = demoUser;
      const userId = req.user.claims.sub;
      
      // Get recent transactions
      const recentTransactions = await storage.getTransactionsByUser(userId, "adult", 5);
      
      // Get spending by category for current month
      const currentMonth = new Date();
      currentMonth.setDate(1);
      const nextMonth = new Date(currentMonth);
      nextMonth.setMonth(currentMonth.getMonth() + 1);
      
      const categorySpending = await storage.getSpendingByCategory(
        userId, 
        currentMonth, 
        nextMonth, 
        "adult"
      );
      
      // Get savings goals
      const savingsGoals = await storage.getSavingsGoalsByUser(userId, "adult");
      
      // Get achievements
      const userAchievements = await storage.getUserAchievements(userId);
      
      res.json({
        user,
        recentTransactions,
        categorySpending,
        savingsGoals,
        userAchievements
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
  });

  // Children's dashboard endpoint
  app.get('/api/children/dashboard', demoMiddleware, async (req: any, res) => {
    try {
      const childBalance = parseFloat(demoUser.childBalance);
      const weeklyAllowance = 50;
      const totalSavings = 150;
      const weeklyGoal = 30;
      const currentWeekSavings = 20;
      
      res.json({
        balance: childBalance,
        weeklyAllowance,
        totalSavings,
        weeklyGoal,
        currentWeekSavings,
        tasksCompleted: 3,
        totalTasks: 5,
        achievements: 8,
        points: demoUser.points
      });
    } catch (error) {
      console.error("Error fetching children dashboard:", error);
      res.status(500).json({ message: "Failed to fetch children dashboard data" });
    }
  });

  // Transaction routes
  app.post('/api/transactions', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertTransactionSchema.parse({
        ...req.body,
        userId,
      });

      const transaction = await storage.createTransaction(validatedData);
      
      // Update user balance
      const user = await storage.getUser(userId);
      if (user) {
        const walletType = transaction.walletType || "adult";
        const currentBalance = walletType === "child" ? user.childBalance : user.balance;
        
        let newBalance: string;
        if (transaction.type === 'expense') {
          newBalance = (parseFloat(currentBalance || "0") - parseFloat(transaction.amount)).toString();
        } else if (transaction.type === 'income') {
          newBalance = (parseFloat(currentBalance || "0") + parseFloat(transaction.amount)).toString();
        } else {
          newBalance = currentBalance || "0";
        }
        
        if (transaction.type === 'expense' || transaction.type === 'income') {
          if (walletType === "child") {
            await storage.updateUserChildBalance(userId, newBalance);
          } else {
            await storage.updateUserBalance(userId, newBalance);
          }
        }
      }

      res.json(transaction);
    } catch (error) {
      console.error("Error creating transaction:", error);
      res.status(500).json({ message: "Failed to create transaction" });
    }
  });

  app.get('/api/transactions', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const limit = req.query.limit ? parseInt(req.query.limit) : 50;
      const walletType = req.query.walletType || "adult";
      
      const transactions = await storage.getTransactionsByUser(userId, walletType, limit);
      res.json(transactions);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  // Savings goals routes
  app.post('/api/savings-goals', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertSavingsGoalSchema.parse({
        ...req.body,
        userId,
      });

      const goal = await storage.createSavingsGoal(validatedData);
      res.json(goal);
    } catch (error) {
      console.error("Error creating savings goal:", error);
      res.status(500).json({ message: "Failed to create savings goal" });
    }
  });

  app.get('/api/savings-goals', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const walletType = req.query.walletType || "adult";
      const goals = await storage.getSavingsGoalsByUser(userId, walletType);
      res.json(goals);
    } catch (error) {
      console.error("Error fetching savings goals:", error);
      res.status(500).json({ message: "Failed to fetch savings goals" });
    }
  });

  // AI Chat endpoint
  app.post('/api/ai-chat', demoMiddleware, async (req: any, res) => {
    try {
      const { message, userMode = 'adult' } = req.body;
      
      if (!message) {
        return res.status(400).json({ message: "Message is required" });
      }

      let response;
      if (userMode === 'child') {
        response = await generateEmotionalControlAdvice(message, 'child');
      } else {
        response = await generateEmotionalControlAdvice(message, 'adult');
      }

      res.json({
        message: response,
        category: 'financial_education'
      });
    } catch (error) {
      console.error("AI Assistant Response Error:", error);
      
      // Fallback response for children
      const fallbackResponse = userMode === 'child' 
        ? "مرحباً صديقي! 🤖 أنا هنا لأساعدك في تعلم إدارة المال بطريقة ممتعة! ما الذي تريد معرفته؟ 🌟"
        : "أعتذر، واجهت مشكلة تقنية مؤقتة. كيف يمكنني مساعدتك اليوم؟";
      
      res.json({
        message: fallbackResponse,
        category: 'error'
      });
    }
  });

  // Investment simulator endpoints
  app.get('/api/stocks/prices', demoMiddleware, async (req: any, res) => {
    try {
      const stocks = await storage.getStockPrices();
      res.json(stocks);
    } catch (error) {
      console.error("Error fetching stock prices:", error);
      res.status(500).json({ message: "Failed to fetch stock prices" });
    }
  });

  app.post('/api/investments/buy', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { symbol, shares, totalCost } = req.body;
      
      const investment = await storage.buyStock(userId, symbol, shares, totalCost);
      res.json(investment);
    } catch (error) {
      console.error("Error buying stock:", error);
      res.status(500).json({ message: "Failed to buy stock" });
    }
  });

  app.get('/api/investments/:userId', demoMiddleware, async (req: any, res) => {
    try {
      const { userId } = req.params;
      const investments = await storage.getUserInvestments(userId);
      res.json(investments);
    } catch (error) {
      console.error("Error fetching investments:", error);
      res.status(500).json({ message: "Failed to fetch investments" });
    }
  });

  // Tasks endpoints
  app.get('/api/children/tasks', demoMiddleware, async (req: any, res) => {
    try {
      const tasks = [
        {
          id: 1,
          title: "تنظيف الغرفة",
          description: "نظف غرفتك واجعلها مرتبة",
          rewardAmount: 25,
          requiredCount: 1,
          currentCount: 0,
          isCompleted: false,
          emoji: "🧹",
          dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 2,
          title: "مساعدة الوالدين",
          description: "ساعد والديك في الأعمال المنزلية",
          rewardAmount: 30,
          requiredCount: 3,
          currentCount: 1,
          isCompleted: false,
          emoji: "🤝",
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 3,
          title: "قراءة كتاب",
          description: "اقرأ كتاباً جديداً أو قصة",
          rewardAmount: 40,
          requiredCount: 1,
          currentCount: 1,
          isCompleted: true,
          emoji: "📚",
          completedAt: new Date().toISOString()
        }
      ];
      
      res.json(tasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      res.status(500).json({ message: "Failed to fetch tasks" });
    }
  });

  app.post('/api/children/tasks/:taskId/complete', demoMiddleware, async (req: any, res) => {
    try {
      const { taskId } = req.params;
      
      // Simulate task completion
      const task = {
        id: taskId,
        currentCount: 1,
        isCompleted: true,
        completedAt: new Date().toISOString()
      };
      
      res.json(task);
    } catch (error) {
      console.error("Error completing task:", error);
      res.status(500).json({ message: "Failed to complete task" });
    }
  });

  const server = createServer(app);
  return server;
}
```

---

## Frontend Main App (client/src/App.tsx)
```typescript
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";

// Import all pages
import Landing from "@/pages/Landing";
import WelcomeScreen from "@/pages/WelcomeScreen";
import WalletType from "@/pages/WalletType";
import Login from "@/pages/Login";
import Registration from "@/pages/Registration";
import Home from "@/pages/Home";
import Wallet from "@/pages/Wallet";
import Goals from "@/pages/Goals";
import Reports from "@/pages/Reports";
import Education from "@/pages/Education";
import Profile from "@/pages/Profile";
import SavingsCalculator from "@/pages/SavingsCalculator";
import ChildLinking from "@/pages/ChildLinking";
import ParentalDashboard from "@/pages/ParentalDashboard";
import ParentalOversight from "@/pages/ParentalOversight";
import ParentalReports from "@/pages/ParentalReports";
import ParentalTasks from "@/pages/ParentalTasks";
import ChildReports from "@/pages/ChildReports";

// Children's mode pages
import ChildrenMode from "@/pages/ChildrenMode";
import ChildrenProfile from "@/pages/ChildrenProfile";
import ChildrenGoals from "@/pages/ChildrenGoals";
import ChildrenTasks from "@/pages/ChildrenTasks";
import ChildrenLearn from "@/pages/ChildrenLearn";
import ChildrenGames from "@/pages/ChildrenGames";
import ChildrenStories from "@/pages/ChildrenStories";
import ChildrenPiggyBank from "@/pages/ChildrenPiggyBank";
import ChildrenSavingsCalculator from "@/pages/ChildrenSavingsCalculator";
import ChildrenSecurityGame from "@/pages/ChildrenSecurityGame";
import DigitalAwareness from "@/pages/DigitalAwareness";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: (failureCount, error: any) => {
        if (error?.status === 404) return false;
        return failureCount < 3;
      },
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <Switch>
            <Route path="/" component={Landing} />
            <Route path="/welcome" component={WelcomeScreen} />
            <Route path="/wallet-type" component={WalletType} />
            <Route path="/login" component={Login} />
            <Route path="/register" component={Registration} />
            <Route path="/home" component={Home} />
            <Route path="/wallet" component={Wallet} />
            <Route path="/goals" component={Goals} />
            <Route path="/reports" component={Reports} />
            <Route path="/education" component={Education} />
            <Route path="/profile" component={Profile} />
            <Route path="/savings-calculator" component={SavingsCalculator} />
            <Route path="/child-linking" component={ChildLinking} />
            <Route path="/parental-dashboard" component={ParentalDashboard} />
            <Route path="/parental-oversight" component={ParentalOversight} />
            <Route path="/parental-reports" component={ParentalReports} />
            <Route path="/parental-tasks" component={ParentalTasks} />
            <Route path="/child-reports" component={ChildReports} />
            
            {/* Children's mode routes */}
            <Route path="/children" component={ChildrenMode} />
            <Route path="/children/profile" component={ChildrenProfile} />
            <Route path="/children/goals" component={ChildrenGoals} />
            <Route path="/children/tasks" component={ChildrenTasks} />
            <Route path="/children/learn" component={ChildrenLearn} />
            <Route path="/children/games" component={ChildrenGames} />
            <Route path="/children/stories" component={ChildrenStories} />
            <Route path="/children/piggy-bank" component={ChildrenPiggyBank} />
            <Route path="/children/savings-calculator" component={ChildrenSavingsCalculator} />
            <Route path="/children/security-game" component={ChildrenSecurityGame} />
            <Route path="/children/digital-awareness" component={DigitalAwareness} />
            
            <Route component={NotFound} />
          </Switch>
          <Toaster />
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
```

---

## Theme Provider (client/src/components/ThemeProvider.tsx)
```typescript
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("smartfi-theme") as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("smartfi-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
```

---

## Language Provider Context (client/src/components/LanguageProvider.tsx)
```typescript
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "ar" | "en";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

// Translation dictionaries
const translations = {
  ar: {
    // Navigation
    "home": "الرئيسية",
    "wallet": "المحفظة",
    "goals": "الأهداف",
    "education": "التعليم",
    "reports": "التقارير",
    "profile": "الملف الشخصي",
    
    // Common terms
    "balance": "الرصيد",
    "save": "حفظ",
    "cancel": "إلغاء",
    "add": "إضافة",
    "edit": "تعديل",
    "delete": "حذف",
    "view": "عرض",
    "amount": "المبلغ",
    "description": "الوصف",
    "date": "التاريخ",
    "category": "الفئة",
    "income": "دخل",
    "expense": "مصروف",
    "loading": "جاري التحميل...",
    "error": "خطأ",
    "success": "نجح",
    
    // Financial terms
    "total_balance": "إجمالي الرصيد",
    "monthly_spending": "الإنفاق الشهري",
    "savings_goal": "هدف الادخار",
    "recent_transactions": "المعاملات الأخيرة",
    "financial_education": "التعليم المالي",
    "investment": "الاستثمار",
    "budget": "الميزانية",
    
    // Children's mode
    "children_mode": "وضع الأطفال",
    "my_piggy_bank": "حصالتي",
    "learn_and_play": "تعلم والعب",
    "my_tasks": "مهامي",
    "achievements": "إنجازاتي",
    "digital_awareness": "الوعي الرقمي"
  },
  en: {
    // Navigation
    "home": "Home",
    "wallet": "Wallet",
    "goals": "Goals",
    "education": "Education",
    "reports": "Reports",
    "profile": "Profile",
    
    // Common terms
    "balance": "Balance",
    "save": "Save",
    "cancel": "Cancel",
    "add": "Add",
    "edit": "Edit",
    "delete": "Delete",
    "view": "View",
    "amount": "Amount",
    "description": "Description",
    "date": "Date",
    "category": "Category",
    "income": "Income",
    "expense": "Expense",
    "loading": "Loading...",
    "error": "Error",
    "success": "Success",
    
    // Financial terms
    "total_balance": "Total Balance",
    "monthly_spending": "Monthly Spending",
    "savings_goal": "Savings Goal",
    "recent_transactions": "Recent Transactions",
    "financial_education": "Financial Education",
    "investment": "Investment",
    "budget": "Budget",
    
    // Children's mode
    "children_mode": "Children's Mode",
    "my_piggy_bank": "My Piggy Bank",
    "learn_and_play": "Learn & Play",
    "my_tasks": "My Tasks",
    "achievements": "Achievements",
    "digital_awareness": "Digital Awareness"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ar");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("smartfi-language") as Language;
    if (savedLanguage && (savedLanguage === "ar" || savedLanguage === "en")) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("lang", language);
    document.documentElement.setAttribute("dir", language === "ar" ? "rtl" : "ltr");
    localStorage.setItem("smartfi-language", language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === "ar" ? "en" : "ar");
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
```

---

## Riyal Symbol Component (client/src/components/RiyalSymbol.tsx)
```typescript
interface RiyalSymbolProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function RiyalSymbol({ size = 'md', className = '' }: RiyalSymbolProps) {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4', 
    lg: 'w-6 h-6',
    xl: 'w-8 h-8'
  };

  return (
    <svg 
      className={`${sizeClasses[size]} ${className}`}
      viewBox="0 0 24 24" 
      fill="currentColor"
    >
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
      <text x="12" y="16" textAnchor="middle" fontSize="8" fontWeight="bold">ر.س</text>
    </svg>
  );
}

export default RiyalSymbol;
```

---

## Main Styles (client/src/index.css)
```css
@import "tailwindcss";

:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;
  
  --popover: 0 0% 100%;
  --popover-foreground: 222.2 84% 4.9%;
  
  --primary: 142 86% 28%;
  --primary-foreground: 355.7 100% 97.3%;
  
  --secondary: 210 40% 96%;
  --secondary-foreground: 222.2 84% 4.9%;
  
  --muted: 210 40% 96%;
  --muted-foreground: 215.4 16.3% 46.9%;
  
  --accent: 210 40% 96%;
  --accent-foreground: 222.2 84% 4.9%;
  
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;
  
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 142 86% 28%;
  
  --radius: 0.5rem;
  
  /* SmartFi custom colors */
  --smartfi-primary: 142 86% 28%;
  --smartfi-secondary: 45 93% 47%;
  --smartfi-accent: 200 95% 45%;
  --smartfi-success: 120 60% 50%;
  --smartfi-warning: 38 92% 50%;
  --smartfi-error: 0 84% 60%;
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  
  --card: 222.2 84% 4.9%;
  --card-foreground: 210 40% 98%;
  
  --popover: 222.2 84% 4.9%;
  --popover-foreground: 210 40% 98%;
  
  --primary: 142 86% 28%;
  --primary-foreground: 222.2 84% 4.9%;
  
  --secondary: 217.2 32.6% 17.5%;
  --secondary-foreground: 210 40% 98%;
  
  --muted: 217.2 32.6% 17.5%;
  --muted-foreground: 215 20.2% 65.1%;
  
  --accent: 217.2 32.6% 17.5%;
  --accent-foreground: 210 40% 98%;
  
  --destructive: 0 62.8% 30.6%;
  --destructive-foreground: 210 40% 98%;
  
  --border: 217.2 32.6% 17.5%;
  --input: 217.2 32.6% 17.5%;
  --ring: 142 86% 28%;
}

* {
  border-color: hsl(var(--border));
}

body {
  background-color: hsl(var(--background));
  color: hsl(var(--foreground));
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
}

/* Arabic font support */
body[dir="rtl"] {
  font-family: 'Cairo', 'Tajawal', 'IBM Plex Sans Arabic', sans-serif;
}

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideInFromRight {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

@keyframes slideInFromLeft {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}

.animate-slide-in-right {
  animation: slideInFromRight 0.3s ease-out;
}

.animate-slide-in-left {
  animation: slideInFromLeft 0.3s ease-out;
}

/* Gradient backgrounds */
.gradient-primary {
  background: linear-gradient(135deg, hsl(var(--smartfi-primary)) 0%, hsl(var(--smartfi-secondary)) 100%);
}

.gradient-accent {
  background: linear-gradient(135deg, hsl(var(--smartfi-accent)) 0%, hsl(var(--smartfi-primary)) 100%);
}

.gradient-success {
  background: linear-gradient(135deg, hsl(var(--smartfi-success)) 0%, hsl(var(--smartfi-primary)) 100%);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: hsl(var(--muted));
}

::-webkit-scrollbar-thumb {
  background: hsl(var(--muted-foreground));
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--primary));
}

/* Glass morphism effect */
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.dark .glass {
  background: rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Card hover effects */
.card-hover {
  transition: all 0.3s ease;
}

.card-hover:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.dark .card-hover:hover {
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

/* Button hover effects */
.btn-hover {
  transition: all 0.2s ease;
}

.btn-hover:hover {
  transform: translateY(-1px);
}

/* Text gradients */
.text-gradient {
  background: linear-gradient(135deg, hsl(var(--smartfi-primary)) 0%, hsl(var(--smartfi-accent)) 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Loading spinner */
.loading-spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Responsive design */
@media (max-width: 768px) {
  .mobile-padding {
    padding: 1rem;
  }
  
  .mobile-text {
    font-size: 0.875rem;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  :root {
    --border: 0 0% 20%;
    --primary: 142 86% 20%;
  }
  
  .dark {
    --border: 0 0% 80%;
    --primary: 142 86% 80%;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Configuration Files

### Tailwind Config (tailwind.config.ts)
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./client/src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))"
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))"
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        smartfi: {
          primary: "hsl(var(--smartfi-primary))",
          secondary: "hsl(var(--smartfi-secondary))",
          accent: "hsl(var(--smartfi-accent))",
          success: "hsl(var(--smartfi-success))",
          warning: "hsl(var(--smartfi-warning))",
          error: "hsl(var(--smartfi-error))"
        }
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)"
      },
      fontFamily: {
        sans: ['Inter', 'Cairo', 'Tajawal', 'IBM Plex Sans Arabic', 'sans-serif'],
        arabic: ['Cairo', 'Tajawal', 'IBM Plex Sans Arabic', 'sans-serif']
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-in-right": "slideInFromRight 0.3s ease-out",
        "slide-in-left": "slideInFromLeft 0.3s ease-out",
        "bounce-subtle": "bounceSubtle 2s ease-in-out infinite"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        slideInFromRight: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" }
        },
        slideInFromLeft: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" }
        },
        bounceSubtle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" }
        }
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
```

### TypeScript Config (tsconfig.json)
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true,
    "paths": {
      "@/*": ["./client/src/*"],
      "@shared/*": ["./shared/*"],
      "@assets/*": ["./attached_assets/*"]
    }
  },
  "include": [
    "client/src/**/*",
    "server/**/*",
    "shared/**/*"
  ],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### Vite Config (vite.config.ts)
```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cartographer } from "@replit/vite-plugin-cartographer";
import runtimeErrorModal from "@replit/vite-plugin-runtime-error-modal";
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    cartographer(),
    runtimeErrorModal(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client/src"),
      "@shared": path.resolve(__dirname, "./shared"),
      "@assets": path.resolve(__dirname, "./attached_assets"),
    },
  },
  root: "client",
  build: {
    outDir: "../dist/public",
    emptyOutDir: true,
  },
});
```

---

## Key Features Summary

### 🏦 Core Financial Features
- **Multi-wallet System**: Separate adult and children wallets with parental oversight
- **Transaction Management**: Income, expense, and transfer tracking with categories
- **Savings Goals**: Target-based saving with progress tracking
- **Investment Simulator**: Educational stock market simulation for children
- **Budget Analysis**: AI-powered spending pattern analysis

### 👨‍👩‍👧‍👦 Family-Centric Design
- **Parental Controls**: Spending limits and transaction approval systems
- **Child Tasks System**: Reward-based task completion with financial incentives
- **Progress Reports**: Automated weekly/monthly financial progress reports
- **Achievement System**: Gamified financial learning milestones

### 🎓 Educational Components
- **Interactive Learning**: Age-appropriate financial education modules
- **Security Awareness**: Digital safety games and lessons
- **Savings Calculator**: Tools for financial planning and goal setting
- **AI Assistant**: Contextual financial guidance and advice

### 🌐 Technical Architecture
- **Frontend**: React 18 with TypeScript, Tailwind CSS, and modern UI components
- **Backend**: Node.js with Express, PostgreSQL database, and Drizzle ORM
- **Authentication**: Replit Auth integration with demo mode support
- **Internationalization**: Arabic/English language support with RTL layout
- **Responsive Design**: Mobile-first approach with progressive enhancement

### 🔒 Security & Privacy
- **Data Protection**: Secure transaction handling and user data encryption
- **Parental Oversight**: Comprehensive monitoring and control features
- **Digital Awareness**: Educational content about online safety and financial security

This codebase represents a comprehensive Arabic financial education platform designed to promote financial literacy among youth while providing parents with oversight and control tools.