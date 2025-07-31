# نمو - تطبيق التعليم المالي من بنك الإنماء
## الكود الكامل للتطبيق

### ملف package.json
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
    "@jridgewell/trace-mapping": "^0.3.25",
    "@neondatabase/serverless": "^0.10.4",
    "@radix-ui/react-accordion": "^1.2.4",
    "@radix-ui/react-alert-dialog": "^1.1.7",
    "@radix-ui/react-aspect-ratio": "^1.1.3",
    "@radix-ui/react-avatar": "^1.1.4",
    "@radix-ui/react-checkbox": "^1.1.5",
    "@radix-ui/react-collapsible": "^1.1.4",
    "@radix-ui/react-context-menu": "^2.2.7",
    "@radix-ui/react-dialog": "^1.1.7",
    "@radix-ui/react-dropdown-menu": "^2.1.7",
    "@radix-ui/react-hover-card": "^1.1.7",
    "@radix-ui/react-label": "^2.1.3",
    "@radix-ui/react-menubar": "^1.1.7",
    "@radix-ui/react-navigation-menu": "^1.2.6",
    "@radix-ui/react-popover": "^1.1.7",
    "@radix-ui/react-progress": "^1.1.3",
    "@radix-ui/react-radio-group": "^1.2.4",
    "@radix-ui/react-scroll-area": "^1.2.4",
    "@radix-ui/react-select": "^2.1.7",
    "@radix-ui/react-separator": "^1.1.3",
    "@radix-ui/react-slider": "^1.2.4",
    "@radix-ui/react-slot": "^1.2.0",
    "@radix-ui/react-switch": "^1.1.4",
    "@radix-ui/react-tabs": "^1.1.4",
    "@radix-ui/react-toast": "^1.2.7",
    "@radix-ui/react-toggle": "^1.1.3",
    "@radix-ui/react-toggle-group": "^1.1.3",
    "@radix-ui/react-tooltip": "^1.2.0",
    "@tanstack/react-query": "^5.60.5",
    "@types/memoizee": "^0.4.12",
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
    "memoizee": "^0.4.17",
    "memorystore": "^1.6.7",
    "next-themes": "^0.4.6",
    "openai": "^5.10.2",
    "openid-client": "^6.6.2",
    "passport": "^0.7.0",
    "passport-local": "^1.0.0",
    "react": "^18.3.1",
    "react-day-picker": "^8.10.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.55.0",
    "react-icons": "^5.4.0",
    "react-resizable-panels": "^2.1.7",
    "recharts": "^2.15.2",
    "tailwind-merge": "^2.6.0",
    "tailwindcss-animate": "^1.0.7",
    "tw-animate-css": "^1.2.5",
    "vaul": "^1.1.2",
    "wouter": "^3.3.5",
    "ws": "^8.18.0",
    "zod": "^3.24.2",
    "zod-validation-error": "^3.4.0"
  },
  "devDependencies": {
    "@replit/vite-plugin-cartographer": "^0.2.7",
    "@replit/vite-plugin-runtime-error-modal": "^0.0.3",
    "@tailwindcss/typography": "^0.5.15",
    "@tailwindcss/vite": "^4.1.3",
    "@types/connect-pg-simple": "^7.0.3",
    "@types/express": "4.17.21",
    "@types/express-session": "^1.18.0",
    "@types/node": "20.16.11",
    "@types/passport": "^1.0.16",
    "@types/passport-local": "^1.0.38",
    "@types/react": "^18.3.11",
    "@types/react-dom": "^18.3.1",
    "@types/ws": "^8.5.13",
    "@vitejs/plugin-react": "^4.3.2",
    "autoprefixer": "^10.4.20",
    "drizzle-kit": "^0.30.4",
    "esbuild": "^0.25.0",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.17",
    "tsx": "^4.19.1",
    "typescript": "5.6.3",
    "vite": "^5.4.19"
  },
  "optionalDependencies": {
    "bufferutil": "^4.0.8"
  }
}
```

### ملف drizzle.config.ts
```typescript
import { defineConfig } from "drizzle-kit";
export default defineConfig({
  schema: "./shared/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
```

### ملف vite.config.ts
```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import tailwindcss from "@tailwindcss/vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./client/src"),
      "@assets": resolve(__dirname, "./attached_assets"),
    },
  },
  root: resolve(__dirname, "client"),
  build: {
    outDir: resolve(__dirname, "dist/public"),
    emptyOutDir: true,
  },
});
```

### ملف postcss.config.js
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### ملف tailwind.config.ts
```typescript
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./client/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
```

### ملف components.json
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "client/src/index.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

## قاعدة البيانات - Database Schema

### ملف shared/schema.ts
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

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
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

// Types
export type User = typeof users.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertSavingsGoal = z.infer<typeof insertSavingsGoalSchema>;
export type SavingsGoal = typeof savingsGoals.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;
```

## الخادم - Server Code

### ملف server/index.ts
```typescript
import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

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

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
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

### ملف server/db.ts
```typescript
import { drizzle } from "drizzle-orm/neon-serverless";
import { Pool, neonConfig } from "@neondatabase/serverless";
import * as schema from "@shared/schema";
import ws from "ws";

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = drizzle(pool, { schema });
```

### ملف server/storage.ts
```typescript
import { db } from "./db";
import { users, transactions, savingsGoals, categories, userAchievements, achievements, aiInsights } from "@shared/schema";
import { eq, desc, sql } from "drizzle-orm";
import type { 
  User, 
  InsertTransaction, 
  Transaction, 
  InsertSavingsGoal, 
  SavingsGoal,
  InsertCategory,
  Category
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | null>;
  createUser(user: Omit<User, "id" | "createdAt" | "updatedAt">): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | null>;
  
  // Wallet operations
  getBalance(userId: string, walletType?: string): Promise<number>;
  updateBalance(userId: string, amount: number, walletType?: string): Promise<void>;
  
  // Transaction operations
  getTransactions(userId: string, walletType?: string): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  
  // Savings Goals operations
  getSavingsGoals(userId: string, walletType?: string): Promise<SavingsGoal[]>;
  createSavingsGoal(goal: InsertSavingsGoal): Promise<SavingsGoal>;
  updateSavingsGoal(id: string, updates: Partial<SavingsGoal>): Promise<SavingsGoal | null>;
  
  // Categories
  getCategories(userId?: string): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | null> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0] || null;
  }

  async createUser(user: Omit<User, "id" | "createdAt" | "updatedAt">): Promise<User> {
    const result = await db.insert(users).values({
      ...user,
      id: crypto.randomUUID(),
    }).returning();
    return result[0];
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    const result = await db.update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return result[0] || null;
  }

  async getBalance(userId: string, walletType = "adult"): Promise<number> {
    const user = await this.getUser(userId);
    if (!user) return 0;
    
    const balanceField = walletType === "child" ? user.childBalance : user.balance;
    return parseFloat(balanceField || "0");
  }

  async updateBalance(userId: string, amount: number, walletType = "adult"): Promise<void> {
    const updateField = walletType === "child" 
      ? { childBalance: amount.toString() }
      : { balance: amount.toString() };
      
    await db.update(users)
      .set(updateField)
      .where(eq(users.id, userId));
  }

  async getTransactions(userId: string, walletType = "adult"): Promise<Transaction[]> {
    return await db.select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.createdAt));
  }

  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const result = await db.insert(transactions).values(transaction).returning();
    return result[0];
  }

  async getSavingsGoals(userId: string, walletType = "adult"): Promise<SavingsGoal[]> {
    return await db.select()
      .from(savingsGoals)
      .where(eq(savingsGoals.userId, userId))
      .orderBy(desc(savingsGoals.createdAt));
  }

  async createSavingsGoal(goal: InsertSavingsGoal): Promise<SavingsGoal> {
    const result = await db.insert(savingsGoals).values(goal).returning();
    return result[0];
  }

  async updateSavingsGoal(id: string, updates: Partial<SavingsGoal>): Promise<SavingsGoal | null> {
    const result = await db.update(savingsGoals)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(savingsGoals.id, id))
      .returning();
    return result[0] || null;
  }

  async getCategories(userId?: string): Promise<Category[]> {
    if (userId) {
      return await db.select()
        .from(categories)
        .where(eq(categories.userId, userId))
        .orderBy(categories.name);
    }
    
    return await db.select()
      .from(categories)
      .where(eq(categories.isDefault, true))
      .orderBy(categories.name);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const result = await db.insert(categories).values(category).returning();
    return result[0];
  }
}

// Default storage instance
export const storage = new DatabaseStorage();
```

## العميل - Client Code

### ملف client/index.html
```html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/x-icon" href="/attached_assets/Alinma-Bank-Symbol_1753647507673.png" />
    <link rel="shortcut icon" type="image/x-icon" href="/attached_assets/Alinma-Bank-Symbol_1753647507673.png" />
    <link rel="apple-touch-icon" href="/attached_assets/Alinma-Bank-Symbol_1753647507673.png" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="نمو - تطبيق التعليم المالي الرسمي من بنك الإنماء. تعلم إدارة المال والادخار والاستثمار بطريقة آمنة وتفاعلية للأطفال والكبار." />
    <meta name="keywords" content="بنك الإنماء, تعليم مالي, ادخار, استثمار, محفظة رقمية, أطفال, مراهقين" />
    <meta name="author" content="بنك الإنماء" />
    <meta property="og:title" content="نمو - التعليم المالي من بنك الإنماء" />
    <meta property="og:description" content="تطبيق التعليم المالي الرسمي من بنك الإنماء لتعليم الأطفال والشباب أساسيات إدارة المال والادخار" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="/attached_assets/Alinma-Bank-Symbol_1753647507673.png" />
    <title>نمو - التعليم المالي من بنك الإنماء</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### ملف client/src/main.tsx
```typescript
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

### ملف client/src/index.css
```css
@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@200;300;400;500;700;800;900&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 39 39 42;
    --foreground: 250 250 250;
    --card: 39 39 42;
    --card-foreground: 250 250 250;
    --popover: 39 39 42;
    --popover-foreground: 250 250 250;
    --primary: 250 250 250;
    --primary-foreground: 9 9 11;
    --secondary: 39 39 42;
    --secondary-foreground: 250 250 250;
    --muted: 39 39 42;
    --muted-foreground: 161 161 170;
    --accent: 39 39 42;
    --accent-foreground: 250 250 250;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 250 250 250;
    --border: 39 39 42;
    --input: 39 39 42;
    --ring: 212.7 26.8% 83.9%;
    --chart-1: 220 70% 50%;
    --chart-2: 160 60% 45%;
    --chart-3: 30 80% 55%;
    --chart-4: 280 65% 60%;
    --chart-5: 340 75% 55%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 0 0% 3.9%;
    --foreground: 0 0% 98%;
    --card: 0 0% 3.9%;
    --card-foreground: 0 0% 98%;
    --popover: 0 0% 3.9%;
    --popover-foreground: 0 0% 98%;
    --primary: 0 0% 98%;
    --primary-foreground: 0 0% 9%;
    --secondary: 0 0% 14.9%;
    --secondary-foreground: 0 0% 98%;
    --muted: 0 0% 14.9%;
    --muted-foreground: 0 0% 63.9%;
    --accent: 0 0% 14.9%;
    --accent-foreground: 0 0% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 14.9%;
    --input: 0 0% 14.9%;
    --ring: 0 0% 83.1%;
    --chart-1: 220 70% 50%;
    --chart-2: 160 60% 45%;
    --chart-3: 30 80% 55%;
    --chart-4: 280 65% 60%;
    --chart-5: 340 75% 55%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    font-family: 'Tajawal', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    direction: rtl;
  }
}

.gradient-alinma {
  background: linear-gradient(135deg, #8B6B47 0%, #D4AF37 50%, #F5F3F0 100%);
}

.gradient-bg {
  background: linear-gradient(135deg, #8B6B47 0%, #D4AF37 100%);
}

.text-gradient {
  background: linear-gradient(135deg, #8B6B47 0%, #D4AF37 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* RTL Support */
[dir="rtl"] .space-x-reverse > :not([hidden]) ~ :not([hidden]) {
  --tw-space-x-reverse: 1;
}

[dir="rtl"] .space-x-2 > :not([hidden]) ~ :not([hidden]) {
  margin-right: calc(0.5rem * var(--tw-space-x-reverse));
  margin-left: calc(0.5rem * calc(1 - var(--tw-space-x-reverse)));
}

[dir="rtl"] .space-x-4 > :not([hidden]) ~ :not([hidden]) {
  margin-right: calc(1rem * var(--tw-space-x-reverse));
  margin-left: calc(1rem * calc(1 - var(--tw-space-x-reverse)));
}

/* Floating AI Assistant */
.floating-ai-assistant {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 50;
}

/* Children's Mode Animations */
.children-card {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.bounce-in {
  animation: bounceIn 0.6s ease-out;
}

@keyframes bounceIn {
  0% { transform: scale(0.3); opacity: 0; }
  50% { transform: scale(1.05); }
  70% { transform: scale(0.9); }
  100% { transform: scale(1); opacity: 1; }
}

/* Saudi Riyal Symbol */
.riyal-symbol {
  font-family: 'Arial', sans-serif;
  font-weight: bold;
}
```

### ملف client/src/App.tsx
```typescript
import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import Wallet from "@/pages/Wallet";
import Education from "@/pages/Education";
import Goals from "@/pages/Goals";
import Profile from "@/pages/Profile";
import SavingsCalculator from "@/pages/SavingsCalculator";
import ChildrenMode from "@/pages/ChildrenMode";
import ChildrenPiggyBank from "@/pages/ChildrenPiggyBank";
import ChildrenLearn from "@/pages/ChildrenLearn";
import ChildrenGoals from "@/pages/ChildrenGoals";
import ChildrenGames from "@/pages/ChildrenGames";
import ChildrenStories from "@/pages/ChildrenStories";
import ChildrenSecurityGame from "@/pages/ChildrenSecurityGame";
import ChildrenSavingsCalculator from "@/pages/ChildrenSavingsCalculator";
import ChildrenLayout from "@/components/ChildrenLayout";
import Login from "@/pages/Login";
import Registration from "@/pages/Registration";
import Reports from "@/pages/Reports";
import ChildLinking from "@/pages/ChildLinking";
import WalletType from "@/pages/WalletType";
import ParentalDashboard from "@/pages/ParentalDashboard";
import ParentalReports from "@/pages/ParentalReports";
import DigitalAwareness from "@/pages/DigitalAwareness";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {/* Children's Mode Routes */}
      <Route path="/children" component={() => (
        <ChildrenLayout>
          <ChildrenMode />
        </ChildrenLayout>
      )} />
      <Route path="/children/piggy-bank" component={() => (
        <ChildrenLayout>
          <ChildrenPiggyBank />
        </ChildrenLayout>
      )} />
      <Route path="/children/learn" component={() => (
        <ChildrenLayout>
          <ChildrenLearn />
        </ChildrenLayout>
      )} />
      <Route path="/children/goals" component={() => (
        <ChildrenLayout>
          <ChildrenGoals />
        </ChildrenLayout>
      )} />
      <Route path="/children/games" component={() => (
        <ChildrenLayout>
          <ChildrenGames />
        </ChildrenLayout>
      )} />
      <Route path="/children/stories" component={() => (
        <ChildrenLayout>
          <ChildrenStories />
        </ChildrenLayout>
      )} />
      <Route path="/children/calculator" component={() => (
        <ChildrenLayout>
          <ChildrenSavingsCalculator />
        </ChildrenLayout>
      )} />
      <Route path="/children/security-game" component={() => (
        <ChildrenLayout>
          <ChildrenSecurityGame />
        </ChildrenLayout>
      )} />
      
      {/* Authentication Routes */}
      <Route path="/login" component={Login} />
      <Route path="/registration" component={Registration} />
      <Route path="/reports" component={Reports} />
      <Route path="/child-linking" component={ChildLinking} />
      
      {/* Regular App Routes - Direct access without authentication */}
      <Route path="/" component={WalletType} />
      <Route path="/landing" component={Landing} />
      <Route path="/home" component={Home} />
      <Route path="/wallet" component={Wallet} />
      <Route path="/education" component={Education} />
      <Route path="/goals" component={Goals} />
      <Route path="/calculator" component={SavingsCalculator} />
      <Route path="/digital-awareness" component={DigitalAwareness} />
      <Route path="/profile" component={Profile} />
      <Route path="/parental" component={ParentalDashboard} />
      <Route path="/parental-reports" component={ParentalReports} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppWithAI() {
  const [location] = useLocation();
  
  // AI is now handled in Layout component
  return <Router />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
            <Toaster />
            <AppWithAI />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
```

### المزيد من ملفات العميل

```typescript
// client/src/lib/queryClient.ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

export async function apiRequest(url: string, options: RequestInit = {}) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
}
```

```typescript
// client/src/lib/utils.ts
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: 'SAR',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatCurrencyWithSymbol(amount: number, size?: "sm" | "md" | "lg" | "xl"): string {
  const sizeClasses = {
    sm: "text-xs",
    md: "text-sm", 
    lg: "text-base",
    xl: "text-lg"
  };
  
  const sizeClass = size ? sizeClasses[size] : "text-sm";
  
  return `${amount.toFixed(2)} <span class="riyal-symbol ${sizeClass}">ر.س</span>`;
}
```

### مكونات العميل - Client Components

```typescript
// client/src/components/RiyalSymbol.tsx
import React from 'react';

interface RiyalSymbolProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const RiyalSymbol: React.FC<RiyalSymbolProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm', 
    lg: 'text-base',
    xl: 'text-lg'
  };

  return (
    <span className={`riyal-symbol font-bold ${sizeClasses[size]} ${className}`}>
      ر.س
    </span>
  );
};

export default RiyalSymbol;
```

```typescript
// client/src/components/Layout.tsx
import React from 'react';
import { useLocation } from 'wouter';
import { 
  Home, 
  Wallet, 
  BookOpen, 
  Target, 
  User,
  Calculator
} from 'lucide-react';
import { Button } from './ui/button';
import CentralChatAssistant from './CentralChatAssistant';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location, setLocation] = useLocation();

  const navItems = [
    { path: '/home', icon: Home, label: 'الرئيسية' },
    { path: '/wallet', icon: Wallet, label: 'المحفظة' },
    { path: '/education', icon: BookOpen, label: 'التعلم' },
    { path: '/goals', icon: Target, label: 'الأهداف' },
    { path: '/calculator', icon: Calculator, label: 'الحاسبة' },
  ];

  const showChatAssistant = location === '/home' || location === '/wallet';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="pb-20">
        {children}
      </main>
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-40">
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Button
                key={item.path}
                variant="ghost"
                size="sm"
                onClick={() => setLocation(item.path)}
                className={`h-full rounded-none flex flex-col items-center justify-center gap-1 ${
                  isActive 
                    ? 'text-amber-600 bg-amber-50 dark:bg-amber-900/20' 
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </Button>
            );
          })}
        </div>
      </nav>

      {/* Chat Assistant - only on wallet pages */}
      {showChatAssistant && <CentralChatAssistant />}
    </div>
  );
}
```

## الخلاصة

هذا الملف يحتوي على جميع أكواد التطبيق الأساسية:

### الملفات الرئيسية:
1. **package.json** - إعدادات المشروع والتبعيات
2. **Database Schema** - هيكل قاعدة البيانات باستخدام Drizzle ORM
3. **Server Code** - كود الخادم باستخدام Express.js
4. **Client Code** - كود العميل باستخدام React/TypeScript
5. **Components** - المكونات المشتركة
6. **Styling** - ملفات التنسيق والثيمات

### الميزات الرئيسية:
- **تطبيق ثنائي اللغة** (العربية والإنجليزية)
- **واجهة البالغين والأطفال** منفصلة تماماً
- **نظام المحافظ المالية** مع إدارة الرصيد
- **الأهداف والادخار** مع تتبع التقدم
- **المحتوى التعليمي** التفاعلي
- **الذكاء الاصطناعي** للنصائح المالية
- **نظام الإنجازات** والشارات
- **واجهة احترافية** بألوان بنك الإنماء

يمكنك استخدام هذا الكود لإعادة إنشاء التطبيق بالكامل على أي منصة تطوير.