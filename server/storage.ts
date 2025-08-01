import {
  users,
  transactions,
  savingsGoals,
  categories,
  achievements,
  userAchievements,
  educationContent,
  userProgress,
  aiInsights,
  parentalReports,
  aiTrainingData,
  parentalControls,
  investmentSimulator,
  stockPrices,
  parentalTasks,
  taskProgress,
  type User,
  type UpsertUser,
  type Transaction,
  type InsertTransaction,
  type SavingsGoal,
  type InsertSavingsGoal,
  type Category,
  type InsertCategory,
  type Achievement,
  type UserAchievement,
  type EducationContent,
  type UserProgress,
  type AiInsight,
  type InsertAiInsight,
  type ParentalReport,
  type InsertParentalReport,
  type AITrainingData,
  type InsertAITrainingData,
  type ParentalControls,
  type InsertParentalControls,
  type InvestmentSimulator,
  type InsertInvestmentSimulator,
  type StockPrice,
  type InsertStockPrice,
  type ParentalTask,
  type InsertParentalTask,
  type TaskProgress,
  type InsertTaskProgress,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sum, count, gte, lte } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserBalance(userId: string, amount: string): Promise<User>;
  updateUserChildBalance(userId: string, amount: string): Promise<User>;
  updateUserPoints(userId: string, points: string): Promise<User>;
  
  // Transaction operations
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransactionsByUser(userId: string, walletType?: string, limit?: number): Promise<Transaction[]>;
  getTransactionsByCategory(userId: string, categoryId: string, walletType?: string): Promise<Transaction[]>;
  getSpendingByCategory(userId: string, startDate?: Date, endDate?: Date, walletType?: string): Promise<any[]>;
  getSpendingTrends(userId: string, days: number, walletType?: string): Promise<any[]>;
  
  // Savings goals operations
  createSavingsGoal(goal: InsertSavingsGoal): Promise<SavingsGoal>;
  getSavingsGoalsByUser(userId: string, walletType?: string): Promise<SavingsGoal[]>;
  updateSavingsGoal(id: string, updates: Partial<SavingsGoal>): Promise<SavingsGoal>;
  addToSavingsGoal(goalId: string, amount: string): Promise<SavingsGoal>;
  
  // Category operations
  getCategoriesByUser(userId: string): Promise<Category[]>;
  getDefaultCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  // Achievement operations
  getAchievements(): Promise<Achievement[]>;
  getUserAchievements(userId: string): Promise<UserAchievement[]>;
  unlockAchievement(userId: string, achievementId: string): Promise<UserAchievement>;
  
  // Education operations
  getEducationContent(): Promise<EducationContent[]>;
  getUserProgress(userId: string): Promise<UserProgress[]>;
  updateProgress(userId: string, contentId: string, progress: number): Promise<UserProgress>;
  
  // AI Insights operations
  createAiInsight(insight: InsertAiInsight): Promise<AiInsight>;
  getAiInsightsByUser(userId: string, limit?: number): Promise<AiInsight[]>;
  markInsightAsRead(id: string): Promise<AiInsight>;
  
  // Parental Control operations
  createParentalControls(controls: InsertParentalControls): Promise<ParentalControls>;
  getParentalControlsByChild(childId: string): Promise<ParentalControls | undefined>;
  updateParentalControls(childId: string, updates: Partial<ParentalControls>): Promise<ParentalControls>;
  
  // Parental Report operations
  createParentalReport(report: InsertParentalReport): Promise<ParentalReport>;
  getParentalReportsByParent(parentId: string, limit?: number): Promise<ParentalReport[]>;
  getParentalReportsByChild(childId: string, limit?: number): Promise<ParentalReport[]>;
  generateChildWeeklyReport(childId: string): Promise<any>;
  generateChildMonthlyReport(childId: string): Promise<any>;
  
  // Child user operations
  getChildrenByParent(parentId: string): Promise<User[]>;
  createChildUser(childData: any): Promise<User>;
  
  // Investment Simulator operations
  getStockPrices(): Promise<StockPrice[]>;
  updateStockPrice(symbol: string, price: number, change: number, changePercent: number): Promise<StockPrice>;
  getUserInvestments(userId: string): Promise<InvestmentSimulator[]>;
  createInvestment(investment: InsertInvestmentSimulator): Promise<InvestmentSimulator>;
  updateInvestment(userId: string, symbol: string, updates: Partial<InvestmentSimulator>): Promise<InvestmentSimulator>;
  
  // Parental Tasks operations
  createParentalTask(task: InsertParentalTask): Promise<ParentalTask>;
  getParentalTasksByParent(parentId: string): Promise<ParentalTask[]>;
  getParentalTasksByChild(childId: string): Promise<ParentalTask[]>;
  updateParentalTask(taskId: string, updates: Partial<ParentalTask>): Promise<ParentalTask>;
  completeTask(taskId: string, childId: string, notes?: string): Promise<TaskProgress>;
  approveTaskCompletion(progressId: string): Promise<TaskProgress>;
}

export class DatabaseStorage implements IStorage {
  
  // Parental Control operations
  async createParentalControls(controls: InsertParentalControls): Promise<ParentalControls> {
    const [newControls] = await db
      .insert(parentalControls)
      .values(controls)
      .returning();
    return newControls;
  }

  async getParentalControlsByChild(childId: string): Promise<ParentalControls | undefined> {
    const [controls] = await db
      .select()
      .from(parentalControls)
      .where(eq(parentalControls.childId, childId));
    return controls;
  }

  async updateParentalControls(childId: string, updates: Partial<ParentalControls>): Promise<ParentalControls> {
    const [updatedControls] = await db
      .update(parentalControls)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(parentalControls.childId, childId))
      .returning();
    return updatedControls;
  }

  // Parental Report operations
  async createParentalReport(report: InsertParentalReport): Promise<ParentalReport> {
    const [newReport] = await db
      .insert(parentalReports)
      .values(report)
      .returning();
    return newReport;
  }

  async getParentalReportsByParent(parentId: string, limit = 20): Promise<ParentalReport[]> {
    return await db
      .select()
      .from(parentalReports)
      .where(eq(parentalReports.parentId, parentId))
      .orderBy(desc(parentalReports.createdAt))
      .limit(limit);
  }

  async getParentalReportsByChild(childId: string, limit = 20): Promise<ParentalReport[]> {
    return await db
      .select()
      .from(parentalReports)
      .where(eq(parentalReports.childId, childId))
      .orderBy(desc(parentalReports.createdAt))
      .limit(limit);
  }

  async generateChildWeeklyReport(childId: string): Promise<any> {
    const startOfWeek = new Date();
    startOfWeek.setDate(startOfWeek.getDate() - 7);
    
    // Get child's transactions for the week
    const weeklyTransactions = await db
      .select()
      .from(transactions)
      .where(and(
        eq(transactions.userId, childId),
        gte(transactions.createdAt, startOfWeek)
      ));

    const totalIncome = weeklyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const totalExpenses = weeklyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const totalSavings = totalIncome - totalExpenses;

    // Get goals achieved this week
    const goalsAchieved = await db
      .select()
      .from(savingsGoals)
      .where(and(
        eq(savingsGoals.userId, childId),
        eq(savingsGoals.isCompleted, true),
        gte(savingsGoals.updatedAt, startOfWeek)
      ));

    // Get spending by category
    const spendingByCategory = await this.getSpendingByCategory(childId, startOfWeek, new Date(), 'child');

    return {
      period: 'الأسبوع الماضي',
      totalIncome,
      totalExpenses,
      totalSavings,
      savingsRate: totalIncome > 0 ? (totalSavings / totalIncome) * 100 : 0,
      goalsAchieved: goalsAchieved.length,
      spendingByCategory,
      transactionCount: weeklyTransactions.length
    };
  }

  async generateChildMonthlyReport(childId: string): Promise<any> {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setMonth(startOfMonth.getMonth() - 1);
    
    const endOfMonth = new Date(startOfMonth);
    endOfMonth.setMonth(endOfMonth.getMonth() + 1);
    endOfMonth.setDate(0);
    
    // Get child's transactions for the month
    const monthlyTransactions = await db
      .select()
      .from(transactions)
      .where(and(
        eq(transactions.userId, childId),
        gte(transactions.createdAt, startOfMonth),
        lte(transactions.createdAt, endOfMonth)
      ));

    const totalIncome = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const totalExpenses = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const totalSavings = totalIncome - totalExpenses;

    // Get goals completed this month
    const goalsCompleted = await db
      .select()
      .from(savingsGoals)
      .where(and(
        eq(savingsGoals.userId, childId),
        eq(savingsGoals.isCompleted, true),
        gte(savingsGoals.updatedAt, startOfMonth),
        lte(savingsGoals.updatedAt, endOfMonth)
      ));

    // Get achievements unlocked this month
    const achievements = await db
      .select()
      .from(userAchievements)
      .where(and(
        eq(userAchievements.userId, childId),
        gte(userAchievements.unlockedAt, startOfMonth),
        lte(userAchievements.unlockedAt, endOfMonth)
      ));

    // Get spending by category
    const spendingByCategory = await this.getSpendingByCategory(childId, startOfMonth, endOfMonth, 'child');

    return {
      period: startOfMonth.toLocaleDateString('ar-SA', { month: 'long', year: 'numeric' }),
      totalIncome,
      totalExpenses,
      totalSavings,
      savingsRate: totalIncome > 0 ? (totalSavings / totalIncome) * 100 : 0,
      goalsCompleted: goalsCompleted.length,
      achievementsUnlocked: achievements.length,
      spendingByCategory,
      transactionCount: monthlyTransactions.length
    };
  }

  // AI Training Data operations
  async addAITrainingData(data: InsertAITrainingData): Promise<AITrainingData> {
    const [newData] = await db
      .insert(aiTrainingData)
      .values(data)
      .returning();
    return newData;
  }

  async getAITrainingDataByUser(userId: string, category?: string): Promise<AITrainingData[]> {
    let query = db
      .select()
      .from(aiTrainingData)
      .where(eq(aiTrainingData.userId, userId));
    
    if (category) {
      query = db
        .select()
        .from(aiTrainingData)
        .where(and(
          eq(aiTrainingData.userId, userId),
          eq(aiTrainingData.category, category as any)
        ));
    }
    
    return await query.orderBy(desc(aiTrainingData.createdAt));
  }

  async updateAITrainingDataFeedback(id: string, feedback: "positive" | "negative" | "neutral"): Promise<AITrainingData> {
    const [updatedData] = await db
      .update(aiTrainingData)
      .set({ feedback })
      .where(eq(aiTrainingData.id, id))
      .returning();
    return updatedData;
  }

  // Child user operations
  async getChildrenByParent(parentId: string): Promise<User[]> {
    return await db
      .select()
      .from(users)
      .where(eq(users.parentId, parentId))
      .orderBy(users.firstName);
  }

  async createChildUser(childData: UpsertUser): Promise<User> {
    const [newChild] = await db
      .insert(users)
      .values({
        ...childData,
        isChild: true
      })
      .returning();
    return newChild;
  }
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserBalance(userId: string, amount: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ balance: amount, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async updateUserChildBalance(userId: string, amount: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ childBalance: amount, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }



  async updateUserPoints(userId: string, points: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ points: parseInt(points), updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning(); 
    return user;
  }

  // Transaction operations
  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const [newTransaction] = await db
      .insert(transactions)
      .values(transaction)
      .returning();
    return newTransaction;
  }

  async getTransactionsByUser(userId: string, walletType = "adult", limit = 50): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(and(
        eq(transactions.userId, userId),
        eq(transactions.walletType, walletType)
      ))
      .orderBy(desc(transactions.createdAt))
      .limit(limit);
  }

  async getTransactionsByCategory(userId: string, categoryId: string): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(and(
        eq(transactions.userId, userId),
        eq(transactions.categoryId, categoryId)
      ))
      .orderBy(desc(transactions.createdAt));
  }

  async getSpendingByCategory(userId: string, startDate?: Date, endDate?: Date, walletType = "adult"): Promise<any[]> {
    let conditions = [
      eq(transactions.userId, userId),
      eq(transactions.walletType, walletType)
    ];
    
    if (startDate) {
      conditions.push(gte(transactions.createdAt, startDate));
    }

    if (endDate) {
      conditions.push(lte(transactions.createdAt, endDate));
    }
    
    const query = db
      .select({
        categoryId: transactions.categoryId,
        total: sum(transactions.amount),
        count: count(transactions.id),
      })
      .from(transactions)
      .where(and(...conditions));

    return await query.groupBy(transactions.categoryId);
  }

  async getSpendingTrends(userId: string, days: number, walletType = "adult"): Promise<any[]> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return await db
      .select({
        date: transactions.createdAt,
        amount: transactions.amount,
        type: transactions.type,
      })
      .from(transactions)
      .where(and(
        eq(transactions.userId, userId),
        eq(transactions.walletType, walletType),
        gte(transactions.createdAt, startDate)
      ))
      .orderBy(transactions.createdAt);
  }

  // Savings goals operations
  async createSavingsGoal(goal: InsertSavingsGoal): Promise<SavingsGoal> {
    const [newGoal] = await db
      .insert(savingsGoals)
      .values(goal)
      .returning();
    return newGoal;
  }

  async getSavingsGoalsByUser(userId: string, walletType = "adult"): Promise<SavingsGoal[]> {
    return await db
      .select()
      .from(savingsGoals)
      .where(and(
        eq(savingsGoals.userId, userId),
        eq(savingsGoals.walletType, walletType)
      ))
      .orderBy(desc(savingsGoals.createdAt));
  }

  async updateSavingsGoal(id: string, updates: Partial<SavingsGoal>): Promise<SavingsGoal> {
    const [updatedGoal] = await db
      .update(savingsGoals)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(savingsGoals.id, id))
      .returning();
    return updatedGoal;
  }

  async addToSavingsGoal(goalId: string, amount: string): Promise<SavingsGoal> {
    const [goal] = await db
      .select()
      .from(savingsGoals)
      .where(eq(savingsGoals.id, goalId));

    if (!goal) {
      throw new Error("Savings goal not found");
    }

    const newAmount = (parseFloat(goal.currentAmount || "0") + parseFloat(amount)).toString();
    
    return await this.updateSavingsGoal(goalId, {
      currentAmount: newAmount,
      isCompleted: parseFloat(newAmount) >= parseFloat(goal.targetAmount || "0"),
    });
  }

  // Category operations
  async getCategoriesByUser(userId: string): Promise<Category[]> {
    return await db
      .select()
      .from(categories)
      .where(eq(categories.userId, userId))
      .orderBy(categories.name);
  }

  async getDefaultCategories(): Promise<Category[]> {
    return await db
      .select()
      .from(categories)
      .where(eq(categories.isDefault, true))
      .orderBy(categories.nameAr);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db
      .insert(categories)
      .values(category)
      .returning();
    return newCategory;
  }

  // Achievement operations
  async getAchievements(): Promise<Achievement[]> {
    return await db
      .select()
      .from(achievements)
      .where(eq(achievements.isDefault, true))
      .orderBy(achievements.points);
  }

  async getUserAchievements(userId: string): Promise<UserAchievement[]> {
    return await db
      .select()
      .from(userAchievements)
      .where(eq(userAchievements.userId, userId))
      .orderBy(desc(userAchievements.unlockedAt));
  }

  async unlockAchievement(userId: string, achievementId: string): Promise<UserAchievement> {
    const [achievement] = await db
      .insert(userAchievements)
      .values({
        userId,
        achievementId,
      })
      .returning();
    return achievement;
  }

  // Education operations
  async getEducationContent(): Promise<EducationContent[]> {
    return await db
      .select()
      .from(educationContent)
      .where(eq(educationContent.isPublished, true))
      .orderBy(educationContent.difficulty, educationContent.title);
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return await db
      .select()
      .from(userProgress)
      .where(eq(userProgress.userId, userId))
      .orderBy(desc(userProgress.lastAccessedAt));
  }

  async updateProgress(userId: string, contentId: string, progress: number): Promise<UserProgress> {
    const [existingProgress] = await db
      .select()
      .from(userProgress)
      .where(and(
        eq(userProgress.userId, userId),
        eq(userProgress.contentId, contentId)
      ));

    if (existingProgress) {
      const [updated] = await db
        .update(userProgress)
        .set({
          progress,
          isCompleted: progress >= 100,
          lastAccessedAt: new Date(),
        })
        .where(eq(userProgress.id, existingProgress.id))
        .returning();
      return updated;
    } else {
      const [newProgress] = await db
        .insert(userProgress)
        .values({
          userId,
          contentId,
          progress,
          isCompleted: progress >= 100,
        })
        .returning();
      return newProgress;
    }
  }

  // AI Insights operations
  async createAiInsight(insight: InsertAiInsight): Promise<AiInsight> {
    const [newInsight] = await db
      .insert(aiInsights)
      .values(insight)
      .returning();
    return newInsight;
  }

  async getAiInsightsByUser(userId: string, limit = 10): Promise<AiInsight[]> {
    return await db
      .select()
      .from(aiInsights)
      .where(eq(aiInsights.userId, userId))
      .orderBy(desc(aiInsights.createdAt))
      .limit(limit);
  }

  async markInsightAsRead(id: string): Promise<AiInsight> {
    const [insight] = await db
      .update(aiInsights)
      .set({ isRead: true })
      .where(eq(aiInsights.id, id))
      .returning();
    return insight;
  }

  // Investment Simulator operations
  async getStockPrices(): Promise<StockPrice[]> {
    const prices = await db
      .select()
      .from(stockPrices)
      .orderBy(stockPrices.symbol);
    
    // If no prices exist, initialize with default values
    if (prices.length === 0) {
      const defaultPrices = [
        { symbol: 'ARAMCO', price: '35.40', change: '0.50', changePercent: '1.43' },
        { symbol: 'ALINMA', price: '28.75', change: '-0.25', changePercent: '-0.86' },
        { symbol: 'SABIC', price: '89.60', change: '1.20', changePercent: '1.36' }
      ];
      
      for (const price of defaultPrices) {
        await db.insert(stockPrices).values(price);
      }
      
      return await db.select().from(stockPrices).orderBy(stockPrices.symbol);
    }
    
    return prices;
  }

  async updateStockPrice(symbol: string, price: number, change: number, changePercent: number): Promise<StockPrice> {
    const [updated] = await db
      .update(stockPrices)
      .set({ 
        price: price.toString(), 
        change: change.toString(), 
        changePercent: changePercent.toString(),
        updatedAt: new Date()
      })
      .where(eq(stockPrices.symbol, symbol))
      .returning();
    return updated;
  }

  async getUserInvestments(userId: string): Promise<InvestmentSimulator[]> {
    return await db
      .select()
      .from(investmentSimulator)
      .where(eq(investmentSimulator.userId, userId))
      .orderBy(investmentSimulator.symbol);
  }

  async createInvestment(investment: InsertInvestmentSimulator): Promise<InvestmentSimulator> {
    // Check if user already has investment in this stock
    const existing = await db
      .select()
      .from(investmentSimulator)
      .where(and(
        eq(investmentSimulator.userId, investment.userId),
        eq(investmentSimulator.symbol, investment.symbol)
      ));

    if (existing.length > 0) {
      // Update existing investment
      const newShares = (existing[0].shares || 0) + (investment.shares || 0);
      const newTotalInvested = parseFloat(existing[0].totalInvested || "0") + parseFloat(investment.totalInvested || "0");
      
      const [updated] = await db
        .update(investmentSimulator)
        .set({
          shares: newShares,
          totalInvested: newTotalInvested.toString(),
          lastUpdated: new Date()
        })
        .where(eq(investmentSimulator.id, existing[0].id))
        .returning();
      return updated;
    } else {
      // Create new investment
      const [newInvestment] = await db
        .insert(investmentSimulator)
        .values(investment)
        .returning();
      return newInvestment;
    }
  }

  async updateInvestment(userId: string, symbol: string, updates: Partial<InvestmentSimulator>): Promise<InvestmentSimulator> {
    const [updated] = await db
      .update(investmentSimulator)
      .set({ ...updates, lastUpdated: new Date() })
      .where(and(
        eq(investmentSimulator.userId, userId),
        eq(investmentSimulator.symbol, symbol)
      ))
      .returning();
    return updated;
  }

  // Parental Tasks operations
  async createParentalTask(task: InsertParentalTask): Promise<ParentalTask> {
    const [newTask] = await db
      .insert(parentalTasks)
      .values(task)
      .returning();
    return newTask;
  }

  async getParentalTasksByParent(parentId: string): Promise<ParentalTask[]> {
    return await db
      .select()
      .from(parentalTasks)
      .where(eq(parentalTasks.parentId, parentId))
      .orderBy(desc(parentalTasks.createdAt));
  }

  async getParentalTasksByChild(childId: string): Promise<ParentalTask[]> {
    console.log('getParentalTasksByChild called with childId:', childId);
    try {
      // Use simple sql query instead of parameterized since Neon has issues with it
      const query = `
        SELECT 
          id,
          parent_id,
          child_id,
          title,
          title_ar,
          description,
          description_ar,
          reward_amount,
          required_count,
          current_count,
          is_completed,
          is_reward_paid,
          emoji,
          due_date,
          completed_at,
          created_at,
          updated_at
        FROM parental_tasks 
        WHERE child_id = '${childId}'
        ORDER BY created_at DESC
      `;
      
      const result = await db.execute(query);
      console.log('Query result rows count:', result.rows.length);
      console.log('Sample row:', result.rows[0]);
      
      // Format the response to match frontend expectations
      return result.rows.map((row: any) => ({
        id: row.id,
        parentId: row.parent_id,
        childId: row.child_id,
        title: row.title,
        titleAr: row.title_ar,
        description: row.description,
        descriptionAr: row.description_ar,
        rewardAmount: parseFloat(row.reward_amount),
        requiredCount: row.required_count,
        currentCount: row.current_count,
        isCompleted: row.is_completed,
        isRewardPaid: row.is_reward_paid,
        emoji: row.emoji,
        dueDate: row.due_date,
        completedAt: row.completed_at,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      })) as ParentalTask[];
    } catch (error) {
      console.error('Error in getParentalTasksByChild:', error);
      console.error('Query was:', query);
      return [];
    }
  }

  async updateParentalTask(taskId: string, updates: Partial<ParentalTask>): Promise<ParentalTask> {
    const [updated] = await db
      .update(parentalTasks)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(parentalTasks.id, taskId))
      .returning();
    return updated;
  }

  async completeTask(taskId: string, childId: string, notes?: string): Promise<TaskProgress> {
    // Record the task completion
    const [progress] = await db
      .insert(taskProgress)
      .values({
        taskId,
        childId,
        notes,
        notesAr: notes,
        parentApproved: false
      })
      .returning();

    // Update task current count
    const [task] = await db
      .select()
      .from(parentalTasks)
      .where(eq(parentalTasks.id, taskId));

    if (task) {
      const newCurrentCount = task.currentCount + 1;
      const isCompleted = newCurrentCount >= task.requiredCount;
      
      await db
        .update(parentalTasks)
        .set({
          currentCount: newCurrentCount,
          isCompleted,
          completedAt: isCompleted ? new Date() : null,
          updatedAt: new Date()
        })
        .where(eq(parentalTasks.id, taskId));

      // If task is completed, add reward to child's balance
      if (isCompleted && !task.isRewardPaid) {
        await this.updateUserChildBalance(childId, task.rewardAmount);
        await db
          .update(parentalTasks)
          .set({ isRewardPaid: true })
          .where(eq(parentalTasks.id, taskId));
      }
    }

    return progress;
  }

  async approveTaskCompletion(progressId: string): Promise<TaskProgress> {
    const [updated] = await db
      .update(taskProgress)
      .set({ 
        parentApproved: true,
        approvedAt: new Date()
      })
      .where(eq(taskProgress.id, progressId))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
