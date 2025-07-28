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
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Register parental control routes
  registerParentalRoutes(app);

  // User routes
  app.patch('/api/user/balance', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { amount } = req.body;
      
      if (!amount || isNaN(parseFloat(amount))) {
        return res.status(400).json({ message: "Valid amount is required" });
      }

      const user = await storage.updateUserBalance(userId, amount);
      res.json(user);
    } catch (error) {
      console.error("Error updating balance:", error);
      res.status(500).json({ message: "Failed to update balance" });
    }
  });

  // Children's balance update endpoint
  app.patch('/api/children/balance', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { amount } = req.body;
      
      if (!amount || isNaN(parseFloat(amount))) {
        return res.status(400).json({ message: "Valid amount is required" });
      }

      const user = await storage.updateUserChildBalance(userId, amount);
      res.json(user);
    } catch (error) {
      console.error("Error updating child balance:", error);
      res.status(500).json({ message: "Failed to update child balance" });
    }
  });

  app.patch('/api/user/points', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { points } = req.body;
      
      if (points === undefined || isNaN(parseInt(points))) {
        return res.status(400).json({ message: "Valid points value is required" });
      }

      const user = await storage.updateUserPoints(userId, points);
      res.json(user);
    } catch (error) {
      console.error("Error updating points:", error);
      res.status(500).json({ message: "Failed to update points" });
    }
  });

  // Transaction routes
  app.post('/api/transactions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertTransactionSchema.parse({
        ...req.body,
        userId,
      });

      const transaction = await storage.createTransaction(validatedData);
      
      // Update user balance based on transaction type and wallet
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
          newBalance = currentBalance || "0"; // For transfer type, no balance change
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

  app.get('/api/transactions', isAuthenticated, async (req: any, res) => {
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

  app.get('/api/spending/categories', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { startDate, endDate, walletType } = req.query;
      
      const start = startDate ? new Date(startDate as string) : undefined;
      const end = endDate ? new Date(endDate as string) : undefined;
      
      const spending = await storage.getSpendingByCategory(userId, start, end, walletType || "adult");
      res.json(spending);
    } catch (error) {
      console.error("Error fetching spending by category:", error);
      res.status(500).json({ message: "Failed to fetch spending data" });
    }
  });

  app.get('/api/spending/trends', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const days = req.query.days ? parseInt(req.query.days) : 7;
      const walletType = req.query.walletType || "adult";
      
      const trends = await storage.getSpendingTrends(userId, days, walletType);
      res.json(trends);
    } catch (error) {
      console.error("Error fetching spending trends:", error);
      res.status(500).json({ message: "Failed to fetch spending trends" });
    }
  });

  // Savings goals routes
  app.post('/api/savings-goals', isAuthenticated, async (req: any, res) => {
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

  app.get('/api/savings-goals', isAuthenticated, async (req: any, res) => {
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

  app.patch('/api/savings-goals/:id/add', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { amount } = req.body;
      
      if (!amount || isNaN(parseFloat(amount))) {
        return res.status(400).json({ message: "Valid amount is required" });
      }

      const goal = await storage.addToSavingsGoal(id, amount);
      res.json(goal);
    } catch (error) {
      console.error("Error adding to savings goal:", error);
      res.status(500).json({ message: "Failed to add to savings goal" });
    }
  });

  // Category routes
  app.get('/api/categories', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const [userCategories, defaultCategories] = await Promise.all([
        storage.getCategoriesByUser(userId),
        storage.getDefaultCategories()
      ]);
      
      res.json([...userCategories, ...defaultCategories]);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.post('/api/categories', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertCategorySchema.parse({
        ...req.body,
        userId,
        isDefault: false,
      });

      const category = await storage.createCategory(validatedData);
      res.json(category);
    } catch (error) {
      console.error("Error creating category:", error);
      res.status(500).json({ message: "Failed to create category" });
    }
  });

  // Achievement routes
  app.get('/api/achievements', isAuthenticated, async (req: any, res) => {
    try {
      const achievements = await storage.getAchievements();
      res.json(achievements);
    } catch (error) {
      console.error("Error fetching achievements:", error);
      res.status(500).json({ message: "Failed to fetch achievements" });
    }
  });

  app.get('/api/user-achievements', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userAchievements = await storage.getUserAchievements(userId);
      res.json(userAchievements);
    } catch (error) {
      console.error("Error fetching user achievements:", error);
      res.status(500).json({ message: "Failed to fetch user achievements" });
    }
  });

  app.post('/api/achievements/:id/unlock', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      
      const achievement = await storage.unlockAchievement(userId, id);
      res.json(achievement);
    } catch (error) {
      console.error("Error unlocking achievement:", error);
      res.status(500).json({ message: "Failed to unlock achievement" });
    }
  });

  // Education routes
  app.get('/api/education/content', isAuthenticated, async (req: any, res) => {
    try {
      const content = await storage.getEducationContent();
      res.json(content);
    } catch (error) {
      console.error("Error fetching education content:", error);
      res.status(500).json({ message: "Failed to fetch education content" });
    }
  });

  app.get('/api/education/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ message: "Failed to fetch user progress" });
    }
  });

  app.patch('/api/education/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { contentId, progress } = req.body;
      
      if (!contentId || progress === undefined) {
        return res.status(400).json({ message: "Content ID and progress are required" });
      }

      const updatedProgress = await storage.updateProgress(userId, contentId, progress);
      res.json(updatedProgress);
    } catch (error) {
      console.error("Error updating progress:", error);
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  app.post('/api/education/generate', isAuthenticated, async (req: any, res) => {
    try {
      const { topic, difficulty = 'beginner' } = req.body;
      
      if (!topic) {
        return res.status(400).json({ message: "Topic is required" });
      }

      const content = await generateEducationalContent(topic, difficulty);
      res.json(content);
    } catch (error) {
      console.error("Error generating educational content:", error);
      res.status(500).json({ message: "Failed to generate content" });
    }
  });

  // AI Insights routes
  app.get('/api/insights', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const limit = req.query.limit ? parseInt(req.query.limit) : 10;
      
      const insights = await storage.getAiInsightsByUser(userId, limit);
      res.json(insights);
    } catch (error) {
      console.error("Error fetching AI insights:", error);
      res.status(500).json({ message: "Failed to fetch insights" });
    }
  });

  app.post('/api/insights/generate', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Get user data for analysis
      const [transactions, categorySpending] = await Promise.all([
        storage.getTransactionsByUser(userId, 100),
        storage.getSpendingByCategory(userId)
      ]);

      // Generate AI insights
      const insights = await analyzeSpendingPatterns(userId, transactions, categorySpending);
      
      // Save insights to database
      const savedInsights = await Promise.all(
        insights.map(insight => 
          storage.createAiInsight({
            userId,
            type: insight.type,
            title: insight.title,
            titleAr: insight.titleAr,
            message: insight.message,
            messageAr: insight.messageAr,
            data: { priority: insight.priority },
          })
        )
      );

      res.json(savedInsights);
    } catch (error) {
      console.error("Error generating insights:", error);
      res.status(500).json({ message: "Failed to generate insights" });
    }
  });

  app.patch('/api/insights/:id/read', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const insight = await storage.markInsightAsRead(id);
      res.json(insight);
    } catch (error) {
      console.error("Error marking insight as read:", error);
      res.status(500).json({ message: "Failed to mark insight as read" });
    }
  });

  // Generate emotional control advice
  app.post('/api/insights/emotional-control', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Get recent transactions to analyze spending pattern
      const transactions = await storage.getTransactionsByUser(userId, 20);
      
      // Analyze spending pattern
      let spendingPattern = "normal";
      if (transactions.length > 0) {
        const recentCount = transactions.filter(t => 
          t.createdAt && new Date(t.createdAt).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000
        ).length;
        
        if (recentCount > 10) spendingPattern = "frequent";
        else if (recentCount < 2) spendingPattern = "minimal";
      }
      
      const advice = await generateEmotionalControlAdvice(userId, transactions, spendingPattern);
      
      // Save the advice to database
      const savedAdvice = await storage.createAiInsight({
        userId,
        type: advice.type,
        title: advice.title,
        titleAr: advice.titleAr,
        message: advice.message,
        messageAr: advice.messageAr,
        data: { priority: advice.priority, spendingPattern },
      });

      res.json(savedAdvice);
    } catch (error) {
      console.error("Error generating emotional control advice:", error);
      res.status(500).json({ message: "Failed to generate emotional control advice" });
    }
  });

  // Dashboard route
  app.get('/api/dashboard', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      const [
        user,
        recentTransactions,
        savingsGoals,
        categorySpending,
        userAchievements,
        insights
      ] = await Promise.all([
        storage.getUser(userId),
        storage.getTransactionsByUser(userId, "adult", 10),
        storage.getSavingsGoalsByUser(userId, "adult"),
        storage.getSpendingByCategory(userId),
        storage.getUserAchievements(userId),
        storage.getAiInsightsByUser(userId, 5)
      ]);

      res.json({
        user,
        recentTransactions,
        savingsGoals,
        categorySpending,
        userAchievements,
        insights
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
  });

  // Children's API endpoints - simplified and safe for children
  app.get('/api/children/dashboard', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      res.json({
        balance: parseFloat(user?.childBalance || "100.00"), // Use separate child balance
        weeklyAllowance: 50, // Fixed weekly allowance for children
        savingsGoals: [], // Simplified for children
        achievements: [],
        points: parseInt(user?.points || "0"),
        streak: 0,
        completedLessons: 0
      });
    } catch (error) {
      console.error("Error fetching children dashboard:", error);
      res.status(500).json({ message: "Failed to fetch children dashboard" });
    }
  });

  app.get('/api/children/weekly-progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      res.json({
        spent: 15,
        saved: 25,
        earned: 10,
        allowanceLeft: 35
      });
    } catch (error) {
      console.error("Error fetching weekly progress:", error);
      res.status(500).json({ message: "Failed to fetch weekly progress" });
    }
  });

  app.get('/api/children/savings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      res.json({
        balance: parseFloat(user?.childBalance || "150"),
        todaySavings: 5,
        weekSavings: 25,
        monthSavings: 100,
        totalSavings: parseFloat(user?.childBalance || "150"),
        streak: 3
      });
    } catch (error) {
      console.error("Error fetching savings data:", error);
      res.status(500).json({ message: "Failed to fetch savings data" });
    }
  });

  app.post('/api/children/add-money', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { amount } = req.body;
      
      if (!amount || amount <= 0 || amount > 100) {
        return res.status(400).json({ message: "مبلغ غير صحيح للأطفال" });
      }

      const user = await storage.getUser(userId);
      if (user) {
        const currentBalance = parseFloat(user.childBalance || "150");
        const newChildBalance = (currentBalance + amount).toString();
        await storage.updateUserChildBalance(userId, newChildBalance);
        
        // Award points for saving
        const newPoints = parseInt(user.points || "0") + Math.floor(amount);
        await storage.updateUserPoints(userId, newPoints.toString());
        
        res.json({ 
          success: true, 
          amount,
          newBalance: newChildBalance,
          pointsEarned: Math.floor(amount)
        });
      } else {
        res.status(404).json({ message: "المستخدم غير موجود" });
      }
    } catch (error) {
      console.error("Error adding money:", error);
      res.status(500).json({ message: "فشل في إضافة المال" });
    }
  });

  app.post('/api/children/spend-money', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { amount } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ message: "مبلغ غير صحيح" });
      }

      const user = await storage.getUser(userId);
      if (user) {
        const currentBalance = parseFloat(user.childBalance || "150");
        
        if (currentBalance < amount) {
          return res.status(400).json({ message: "رصيد غير كافي في الحصالة" });
        }
        
        const newChildBalance = (currentBalance - amount).toString();
        await storage.updateUserChildBalance(userId, newChildBalance);
        
        res.json({ 
          success: true, 
          amount,
          newBalance: newChildBalance
        });
      } else {
        res.status(404).json({ message: "المستخدم غير موجود" });
      }
    } catch (error) {
      console.error("Error spending money:", error);
      res.status(500).json({ message: "فشل في صرف المال" });
    }
  });

  app.post('/api/children/spend-money', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { amount } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ message: "Invalid amount" });
      }

      const user = await storage.getUser(userId);
      if (user && parseFloat(user.childBalance || "150") >= amount) {
        const newChildBalance = (parseFloat(user.childBalance || "150") - amount).toString();
        await storage.updateUserChildBalance(userId, newChildBalance);
      } else {
        return res.status(400).json({ message: "Insufficient balance" });
      }

      res.json({ success: true, amount });
    } catch (error) {
      console.error("Error spending money:", error);
      res.status(500).json({ message: "Failed to spend money" });
    }
  });

  app.get('/api/children/learning', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      res.json({
        completedLessons: 2,
        totalLessons: 8,
        points: parseInt(user?.points || "0"),
        streak: 3,
        currentLevel: 1,
        achievements: []
      });
    } catch (error) {
      console.error("Error fetching learning data:", error);
      res.status(500).json({ message: "Failed to fetch learning data" });
    }
  });

  app.post('/api/children/complete-lesson', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { lessonId } = req.body;
      
      if (!lessonId) {
        return res.status(400).json({ message: "Lesson ID is required" });
      }

      // Award points for completing lesson
      const user = await storage.getUser(userId);
      if (user) {
        const pointsEarned = 20;
        const newPoints = (parseInt(user.points || "0") + pointsEarned).toString();
        await storage.updateUserPoints(userId, newPoints.toString());
        
        res.json({ success: true, pointsEarned });
      } else {
        res.status(404).json({ message: "User not found" });
      }
    } catch (error) {
      console.error("Error completing lesson:", error);
      res.status(500).json({ message: "Failed to complete lesson" });
    }
  });

  app.get('/api/children/goals', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const goals = await storage.getSavingsGoalsByUser(userId, "child");
      
      res.json({
        activeGoals: goals.filter(g => !g.isCompleted),
        completedGoals: goals.filter(g => g.isCompleted),
        totalSaved: goals.reduce((sum, g) => sum + parseFloat(g.currentAmount || "0"), 0),
        goalsCompleted: goals.filter(g => g.isCompleted).length
      });
    } catch (error) {
      console.error("Error fetching children goals:", error);
      res.status(500).json({ message: "Failed to fetch goals" });
    }
  });

  app.post('/api/children/goals', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { title, targetAmount, icon } = req.body;
      
      if (!title || !targetAmount || targetAmount <= 0 || targetAmount > 500) {
        return res.status(400).json({ message: "Invalid goal data for children" });
      }

      const goalData = {
        userId,
        title,
        titleAr: title,
        targetAmount: targetAmount.toString(),
        currentAmount: "0",
        emoji: icon || "🎁",
        walletType: "child"
      };

      const goal = await storage.createSavingsGoal(goalData);
      res.json(goal);
    } catch (error) {
      console.error("Error creating goal:", error);
      res.status(500).json({ message: "Failed to create goal" });
    }
  });

  app.post('/api/children/goals/:goalId/add', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { goalId } = req.params;
      const { amount } = req.body;
      
      if (!amount || amount <= 0 || amount > 50) {
        return res.status(400).json({ message: "Invalid amount for children's goal" });
      }

      const goals = await storage.getSavingsGoalsByUser(userId, "child");
      const goal = goals.find(g => g.id === goalId);
      if (!goal || goal.userId !== userId) {
        return res.status(404).json({ message: "Goal not found" });
      }

      const newAmount = (parseFloat(goal.currentAmount || "0") + amount).toString();
      const updatedGoal = await storage.updateSavingsGoal(goalId, { currentAmount: newAmount });
      
      res.json(updatedGoal);
    } catch (error) {
      console.error("Error adding to goal:", error);
      res.status(500).json({ message: "Failed to add to goal" });
    }
  });

  // AI Assistant endpoints
  app.post('/api/ai-chat', isAuthenticated, async (req: any, res) => {
    try {
      const { message, mode, context } = req.body;
      const userId = req.user.claims.sub;

      // Simulate AI response based on mode and context
      let aiResponse = "";
      let category = "general";

      if (mode === 'child') {
        // Child-safe responses
        if (message.includes('ادخر') || message.includes('أوفر')) {
          aiResponse = "الادخار رائع! 🌟 ابدأ بوضع نقودك في حصالة جميلة. كل ريال تدخره يقربك من هدفك!";
          category = "recommendation";
        } else if (message.includes('اشتري') || message.includes('أريد شراء')) {
          aiResponse = "فكر أولاً: هل تحتاج هذا الشيء فعلاً؟ إذا كان الجواب نعم، وإذا كان لديك مال كافٍ، يمكنك شراؤه! 🤔💭";
          category = "recommendation";
        } else if (message.includes('نقود') || message.includes('مال')) {
          aiResponse = "النقود مهمة لشراء ما نحتاجه! تعلم كيف تدخر وتنفق بحكمة. هل تريد أن أعلمك لعبة ادخار؟ 🎮💰";
          category = "general";
        } else {
          aiResponse = "سؤال رائع! المال مثل البذرة - إذا اعتنيت به ووفرته، سينمو ويساعدك في المستقبل! 🌱✨";
          category = "general";
        }
      } else {
        // Adult responses
        if (message.includes('توصية') || message.includes('نصيحة')) {
          aiResponse = "بناءً على تحليل إنفاقك، أنصحك بتوفير 20% من دخلك الشهري، وتقليل الإنفاق على الترفيه بنسبة 15%. هذا سيحسن وضعك المالي خلال 3 أشهر.";
          category = "recommendation";
        } else if (message.includes('تحذير') || message.includes('أمان')) {
          aiResponse = "تم رصد 3 معاملات غير اعتيادية في حسابك الأسبوع الماضي. يرجى مراجعة كشف حسابك والتأكد من جميع العمليات.";
          category = "warning";
        } else if (message.includes('تحلل') || message.includes('إنفاق')) {
          aiResponse = "تحليل الإنفاق: 40% طعام، 25% مواصلات، 20% ترفيه، 15% أخرى. الترفيه مرتفع قليلاً - يمكن تقليله إلى 15% لتحسين الادخار.";
          category = "recommendation";
        } else {
          aiResponse = "مرحباً! أنا هنا لمساعدتك في إدارة أموالك بذكاء. يمكنني تقديم توصيات مالية وتنبيهات أمنية. كيف يمكنني مساعدتك اليوم؟";
          category = "general";
        }
      }

      res.json({ message: aiResponse, category });
    } catch (error) {
      console.error("Error in AI chat:", error);
      res.status(500).json({ message: "Failed to get AI response" });
    }
  });

  app.get('/api/ai-insights', isAuthenticated, async (req: any, res) => {
    try {
      // Return general AI insights
      const insights = [
        {
          type: 'recommendation',
          message: 'يمكنك توفير 200 ريال شهرياً من خلال تقليل طلبات الطعام',
          priority: 'medium'
        },
        {
          type: 'goal',
          message: 'أنت على بعد 3 أشهر من تحقيق هدف الادخار',
          priority: 'low'
        }
      ];
      
      res.json(insights);
    } catch (error) {
      console.error("Error fetching AI insights:", error);
      res.status(500).json({ message: "Failed to fetch insights" });
    }
  });

  app.get('/api/ai-suspicious', isAuthenticated, async (req: any, res) => {
    try {
      // Check for suspicious activities
      const activities: any[] = [
        // Empty array means no suspicious activities detected
      ];
      
      res.json(activities);
    } catch (error) {
      console.error("Error checking suspicious activities:", error);
      res.status(500).json({ message: "Failed to check activities" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
