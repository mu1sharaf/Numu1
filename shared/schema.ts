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

// Parental Tasks - System for parents to create motivational tasks for children
export const parentalTasks = pgTable("parental_tasks", {
  id: uuid("id").primaryKey().defaultRandom(),
  parentId: varchar("parent_id").notNull(), // The parent who created the task
  childId: varchar("child_id").notNull(), // The child who should complete the task
  title: text("title").notNull(),
  titleAr: text("title_ar").notNull(),
  description: text("description").notNull(),
  descriptionAr: text("description_ar").notNull(),
  rewardAmount: decimal("reward_amount", { precision: 10, scale: 2 }).notNull(),
  requiredCount: integer("required_count").default(1), // How many times task needs to be completed
  currentCount: integer("current_count").default(0), // How many times child has completed it
  isCompleted: boolean("is_completed").default(false),
  isRewardPaid: boolean("is_reward_paid").default(false),
  emoji: text("emoji").default("🎯"),
  dueDate: timestamp("due_date"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Task Progress - Track individual completions of a task
export const taskProgress = pgTable("task_progress", {
  id: uuid("id").primaryKey().defaultRandom(),
  taskId: uuid("task_id").notNull(),
  childId: varchar("child_id").notNull(),
  completedAt: timestamp("completed_at").defaultNow(),
  notes: text("notes"), // Optional notes from child
  notesAr: text("notes_ar"),
  parentApproved: boolean("parent_approved").default(false), // Whether parent approved this completion
  approvedAt: timestamp("approved_at"),
});

// Relations
export const usersRelations = relations(users, ({ many, one }) => ({
  transactions: many(transactions),
  savingsGoals: many(savingsGoals),
  userAchievements: many(userAchievements),
  userProgress: many(userProgress),
  aiInsights: many(aiInsights),
  categories: many(categories),
  parentalTasksAsParent: many(parentalTasks, { relationName: "ParentTasks" }),
  parentalTasksAsChild: many(parentalTasks, { relationName: "ChildTasks" }),
  taskProgress: many(taskProgress),
  parent: one(users, {
    fields: [users.parentId],
    references: [users.id],
  }),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  user: one(users, {
    fields: [transactions.userId],
    references: [users.id],
  }),
  category: one(categories, {
    fields: [transactions.categoryId],
    references: [categories.id],
  }),
}));

export const savingsGoalsRelations = relations(savingsGoals, ({ one }) => ({
  user: one(users, {
    fields: [savingsGoals.userId],
    references: [users.id],
  }),
}));

export const userAchievementsRelations = relations(userAchievements, ({ one }) => ({
  user: one(users, {
    fields: [userAchievements.userId],
    references: [users.id],
  }),
  achievement: one(achievements, {
    fields: [userAchievements.achievementId],
    references: [achievements.id],
  }),
}));

export const userProgressRelations = relations(userProgress, ({ one }) => ({
  user: one(users, {
    fields: [userProgress.userId],
    references: [users.id],
  }),
  content: one(educationContent, {
    fields: [userProgress.contentId],
    references: [educationContent.id],
  }),
}));

export const aiInsightsRelations = relations(aiInsights, ({ one }) => ({
  user: one(users, {
    fields: [aiInsights.userId],
    references: [users.id],
  }),
}));

export const categoriesRelations = relations(categories, ({ one, many }) => ({
  user: one(users, {
    fields: [categories.userId],
    references: [users.id],
  }),
  transactions: many(transactions),
}));

export const parentalTasksRelations = relations(parentalTasks, ({ one, many }) => ({
  parent: one(users, {
    fields: [parentalTasks.parentId],
    references: [users.id],
    relationName: "ParentTasks",
  }),
  child: one(users, {
    fields: [parentalTasks.childId],
    references: [users.id],
    relationName: "ChildTasks",
  }),
  progress: many(taskProgress),
}));

export const taskProgressRelations = relations(taskProgress, ({ one }) => ({
  task: one(parentalTasks, {
    fields: [taskProgress.taskId],
    references: [parentalTasks.id],
  }),
  child: one(users, {
    fields: [taskProgress.childId],
    references: [users.id],
  }),
}));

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

export const insertEducationContentSchema = createInsertSchema(educationContent).omit({
  id: true,
  createdAt: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
  lastAccessedAt: true,
});

export const insertAiInsightSchema = createInsertSchema(aiInsights).omit({
  id: true,
  createdAt: true,
});

export const insertParentalTaskSchema = createInsertSchema(parentalTasks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTaskProgressSchema = createInsertSchema(taskProgress).omit({
  id: true,
  completedAt: true,
});

// Types
// جدول التقارير الأبوية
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

// جدول بيانات تدريب الذكاء الاصطناعي
export const aiTrainingData = pgTable("ai_training_data", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: varchar("user_id").notNull(),
  category: varchar("category").$type<"spending_pattern" | "saving_goal" | "educational_content" | "achievement">().notNull(),
  inputData: jsonb("input_data").notNull(),
  expectedOutput: text("expected_output"),
  actualOutput: text("actual_output"),
  feedback: varchar("feedback").$type<"positive" | "negative" | "neutral">(),
  createdAt: timestamp("created_at").defaultNow(),
});

// جدول إعدادات الرقابة الأبوية
export const parentalControls = pgTable("parental_controls", {
  id: uuid("id").primaryKey().defaultRandom(),
  parentId: varchar("parent_id").notNull(),
  childId: varchar("child_id").notNull(),
  dailySpendingLimit: decimal("daily_spending_limit", { precision: 10, scale: 2 }).default("0.00"),
  weeklySpendingLimit: decimal("weekly_spending_limit", { precision: 10, scale: 2 }).default("0.00"),
  monthlySpendingLimit: decimal("monthly_spending_limit", { precision: 10, scale: 2 }).default("0.00"),
  allowedCategories: jsonb("allowed_categories").default([]),
  requireApprovalForTransactions: boolean("require_approval_for_transactions").default(true),
  enableSpendingAlerts: boolean("enable_spending_alerts").default(true),
  enableWeeklyReports: boolean("enable_weekly_reports").default(true),
  enableMonthlyReports: boolean("enable_monthly_reports").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type ParentalReport = typeof parentalReports.$inferSelect;
export type InsertParentalReport = typeof parentalReports.$inferInsert;
export type AITrainingData = typeof aiTrainingData.$inferSelect;
export type InsertAITrainingData = typeof aiTrainingData.$inferInsert;
export type ParentalControls = typeof parentalControls.$inferSelect;
export type InsertParentalControls = typeof parentalControls.$inferInsert;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertSavingsGoal = z.infer<typeof insertSavingsGoalSchema>;
export type SavingsGoal = typeof savingsGoals.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;
export type EducationContent = typeof educationContent.$inferSelect;
export type UserProgress = typeof userProgress.$inferSelect;
export type Achievement = typeof achievements.$inferSelect;
export type UserAchievement = typeof userAchievements.$inferSelect;
export type AiInsight = typeof aiInsights.$inferSelect;
export type InsertAiInsight = z.infer<typeof insertAiInsightSchema>;
export type ParentalTask = typeof parentalTasks.$inferSelect;
export type InsertParentalTask = z.infer<typeof insertParentalTaskSchema>;
export type TaskProgress = typeof taskProgress.$inferSelect;
export type InsertTaskProgress = z.infer<typeof insertTaskProgressSchema>;

export const insertParentalReportSchema = createInsertSchema(parentalReports).omit({
  id: true,
  createdAt: true,
});

export const insertParentalControlsSchema = createInsertSchema(parentalControls).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// جدول محاكي الاستثمار للأطفال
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

// جدول أسعار الأسهم الافتراضية
export const stockPrices = pgTable("stock_prices", {
  id: uuid("id").primaryKey().defaultRandom(),
  symbol: varchar("symbol").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  change: decimal("change", { precision: 10, scale: 2 }).default("0.00"),
  changePercent: decimal("change_percent", { precision: 5, scale: 2 }).default("0.00"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertInvestmentSimulatorSchema = createInsertSchema(investmentSimulator).omit({
  id: true,
  createdAt: true,
  lastUpdated: true,
});

export const insertStockPricesSchema = createInsertSchema(stockPrices).omit({
  id: true,
  updatedAt: true,
});

export type InvestmentSimulator = typeof investmentSimulator.$inferSelect;
export type InsertInvestmentSimulator = z.infer<typeof insertInvestmentSimulatorSchema>;
export type StockPrice = typeof stockPrices.$inferSelect;
export type InsertStockPrice = z.infer<typeof insertStockPricesSchema>;
