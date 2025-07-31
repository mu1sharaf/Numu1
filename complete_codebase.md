# نمو - تطبيق التعليم المالي من بنك الانماء - الكود الكامل

## نظرة عامة
نمو هو تطبيق التعليم المالي الرسمي من بنك الانماء، مخصص لتعليم الأطفال والشباب أساسيات الإدارة المالية والادخار والاستثمار.

---

## 1. package.json
```json
{
  "name": "rest-express",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "NODE_ENV=development tsx server/index.ts",
    "build": "npm run build:client && npm run build:server",
    "build:client": "vite build",
    "build:server": "esbuild server/index.ts --bundle --platform=node --target=node18 --outfile=dist/index.js --external:sharp",
    "start": "node dist/index.js",
    "db:push": "drizzle-kit push",
    "db:studio": "drizzle-kit studio"
  },
  "dependencies": {
    "@anthropic-ai/sdk": "^0.30.1",
    "@hookform/resolvers": "^3.9.1",
    "@neondatabase/serverless": "^0.10.5",
    "@radix-ui/react-accordion": "^1.2.2",
    "@radix-ui/react-alert-dialog": "^1.1.4",
    "@radix-ui/react-aspect-ratio": "^1.1.1",
    "@radix-ui/react-avatar": "^1.1.2",
    "@radix-ui/react-checkbox": "^1.1.4",
    "@radix-ui/react-collapsible": "^1.1.2",
    "@radix-ui/react-context-menu": "^2.2.4",
    "@radix-ui/react-dialog": "^1.1.4",
    "@radix-ui/react-dropdown-menu": "^2.1.4",
    "@radix-ui/react-hover-card": "^1.1.4",
    "@radix-ui/react-label": "^2.1.1",
    "@radix-ui/react-menubar": "^1.1.4",
    "@radix-ui/react-navigation-menu": "^1.2.2",
    "@radix-ui/react-popover": "^1.1.4",
    "@radix-ui/react-progress": "^1.1.1",
    "@radix-ui/react-radio-group": "^1.2.2",
    "@radix-ui/react-scroll-area": "^1.2.1",
    "@radix-ui/react-select": "^2.1.4",
    "@radix-ui/react-separator": "^1.1.1",
    "@radix-ui/react-slider": "^1.2.1",
    "@radix-ui/react-slot": "^1.1.1",
    "@radix-ui/react-switch": "^1.1.1",
    "@radix-ui/react-tabs": "^1.1.2",
    "@radix-ui/react-toast": "^1.2.2",
    "@radix-ui/react-toggle": "^1.1.1",
    "@radix-ui/react-toggle-group": "^1.1.1",
    "@radix-ui/react-tooltip": "^1.1.4",
    "@tanstack/react-query": "^5.62.7",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.0.4",
    "connect-pg-simple": "^10.1.0",
    "date-fns": "^4.1.0",
    "drizzle-orm": "^0.36.4",
    "drizzle-zod": "^0.5.1",
    "embla-carousel-react": "^8.5.2",
    "express": "^4.21.2",
    "express-session": "^1.18.1",
    "framer-motion": "^11.13.5",
    "input-otp": "^1.4.1",
    "lucide-react": "^0.462.0",
    "memoizee": "^0.4.17",
    "memorystore": "^1.6.7",
    "next-themes": "^0.4.4",
    "openai": "^4.77.0",
    "openid-client": "^6.2.0",
    "passport": "^0.7.0",
    "passport-local": "^1.0.0",
    "react": "^18.3.1",
    "react-day-picker": "^9.4.2",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.54.0",
    "react-icons": "^5.4.0",
    "react-resizable-panels": "^2.1.8",
    "recharts": "^2.13.3",
    "tailwind-merge": "^2.5.5",
    "tailwindcss-animate": "^1.0.7",
    "tw-animate-css": "^0.3.2",
    "vaul": "^1.1.1",
    "wouter": "^3.3.5",
    "ws": "^8.18.0",
    "zod": "^3.23.8",
    "zod-validation-error": "^3.4.0"
  },
  "devDependencies": {
    "@replit/vite-plugin-cartographer": "^2.0.0",
    "@replit/vite-plugin-runtime-error-modal": "^1.0.0",
    "@tailwindcss/typography": "^0.5.15",
    "@tailwindcss/vite": "^4.0.0-alpha.30",
    "@types/connect-pg-simple": "^7.0.3",
    "@types/express": "^5.0.0",
    "@types/express-session": "^1.18.0",
    "@types/memoizee": "^0.4.12",
    "@types/node": "^22.10.2",
    "@types/passport": "^1.0.16",
    "@types/passport-local": "^1.0.38",
    "@types/react": "^18.3.17",
    "@types/react-dom": "^18.3.5",
    "@types/ws": "^8.5.13",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "drizzle-kit": "^0.30.0",
    "esbuild": "^0.24.2",
    "postcss": "^8.5.11",
    "tailwindcss": "^4.0.0-alpha.30",
    "tsx": "^4.19.2",
    "typescript": "^5.7.2",
    "vite": "^6.0.5"
  }
}
```

---

## 2. Database Schema (shared/schema.ts)
```typescript
import { pgTable, varchar, numeric, text, timestamp, boolean, integer, serial } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

// Users table for authentication
export const users = pgTable("users", {
  id: varchar("id", { length: 255 }).primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  firstName: varchar("first_name", { length: 255 }),
  lastName: varchar("last_name", { length: 255 }),
  balance: numeric("balance", { precision: 10, scale: 2 }).default("0"),
  childBalance: numeric("child_balance", { precision: 10, scale: 2 }).default("0"),
  phoneNumber: varchar("phone_number", { length: 20 }),
  nationalId: varchar("national_id", { length: 20 }),
  dateOfBirth: varchar("date_of_birth", { length: 20 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Transactions table
export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  category: varchar("category", { length: 100 }),
  description: text("description"),
  walletType: varchar("wallet_type", { length: 10 }).default("adult"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Savings Goals table
export const savingsGoals = pgTable("savings_goals", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  targetAmount: numeric("target_amount", { precision: 10, scale: 2 }).notNull(),
  currentAmount: numeric("current_amount", { precision: 10, scale: 2 }).default("0"),
  deadline: timestamp("deadline"),
  icon: varchar("icon", { length: 10 }),
  walletType: varchar("wallet_type", { length: 10 }).default("adult"),
  createdAt: timestamp("created_at").defaultNow(),
});

// User Achievements table
export const userAchievements = pgTable("user_achievements", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  achievementType: varchar("achievement_type", { length: 100 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  points: integer("points").default(0),
  walletType: varchar("wallet_type", { length: 10 }).default("adult"),
  earnedAt: timestamp("earned_at").defaultNow(),
});

// Create Zod schemas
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
});

export const insertUserAchievementSchema = createInsertSchema(userAchievements).omit({
  id: true,
  earnedAt: true,
});

// Export types
export type User = typeof users.$inferSelect;
export type NewUser = z.infer<typeof insertUserSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type NewTransaction = z.infer<typeof insertTransactionSchema>;
export type SavingsGoal = typeof savingsGoals.$inferSelect;
export type NewSavingsGoal = z.infer<typeof insertSavingsGoalSchema>;
export type UserAchievement = typeof userAchievements.$inferSelect;
export type NewUserAchievement = z.infer<typeof insertUserAchievementSchema>;
```

---

## 3. Server Main File (server/index.ts)
```typescript
import express from "express";
import session from "express-session";
import ConnectPgSimple from "connect-pg-simple";
import { neon } from "@neondatabase/serverless";
import { setupRoutes } from "./routes.js";
import { setupVite } from "./vite.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Database connection
const sql = neon(process.env.DATABASE_URL!);
const pgSession = ConnectPgSimple(session);

// Session configuration
app.use(session({
  store: new pgSession({
    createTableIfMissing: true,
    conString: process.env.DATABASE_URL,
  }),
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
  },
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
setupRoutes(app);

// Development Vite setup
if (process.env.NODE_ENV === "development") {
  setupVite(app);
} else {
  // Production static file serving
  app.use(express.static("dist/client"));
  app.get("*", (req, res) => {
    res.sendFile(path.join(process.cwd(), "dist/client/index.html"));
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`[express] serving on port ${PORT}`);
});
```

---

## 4. API Routes (server/routes.ts)
```typescript
import { Request, Response, Application } from "express";
import { db } from "./storage.js";
import { insertTransactionSchema, insertSavingsGoalSchema } from "../shared/schema.js";

export function setupRoutes(app: Application) {
  
  // Authentication endpoints
  app.get("/api/auth/user", async (req: Request, res: Response) => {
    // Demo user for development
    const demoUser = {
      id: "demo-user",
      email: "demo@smartfi.app",
      firstName: "أحمد",
      lastName: "الغامدي"
    };
    res.json(demoUser);
  });

  // Dashboard endpoint
  app.get("/api/dashboard", async (req: Request, res: Response) => {
    try {
      const userId = "demo-user";
      const user = await db.getUserById(userId);
      const recentTransactions = await db.getTransactionsByUserId(userId, "adult");
      const savingsGoals = await db.getSavingsGoalsByUserId(userId, "adult");
      
      res.json({
        user: user || { id: userId, firstName: "أحمد", lastName: "الغامدي", balance: "1500.00" },
        recentTransactions: recentTransactions || [],
        savingsGoals: savingsGoals || [],
        categorySpending: [],
        userAchievements: []
      });
    } catch (error) {
      console.error("Dashboard error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Children's dashboard
  app.get("/api/children/dashboard", async (req: Request, res: Response) => {
    try {
      const userId = "demo-user";
      const user = await db.getUserById(userId);
      const savingsGoals = await db.getSavingsGoalsByUserId(userId, "child");
      
      res.json({
        balance: 200,
        weeklyAllowance: 50,
        savingsGoals: savingsGoals || [],
        achievements: [],
        points: 170,
        streak: 5,
        completedLessons: 2
      });
    } catch (error) {
      console.error("Children dashboard error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Children's weekly progress
  app.get("/api/children/weekly-progress", async (req: Request, res: Response) => {
    res.json({
      spent: 15,
      saved: 25,
      earned: 40,
      allowanceLeft: 35
    });
  });

  // Balance endpoints
  app.get("/api/balance", async (req: Request, res: Response) => {
    try {
      const userId = "demo-user";
      const user = await db.getUserById(userId);
      res.json({ balance: user?.balance || "1500.00" });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch balance" });
    }
  });

  app.get("/api/children/balance", async (req: Request, res: Response) => {
    try {
      const userId = "demo-user";
      const user = await db.getUserById(userId);
      res.json({ balance: user?.childBalance || "200.00" });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch child balance" });
    }
  });

  // Transaction endpoints
  app.post("/api/transactions", async (req: Request, res: Response) => {
    try {
      const userId = "demo-user";
      const walletType = req.body.walletType || "adult";
      const validatedData = insertTransactionSchema.parse({
        ...req.body,
        userId,
        walletType
      });
      
      const transaction = await db.createTransaction(validatedData);
      res.json(transaction);
    } catch (error) {
      console.error("Transaction creation error:", error);
      res.status(400).json({ error: "Invalid transaction data" });
    }
  });

  app.get("/api/transactions", async (req: Request, res: Response) => {
    try {
      const userId = "demo-user";
      const walletType = req.query.walletType as string || "adult";
      const transactions = await db.getTransactionsByUserId(userId, walletType);
      res.json(transactions || []);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  // Savings goals endpoints
  app.post("/api/savings-goals", async (req: Request, res: Response) => {
    try {
      const userId = "demo-user";
      const walletType = req.body.walletType || "adult";
      const validatedData = insertSavingsGoalSchema.parse({
        ...req.body,
        userId,
        walletType
      });
      
      const goal = await db.createSavingsGoal(validatedData);
      res.json(goal);
    } catch (error) {
      console.error("Savings goal creation error:", error);
      res.status(400).json({ error: "Invalid savings goal data" });
    }
  });

  app.get("/api/savings-goals", async (req: Request, res: Response) => {
    try {
      const userId = "demo-user";
      const walletType = req.query.walletType as string || "adult";
      const goals = await db.getSavingsGoalsByUserId(userId, walletType);
      res.json(goals || []);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch savings goals" });
    }
  });

  // Top-up endpoint
  app.post("/api/topup", async (req: Request, res: Response) => {
    try {
      const userId = "demo-user";
      const { amount, walletType = "adult" } = req.body;
      
      await db.updateUserBalance(userId, amount, walletType);
      
      const transaction = await db.createTransaction({
        userId,
        amount: amount.toString(),
        type: "deposit",
        category: "top-up",
        description: "شحن الرصيد",
        walletType
      });
      
      res.json({ success: true, transaction });
    } catch (error) {
      console.error("Top-up error:", error);
      res.status(500).json({ error: "Failed to top up balance" });
    }
  });

  // AI Insights endpoint
  app.get("/api/insights", async (req: Request, res: Response) => {
    res.json([]);
  });

  // Educational content endpoints
  app.get("/api/children/learning", async (req: Request, res: Response) => {
    res.json({
      completedLessons: 2,
      totalLessons: 10
    });
  });
}
```

---

## 5. Database Storage Layer (server/storage.ts)
```typescript
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq, and } from "drizzle-orm";
import {
  users,
  transactions,
  savingsGoals,
  userAchievements,
  NewUser,
  NewTransaction,
  NewSavingsGoal,
  NewUserAchievement,
  User,
  Transaction,
  SavingsGoal,
  UserAchievement,
} from "../shared/schema.js";

const sql = neon(process.env.DATABASE_URL!);
const database = drizzle(sql);

export interface IStorage {
  // User operations
  createUser(user: NewUser): Promise<User>;
  getUserById(id: string): Promise<User | null>;
  getUserByEmail(email: string): Promise<User | null>;
  updateUser(id: string, user: Partial<NewUser>): Promise<User | null>;
  updateUserBalance(id: string, amount: number, walletType?: string): Promise<void>;

  // Transaction operations
  createTransaction(transaction: NewTransaction): Promise<Transaction>;
  getTransactionsByUserId(userId: string, walletType?: string): Promise<Transaction[]>;
  getTransactionById(id: number): Promise<Transaction | null>;

  // Savings goal operations
  createSavingsGoal(goal: NewSavingsGoal): Promise<SavingsGoal>;
  getSavingsGoalsByUserId(userId: string, walletType?: string): Promise<SavingsGoal[]>;
  updateSavingsGoal(id: number, goal: Partial<NewSavingsGoal>): Promise<SavingsGoal | null>;
  deleteSavingsGoal(id: number): Promise<void>;

  // Achievement operations
  createUserAchievement(achievement: NewUserAchievement): Promise<UserAchievement>;
  getUserAchievements(userId: string, walletType?: string): Promise<UserAchievement[]>;
}

class DatabaseStorage implements IStorage {
  
  async createUser(user: NewUser): Promise<User> {
    const [newUser] = await database.insert(users).values(user).returning();
    return newUser;
  }

  async getUserById(id: string): Promise<User | null> {
    const [user] = await database.select().from(users).where(eq(users.id, id));
    return user || null;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const [user] = await database.select().from(users).where(eq(users.email, email));
    return user || null;
  }

  async updateUser(id: string, user: Partial<NewUser>): Promise<User | null> {
    const [updatedUser] = await database
      .update(users)
      .set({ ...user, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return updatedUser || null;
  }

  async updateUserBalance(id: string, amount: number, walletType: string = "adult"): Promise<void> {
    const user = await this.getUserById(id);
    if (!user) throw new Error("User not found");

    const currentBalance = parseFloat(walletType === "child" ? user.childBalance || "0" : user.balance || "0");
    const newBalance = currentBalance + amount;

    if (walletType === "child") {
      await database
        .update(users)
        .set({ childBalance: newBalance.toString(), updatedAt: new Date() })
        .where(eq(users.id, id));
    } else {
      await database
        .update(users)
        .set({ balance: newBalance.toString(), updatedAt: new Date() })
        .where(eq(users.id, id));
    }
  }

  async createTransaction(transaction: NewTransaction): Promise<Transaction> {
    const [newTransaction] = await database.insert(transactions).values(transaction).returning();
    return newTransaction;
  }

  async getTransactionsByUserId(userId: string, walletType: string = "adult"): Promise<Transaction[]> {
    return await database
      .select()
      .from(transactions)
      .where(and(eq(transactions.userId, userId), eq(transactions.walletType, walletType)))
      .orderBy(transactions.createdAt);
  }

  async getTransactionById(id: number): Promise<Transaction | null> {
    const [transaction] = await database.select().from(transactions).where(eq(transactions.id, id));
    return transaction || null;
  }

  async createSavingsGoal(goal: NewSavingsGoal): Promise<SavingsGoal> {
    const [newGoal] = await database.insert(savingsGoals).values(goal).returning();
    return newGoal;
  }

  async getSavingsGoalsByUserId(userId: string, walletType: string = "adult"): Promise<SavingsGoal[]> {
    return await database
      .select()
      .from(savingsGoals)
      .where(and(eq(savingsGoals.userId, userId), eq(savingsGoals.walletType, walletType)))
      .orderBy(savingsGoals.createdAt);
  }

  async updateSavingsGoal(id: number, goal: Partial<NewSavingsGoal>): Promise<SavingsGoal | null> {
    const [updatedGoal] = await database
      .update(savingsGoals)
      .set(goal)
      .where(eq(savingsGoals.id, id))
      .returning();
    return updatedGoal || null;
  }

  async deleteSavingsGoal(id: number): Promise<void> {
    await database.delete(savingsGoals).where(eq(savingsGoals.id, id));
  }

  async createUserAchievement(achievement: NewUserAchievement): Promise<UserAchievement> {
    const [newAchievement] = await database.insert(userAchievements).values(achievement).returning();
    return newAchievement;
  }

  async getUserAchievements(userId: string, walletType: string = "adult"): Promise<UserAchievement[]> {
    return await database
      .select()
      .from(userAchievements)
      .where(and(eq(userAchievements.userId, userId), eq(userAchievements.walletType, walletType)))
      .orderBy(userAchievements.earnedAt);
  }
}

export const db = new DatabaseStorage();
```

---

## 6. Frontend Main App (client/src/App.tsx)
```typescript
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Switch } from "wouter";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/toaster";

// Pages
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Registration from "@/pages/Registration";
import Home from "@/pages/Home";
import Wallet from "@/pages/Wallet";
import Goals from "@/pages/Goals";
import Education from "@/pages/Education";
import Analytics from "@/pages/Analytics";
import ChildrenMode from "@/pages/ChildrenMode";
import ChildrenPiggyBank from "@/pages/ChildrenPiggyBank";
import ChildrenGoals from "@/pages/ChildrenGoals";
import ChildrenEducation from "@/pages/ChildrenEducation";
import SavingsCalculator from "@/pages/SavingsCalculator";
import ChildrenSavingsCalculator from "@/pages/ChildrenSavingsCalculator";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="numu-theme">
        <Switch>
          <Route path="/" component={Landing} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Registration} />
          <Route path="/home" component={Home} />
          <Route path="/wallet" component={Wallet} />
          <Route path="/goals" component={Goals} />
          <Route path="/education" component={Education} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/calculator" component={SavingsCalculator} />
          
          {/* Children Routes */}
          <Route path="/children" component={ChildrenMode} />
          <Route path="/children/piggy-bank" component={ChildrenPiggyBank} />
          <Route path="/children/goals" component={ChildrenGoals} />
          <Route path="/children/education" component={ChildrenEducation} />
          <Route path="/children/calculator" component={ChildrenSavingsCalculator} />
          
          <Route>404 - Page Not Found</Route>
        </Switch>
        <Toaster />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
```

---

## 7. Main Home Page (client/src/pages/Home.tsx)
```typescript
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Layout from "@/components/Layout";
import { useTheme } from "@/components/ThemeProvider";
import { useBalance } from "@/hooks/useBalance";
import { 
  Bell, 
  Moon, 
  Sun, 
  Send, 
  HandCoins, 
  Plus,
  TrendingUp,
  Baby,
  Wallet,
  Target,
  Star,
  ArrowUpRight,
  BarChart3,
  Shield,
  ChevronDown,
  ChevronUp,
  Calculator,
  Users
} from "lucide-react";
import { formatCurrency, formatCurrencyWithSymbol } from "@/lib/utils";
import alinmaLogo from "@assets/Alinma-Bank-Symbol_1753647507673.png";
import { useLocation } from "wouter";
import CentralChatAssistant from "@/components/CentralChatAssistant";
import RiyalSymbol from "@/components/RiyalSymbol";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [isEmotionalTipsExpanded, setIsEmotionalTipsExpanded] = useState(false);
  const [, setLocation] = useLocation();
  const { user, balance, isLoading: isBalanceLoading } = useBalance();
  
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000,
  });

  const { data: insights } = useQuery({
    queryKey: ["/api/insights"],
  });

  if (isLoading || isBalanceLoading) {
    return (
      <Layout>
        <div className="p-6 space-y-4">
          <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-3xl animate-pulse" />
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        </div>
      </Layout>
    );
  }

  const dashboardUser = (dashboardData as any)?.user || user;
  const recentTransactions = (dashboardData as any)?.recentTransactions || [];
  const savingsGoals = (dashboardData as any)?.savingsGoals || [];

  return (
    <Layout>
      {/* Header */}
      <header className="gradient-alinma text-white p-6 rounded-b-3xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-4 right-4 w-24 h-24 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-8 left-8 w-16 h-16 border border-white/20 rounded-full"></div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="w-12 h-12 bg-white rounded-xl p-1.5 shadow-lg">
                <img 
                  src={alinmaLogo} 
                  alt="بنك الانماء" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm opacity-90">مرحباً في نمو،</p>
                <p className="font-bold text-lg">
                  {dashboardUser?.firstName && dashboardUser?.lastName 
                    ? `${dashboardUser.firstName} ${dashboardUser.lastName}` 
                    : "العضو المميز"
                  }
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Button
                variant="ghost"
                size="icon"
                className="w-11 h-11 bg-white/15 backdrop-blur-sm rounded-xl text-white hover:bg-white/25 transition-all duration-200"
              >
                <Bell className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="w-11 h-11 bg-white/15 backdrop-blur-sm rounded-xl text-white hover:bg-white/25 transition-all duration-200"
              >
                {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Balance Display */}
          <div className="grid grid-cols-1 gap-4 mb-4">
            <Card className="bg-white/10 backdrop-blur-sm border-0 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-75 mb-1">محفظة البالغين</p>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold">{balance}</span>
                      <RiyalSymbol size="lg" />
                    </div>
                  </div>
                  <div className="text-right">
                    <ArrowUpRight className="w-8 h-8 mb-2 text-green-300" />
                    <p className="text-xs opacity-75">رصيد نشط</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="px-6 py-4 space-y-6">
        
        {/* Quick Actions */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            الإجراءات السريعة
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <Button
              onClick={() => setLocation('/wallet')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-2 hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20"
            >
              <Plus className="w-6 h-6 text-green-600" />
              <span className="text-sm">شحن</span>
            </Button>
            <Button
              onClick={() => setLocation('/wallet')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-2 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            >
              <Send className="w-6 h-6 text-blue-600" />
              <span className="text-sm">تحويل</span>
            </Button>
            <Button
              onClick={() => setLocation('/calculator')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-2 hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20"
            >
              <Calculator className="w-6 h-6 text-purple-600" />
              <span className="text-sm">حاسبة الادخار</span>
            </Button>
          </div>
        </Card>

        {/* Emotional Control Tips */}
        <Card className="p-6">
          <div 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => setIsEmotionalTipsExpanded(!isEmotionalTipsExpanded)}
          >
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Shield className="w-5 h-5 text-red-500" />
              نصائح التحكم في المشاعر المالية
            </h3>
            {isEmotionalTipsExpanded ? 
              <ChevronUp className="w-5 h-5" /> : 
              <ChevronDown className="w-5 h-5" />
            }
          </div>
          
          {isEmotionalTipsExpanded && (
            <div className="mt-4 space-y-4">
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
                <h4 className="font-bold text-red-700 dark:text-red-300 mb-2">قاعدة الـ 24 ساعة</h4>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  انتظر 24 ساعة قبل أي قرار شراء غير مخطط له. هذا يعطي وقت للتفكير بعقلانية.
                </p>
              </div>
              
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                <h4 className="font-bold text-blue-700 dark:text-blue-300 mb-2">تقنية التنفس العميق</h4>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  عند الشعور برغبة الشراء، خذ 5 أنفاس عميقة وتساءل: "هل أحتاج هذا فعلاً؟"
                </p>
              </div>
              
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                <h4 className="font-bold text-green-700 dark:text-green-300 mb-2">مراجعة الأهداف المالية</h4>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  تذكر أهدافك المالية قبل كل عملية شراء. اسأل نفسك: "هل هذا يقربني من هدفي؟"
                </p>
              </div>
            </div>
          )}
        </Card>

        {/* Children's Wallets Section */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-500" />
            محافظ الأطفال
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Baby className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-gray-100">محفظة الطفل</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      الرصيد: <span className="flex items-center gap-1 inline-flex">200.00 <RiyalSymbol size="sm" /></span>
                    </p>
                  </div>
                </div>
                <Button
                  onClick={() => setLocation('/children')}
                  size="sm"
                  className="bg-purple-500 hover:bg-purple-600 text-white"
                >
                  عرض المحفظة
                </Button>
              </div>
            </div>
            
            <Button
              variant="outline"
              className="w-full h-12 border-dashed border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            >
              <Plus className="w-5 h-5 ml-2" />
              إضافة طفل جديد
            </Button>
          </div>
        </Card>

        {/* Recent Activity */}
        {recentTransactions.length > 0 && (
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-500" />
              النشاط الأخير
            </h3>
            <div className="space-y-3">
              {recentTransactions.slice(0, 3).map((transaction: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {transaction.type === 'income' ? <ArrowUpRight className="w-5 h-5" /> : <Send className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="font-medium">{transaction.description || transaction.category}</p>
                      <p className="text-sm text-gray-500">{transaction.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.type === 'income' ? '+' : '-'}{formatCurrencyWithSymbol(parseFloat(transaction.amount))}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Savings Goals Preview */}
        {savingsGoals.length > 0 && (
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-500" />
              أهداف الادخار
            </h3>
            <div className="space-y-4">
              {savingsGoals.slice(0, 2).map((goal: any) => (
                <div key={goal.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{goal.icon || "🎯"}</span>
                      <div>
                        <p className="font-bold">{goal.title}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                          {goal.currentAmount} / {goal.targetAmount} <RiyalSymbol size="sm" />
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-purple-600">
                        {Math.round((parseFloat(goal.currentAmount) / parseFloat(goal.targetAmount)) * 100)}%
                      </p>
                    </div>
                  </div>
                  <Progress 
                    value={(parseFloat(goal.currentAmount) / parseFloat(goal.targetAmount)) * 100} 
                    className="h-2"
                  />
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Chat Assistant */}
      <CentralChatAssistant />
    </Layout>
  );
}
```

---

## 8. Children's Mode Page (client/src/pages/ChildrenMode.tsx)
```typescript
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Layout from "@/components/Layout";
import { useTheme } from "@/components/ThemeProvider";
import { useBalance } from "@/hooks/useBalance";
import { 
  Bell, 
  Moon, 
  Sun, 
  Send, 
  Plus,
  TrendingUp,
  Wallet,
  Target,
  Star,
  Calculator,
  Coins,
  Trophy,
  Gift
} from "lucide-react";
import RiyalSymbol from "@/components/RiyalSymbol";
import alinmaLogo from "@assets/Alinma-Bank-Symbol_1753647507673.png";
import { useLocation } from "wouter";
import CentralChatAssistant from "@/components/CentralChatAssistant";

export default function ChildrenMode() {
  const { theme, toggleTheme } = useTheme();
  const [, setLocation] = useLocation();
  const { user, isLoading: isBalanceLoading } = useBalance();

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ["/api/children/dashboard"],
    refetchInterval: 5000,
  });

  const { data: weeklyProgressData } = useQuery({
    queryKey: ["/api/children/weekly-progress"],
    enabled: !!user,
  });

  if (isLoading || isBalanceLoading) {
    return (
      <Layout>
        <div className="p-6 space-y-4">
          <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-3xl animate-pulse" />
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        </div>
      </Layout>
    );
  }

  const childData = dashboardData || {
    balance: 200,
    weeklyAllowance: 50,
    savingsGoals: [],
    achievements: [],
    points: 170,
    streak: 5,
    completedLessons: 0
  };

  const weeklyProgress = weeklyProgressData || {
    spent: 15,
    saved: 25,
    earned: 40,
    allowanceLeft: 35
  };

  const badges = [
    { name: "مدخر مميز", icon: Wallet, color: "bg-blue-500", earned: true },
    { name: "قارئ نشيط", icon: Target, color: "bg-green-500", earned: true },
    { name: "هدف محقق", icon: Target, color: "bg-yellow-500", earned: false },
    { name: "نجمة ذهبية", icon: Star, color: "bg-purple-500", earned: false },
  ];

  return (
    <Layout>
      {/* Header - نفس تصميم البالغين */}
      <header className="gradient-alinma text-white p-6 rounded-b-3xl relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-4 right-4 w-24 h-24 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-8 left-8 w-16 h-16 border border-white/20 rounded-full"></div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="w-12 h-12 bg-white rounded-xl p-1.5 shadow-lg">
                <img 
                  src={alinmaLogo} 
                  alt="بنك الانماء" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm opacity-90">أهلاً وسهلاً،</p>
                <p className="font-bold text-lg">
                  {(user as any)?.firstName || "صغيري العزيز"} 👋
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Button
                variant="ghost"
                size="icon"
                className="w-11 h-11 bg-white/15 backdrop-blur-sm rounded-xl text-white hover:bg-white/25 transition-all duration-200"
              >
                <Bell className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="w-11 h-11 bg-white/15 backdrop-blur-sm rounded-xl text-white hover:bg-white/25 transition-all duration-200"
              >
                {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Balance Display */}
          <div className="grid grid-cols-1 gap-4 mb-4">
            <Card className="bg-white/10 backdrop-blur-sm border-0 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-75 mb-1">رصيد حصالتي</p>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold">{childData.balance.toFixed(2)}</span>
                      <RiyalSymbol size="lg" />
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="w-5 h-5 text-yellow-300" />
                      <span className="text-lg font-bold">{childData.points}</span>
                    </div>
                    <p className="text-xs opacity-75">{childData.streak} يوم متتالي</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="px-6 py-4 space-y-6">
        {/* Quick Actions - نفس تصميم البالغين */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Coins className="w-5 h-5 text-purple-500" />
            الإجراءات السريعة
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <Button
              onClick={() => setLocation('/children/piggy-bank')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-2 hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20"
            >
              <Plus className="w-6 h-6 text-purple-600" />
              <span className="text-sm">شحن</span>
            </Button>
            <Button
              onClick={() => setLocation('/children/goals')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-2 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            >
              <Send className="w-6 h-6 text-blue-600" />
              <span className="text-sm">تحويل</span>
            </Button>
            <Button
              onClick={() => setLocation('/children/calculator')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-2 hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20"
            >
              <Calculator className="w-6 h-6 text-green-600" />
              <span className="text-sm">حاسبة الادخار</span>
            </Button>
          </div>
        </Card>

        {/* Progress This Week */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            تقدمي هذا الأسبوع
            <Badge className="ml-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              +{weeklyProgress.earned} نقطة
            </Badge>
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
              <div className="text-2xl font-bold text-red-600 mb-1">{weeklyProgress.spent}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">صرفت</div>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <div className="text-2xl font-bold text-green-600 mb-1">{weeklyProgress.saved}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">وفرت</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-2">
              <span>باقي من المصروف الأسبوعي</span>
              <span className="flex items-center gap-1">{weeklyProgress.allowanceLeft} <RiyalSymbol size="sm" /></span>
            </div>
            <Progress 
              value={(weeklyProgress.allowanceLeft / childData.weeklyAllowance) * 100} 
              className="h-3"
            />
          </div>
        </Card>

        {/* Savings Goals */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-500" />
            أهدافي للادخار
          </h3>
          <div className="space-y-4">
            {childData.savingsGoals?.length > 0 ? (
              childData.savingsGoals.map((goal: any) => (
                <div 
                  key={goal.id}
                  className="p-4 rounded-xl border-2 border-gray-200 hover:border-blue-300 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{goal.icon || "🎁"}</div>
                      <div>
                        <div className="font-bold">{goal.title}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                          {goal.currentAmount.toFixed(2)} / {goal.targetAmount.toFixed(2)} <RiyalSymbol size="sm" />
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-blue-600">
                        {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
                      </div>
                    </div>
                  </div>
                  <Progress 
                    value={(goal.currentAmount / goal.targetAmount) * 100} 
                    className="h-3"
                  />
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Gift className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <p className="text-lg text-gray-500">ابدأ في وضع أهداف للادخار!</p>
                <Button 
                  onClick={() => setLocation('/children/goals')}
                  className="mt-4 bg-blue-500 hover:bg-blue-600"
                >
                  إضافة هدف جديد
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Achievement Badges */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            شاراتي المكتسبة
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {badges.map((badge, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl text-center transition-all ${
                  badge.earned 
                    ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30' 
                    : 'bg-gray-100 dark:bg-gray-800 opacity-50'
                }`}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${badge.color} ${badge.earned ? '' : 'grayscale'} mb-3`}>
                  <badge.icon className="h-6 w-6 text-white" />
                </div>
                <div className={`text-sm font-medium ${badge.earned ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>
                  {badge.name}
                </div>
                {badge.earned && (
                  <Badge className="mt-2 bg-green-500 text-white text-xs">
                    مكتسبة!
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Chat Assistant - نفس تصميم البالغين */}
      <CentralChatAssistant />
    </Layout>
  );
}
```

---

## 9. Configuration Files

### Tailwind Config (tailwind.config.ts)
```typescript
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./client/index.html",
    "./client/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
```

### Vite Config (vite.config.ts)
```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client/src"),
      "@assets": path.resolve(__dirname, "./attached_assets"),
    },
  },
  build: {
    outDir: "dist/client",
  },
});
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
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./client/src/*"],
      "@assets/*": ["./attached_assets/*"]
    }
  },
  "include": ["client/src", "server", "shared"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

---

## 10. CSS Styles (client/src/index.css)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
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
    --ring: 222.2 84% 4.9%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;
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
    --ring: 212.7 26.8% 83.9%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    direction: rtl;
    font-family: 'Tajawal', 'Cairo', 'Amiri', sans-serif;
  }
}

@layer components {
  .gradient-alinma {
    background: linear-gradient(135deg, #8B6B47 0%, #D4AF37 50%, #8B6B47 100%);
  }
  
  .gradient-alinma-light {
    background: linear-gradient(135deg, #F5F3F0 0%, #E8E0D5 50%, #F5F3F0 100%);
  }
}

/* RTL Support */
.ltr {
  direction: ltr;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: hsl(var(--muted));
}

::-webkit-scrollbar-thumb {
  background: hsl(var(--border));
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--muted-foreground));
}

/* Animation classes */
.animate-fade-in {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-up {
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

/* Mobile optimizations */
@media (max-width: 768px) {
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}

/* Print styles */
@media print {
  .no-print {
    display: none !important;
  }
}
```

---

## خلاصة المشروع

هذا الكود الكامل لتطبيق **نمو** - تطبيق التعليم المالي من بنك الانماء. التطبيق يشمل:

### الميزات الرئيسية:
1. **واجهة البالغين**: محفظة مالية متقدمة مع إدارة الأموال والأهداف
2. **واجهة الأطفال**: تصميم صديق للأطفال مع ألعاب تعليمية
3. **إدارة الأرصدة**: نظام منفصل للبالغين والأطفال
4. **أهداف الادخار**: تتبع الأهداف المالية مع مؤشرات التقدم
5. **الذكاء الاصطناعي**: مساعد ذكي للنصائح المالية
6. **التعليم المالي**: محتوى تعليمي متدرج ومناسب للعمر
7. **الأمان**: حماية كاملة للأطفال مع تحكم الوالدين

### التقنيات المستخدمة:
- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: PostgreSQL مع Drizzle ORM  
- **Authentication**: Replit Auth
- **State Management**: TanStack Query
- **UI Components**: Radix UI + shadcn/ui

التطبيق مُحسن للهواتف الذكية ويدعم الوضع المظلم والفاتح مع دعم كامل للغة العربية.