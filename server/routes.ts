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
  // Demo mode - bypass authentication  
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

  // Create demo user in storage if not exists
  try {
    await storage.upsertUser(demoUser);
  } catch (error) {
    console.log("Demo user already exists or storage not available");
  }

  // Auth middleware (keeping for potential future use but bypassed)
  await setupAuth(app);

  // Demo mode middleware - bypass authentication and set demo user
  const demoMiddleware = (req: any, res: any, next: any) => {
    req.user = { claims: { sub: "demo-user" } };
    next();
  };

  // Auth routes - return demo user
  app.get('/api/auth/user', async (req: any, res) => {
    res.json(demoUser);
  });

  // Register parental control routes
  registerParentalRoutes(app);

  // Parental oversight API endpoints
  app.get('/api/parental/child-profile/:childId', demoMiddleware, async (req: any, res) => {
    try {
      // Return demo child profile data
      const childProfile = {
        id: 'demo-child',
        name: 'أحمد',
        age: 10,
        balance: 200,
        totalSavings: 150,
        weeklyAllowance: 50,
        lastActivity: new Date().toISOString(),
        avatar: '👦'
      };
      res.json(childProfile);
    } catch (error) {
      console.error("Error fetching child profile:", error);
      res.status(500).json({ message: "Failed to fetch child profile" });
    }
  });

  app.get('/api/parental/learning-progress/:childId', demoMiddleware, async (req: any, res) => {
    try {
      // Return demo learning progress data
      const learningProgress = {
        completedLessons: 8,
        totalLessons: 36,
        categoriesProgress: {
          'financial-basics': 3,
          'savings-planning': 2,
          'smart-spending': 1,
          'financial-security': 1,
          'interactive-stories': 1,
          'digital-police-game': 0,
          'interactive-games': 0
        },
        recentCompletions: [
          { lessonId: 1, title: 'مقدمة في المال', completedAt: new Date().toISOString() },
          { lessonId: 2, title: 'أهمية الادخار', completedAt: new Date().toISOString() }
        ]
      };
      res.json(learningProgress);
    } catch (error) {
      console.error("Error fetching learning progress:", error);
      res.status(500).json({ message: "Failed to fetch learning progress" });
    }
  });

  app.get('/api/parental/achievements/:childId', demoMiddleware, async (req: any, res) => {
    try {
      // Return demo achievements data
      const achievements = [
        { id: 'first-lesson', name: 'بداية التعلم', earned: true, earnedAt: new Date().toISOString() },
        { id: 'first-save', name: 'أول ادخار', earned: true, earnedAt: new Date().toISOString() },
        { id: 'quiz-master', name: 'بطل المسابقات', earned: true, earnedAt: new Date().toISOString() },
        { id: 'saving-goal', name: 'محقق الأهداف', earned: false },
        { id: 'digital-police', name: 'الشرطي الرقمي', earned: false }
      ];
      res.json(achievements);
    } catch (error) {
      console.error("Error fetching achievements:", error);
      res.status(500).json({ message: "Failed to fetch achievements" });
    }
  });

  // User routes
  app.patch('/api/user/balance', demoMiddleware, async (req: any, res) => {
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
  app.patch('/api/children/balance', demoMiddleware, async (req: any, res) => {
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

  app.patch('/api/user/points', demoMiddleware, async (req: any, res) => {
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
  app.post('/api/transactions', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      console.log('Creating transaction for user:', userId, 'with data:', req.body);
      
      const validatedData = insertTransactionSchema.parse({
        ...req.body,
        userId,
      });

      const transaction = await storage.createTransaction(validatedData);
      console.log('Transaction created:', transaction);
      
      // Update user balance based on transaction type and wallet
      const user = await storage.getUser(userId);
      if (user) {
        const walletType = transaction.walletType || "adult";
        const currentBalance = walletType === "child" ? user.childBalance : user.balance;
        
        console.log(`Current ${walletType} balance:`, currentBalance);
        console.log('Transaction type:', transaction.type, 'Amount:', transaction.amount);
        
        let newBalance: string;
        if (transaction.type === 'expense') {
          newBalance = (parseFloat(currentBalance || "0") - parseFloat(transaction.amount)).toString();
        } else if (transaction.type === 'income') {
          newBalance = (parseFloat(currentBalance || "0") + parseFloat(transaction.amount)).toString();
        } else {
          newBalance = currentBalance || "0"; // For transfer type, no balance change
        }
        
        console.log('New balance calculated:', newBalance);
        
        if (transaction.type === 'expense' || transaction.type === 'income') {
          let updatedUser;
          if (walletType === "child") {
            updatedUser = await storage.updateUserChildBalance(userId, newBalance);
          } else {
            updatedUser = await storage.updateUserBalance(userId, newBalance);
          }
          console.log('Balance updated successfully:', updatedUser?.balance || updatedUser?.childBalance);
        }
      } else {
        console.error('User not found:', userId);
      }

      res.json(transaction);
    } catch (error) {
      console.error("Error creating transaction:", error);
      res.status(500).json({ 
        message: "Failed to create transaction", 
        error: error instanceof Error ? error.message : "Unknown error" 
      });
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

  app.get('/api/spending/categories', demoMiddleware, async (req: any, res) => {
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

  app.get('/api/spending/trends', demoMiddleware, async (req: any, res) => {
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
      let goals = await storage.getSavingsGoalsByUser(userId, walletType);
      
      // Update any goal with title "شش" to "دراجه" for display
      goals = goals.map(goal => {
        if (goal.titleAr === "شش" || goal.title === "شش") {
          return {
            ...goal,
            title: "دراجه",
            titleAr: "دراجه"
          };
        }
        return goal;
      });
      
      res.json(goals);
    } catch (error) {
      console.error("Error fetching savings goals:", error);
      res.status(500).json({ message: "Failed to fetch savings goals" });
    }
  });

  app.patch('/api/savings-goals/:id/add', demoMiddleware, async (req: any, res) => {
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
  app.get('/api/categories', demoMiddleware, async (req: any, res) => {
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

  app.post('/api/categories', demoMiddleware, async (req: any, res) => {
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
  app.get('/api/achievements', demoMiddleware, async (req: any, res) => {
    try {
      const achievements = await storage.getAchievements();
      res.json(achievements);
    } catch (error) {
      console.error("Error fetching achievements:", error);
      res.status(500).json({ message: "Failed to fetch achievements" });
    }
  });

  app.get('/api/user-achievements', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userAchievements = await storage.getUserAchievements(userId);
      res.json(userAchievements);
    } catch (error) {
      console.error("Error fetching user achievements:", error);
      res.status(500).json({ message: "Failed to fetch user achievements" });
    }
  });

  app.post('/api/achievements/:id/unlock', demoMiddleware, async (req: any, res) => {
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
  app.get('/api/education/content', demoMiddleware, async (req: any, res) => {
    try {
      const content = await storage.getEducationContent();
      res.json(content);
    } catch (error) {
      console.error("Error fetching education content:", error);
      res.status(500).json({ message: "Failed to fetch education content" });
    }
  });

  app.get('/api/education/progress', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ message: "Failed to fetch user progress" });
    }
  });

  app.patch('/api/education/progress', demoMiddleware, async (req: any, res) => {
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

  app.post('/api/education/generate', demoMiddleware, async (req: any, res) => {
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
  app.get('/api/insights', demoMiddleware, async (req: any, res) => {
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

  app.post('/api/insights/generate', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Get user data for analysis
      const [transactions, categorySpending] = await Promise.all([
        storage.getTransactionsByUser(userId, "adult", 100),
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

  app.patch('/api/insights/:id/read', demoMiddleware, async (req: any, res) => {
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
  app.post('/api/insights/emotional-control', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Get recent transactions to analyze spending pattern
      const transactions = await storage.getTransactionsByUser(userId, "adult", 20);
      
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
  app.get('/api/dashboard', demoMiddleware, async (req: any, res) => {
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
  app.get('/api/children/dashboard', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const [user, childSavingsGoals, childAchievements] = await Promise.all([
        storage.getUser(userId),
        storage.getSavingsGoalsByUser(userId, "child"), // Fetch child-specific goals
        storage.getUserAchievements(userId)
      ]);
      
      res.json({
        balance: parseFloat(user?.childBalance || "200.00"), // Use separate child balance
        weeklyAllowance: 50, // Fixed weekly allowance for children
        savingsGoals: childSavingsGoals, // Child-specific savings goals
        achievements: childAchievements.filter(achievement => achievement.walletType === "child"),
        points: parseInt(user?.points?.toString() || "0"),
        streak: 0,
        completedLessons: 0
      });
    } catch (error) {
      console.error("Error fetching children dashboard:", error);
      res.status(500).json({ message: "Failed to fetch children dashboard" });
    }
  });

  app.get('/api/children/weekly-progress', demoMiddleware, async (req: any, res) => {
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

  app.get('/api/children/savings', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const [user, childSavingsGoals, recentTransactions] = await Promise.all([
        storage.getUser(userId),
        storage.getSavingsGoalsByUser(userId, "child"),
        storage.getTransactionsByUser(userId, "child", 10)
      ]);
      
      // Calculate actual savings from child savings goals
      const totalSavedInGoals = childSavingsGoals.reduce((sum, goal) => 
        sum + parseFloat(goal.currentAmount || "0"), 0
      );
      
      res.json({
        balance: parseFloat(user?.childBalance || "200"),
        todaySavings: 5,
        weekSavings: 25,
        monthSavings: 100,
        totalSavings: totalSavedInGoals,
        savingsGoals: childSavingsGoals,
        recentTransactions: recentTransactions,
        streak: 3
      });
    } catch (error) {
      console.error("Error fetching savings data:", error);
      res.status(500).json({ message: "Failed to fetch savings data" });
    }
  });

  // Children-specific transactions endpoint
  app.get('/api/children/transactions', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const limit = parseInt(req.query.limit as string) || 10;
      
      const transactions = await storage.getTransactionsByUser(userId, "child", limit);
      res.json(transactions);
    } catch (error) {
      console.error("Error fetching child transactions:", error);
      res.status(500).json({ message: "Failed to fetch child transactions" });
    }
  });

  app.post('/api/children/add-money', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { amount } = req.body;
      
      if (!amount || amount <= 0 || amount > 500) {
        return res.status(400).json({ message: "مبلغ غير صحيح" });
      }

      const user = await storage.getUser(userId);
      if (user) {
        const currentBalance = parseFloat(user.childBalance || "150");
        const newChildBalance = (currentBalance + amount).toString();
        await storage.updateUserChildBalance(userId, newChildBalance);
        
        // Award points for saving
        const newPoints = parseInt(user.points?.toString() || "0") + Math.floor(amount);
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

  app.post('/api/children/spend-money', demoMiddleware, async (req: any, res) => {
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

  app.get('/api/children/learning', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      res.json({
        completedLessons: 2,
        totalLessons: 8,
        points: parseInt(user?.points?.toString() || "0"),
        streak: 3,
        currentLevel: 1,
        achievements: []
      });
    } catch (error) {
      console.error("Error fetching learning data:", error);
      res.status(500).json({ message: "Failed to fetch learning data" });
    }
  });

  app.post('/api/children/complete-lesson', demoMiddleware, async (req: any, res) => {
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
        const newPoints = (parseInt(user.points?.toString() || "0") + pointsEarned).toString();
        await storage.updateUserPoints(userId, newPoints);
        
        res.json({ success: true, pointsEarned });
      } else {
        res.status(404).json({ message: "User not found" });
      }
    } catch (error) {
      console.error("Error completing lesson:", error);
      res.status(500).json({ message: "Failed to complete lesson" });
    }
  });

  app.get('/api/children/goals', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      let goals = await storage.getSavingsGoalsByUser(userId, "child");
      
      // Update any goal with title "شش" to "دراجه"
      goals = goals.map(goal => {
        if (goal.titleAr === "شش" || goal.title === "شش") {
          return {
            ...goal,
            title: "دراجه",
            titleAr: "دراجه"
          };
        }
        return goal;
      });
      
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

  app.post('/api/children/goals', demoMiddleware, async (req: any, res) => {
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

  app.post('/api/children/goals/:goalId/add', demoMiddleware, async (req: any, res) => {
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

  // Parental Tasks endpoints
  app.post('/api/parental-tasks', demoMiddleware, async (req: any, res) => {
    try {
      const parentId = req.user.claims.sub;
      const { childId, title, titleAr, description, descriptionAr, rewardAmount, requiredCount, emoji, dueDate } = req.body;
      
      if (!childId || !title || !description || !rewardAmount || rewardAmount <= 0) {
        return res.status(400).json({ message: "بيانات المهمة غير صحيحة" });
      }

      const taskData = {
        parentId,
        childId,
        title,
        titleAr: titleAr || title,
        description,
        descriptionAr: descriptionAr || description,
        rewardAmount: rewardAmount.toString(),
        requiredCount: requiredCount || 1,
        emoji: emoji || "🎯",
        dueDate: dueDate ? new Date(dueDate) : null
      };

      const task = await storage.createParentalTask(taskData);
      res.json(task);
    } catch (error) {
      console.error("Error creating parental task:", error);
      res.status(500).json({ message: "فشل في إنشاء المهمة" });
    }
  });

  app.get('/api/parental-tasks/parent', demoMiddleware, async (req: any, res) => {
    try {
      const parentId = req.user.claims.sub;
      const tasks = await storage.getParentalTasksByParent(parentId);
      res.json(tasks);
    } catch (error) {
      console.error("Error fetching parent tasks:", error);
      res.status(500).json({ message: "فشل في جلب المهام" });
    }
  });

  app.get('/api/parental-tasks/child', demoMiddleware, async (req: any, res) => {
    try {
      const childId = 'ahmad'; // Child ID for demo
      console.log('Route called, fetching tasks for child:', childId);
      const tasks = await storage.getParentalTasksByChild(childId);
      console.log('Tasks fetched:', tasks.length);
      res.json(tasks);
    } catch (error) {
      console.error("Error fetching child tasks:", error);
      res.status(500).json({ message: "فشل في جلب المهام" });
    }
  });

  app.post('/api/parental-tasks/:taskId/complete', demoMiddleware, async (req: any, res) => {
    try {
      const childId = req.user.claims.sub;
      const { taskId } = req.params;
      const { notes } = req.body;
      
      const progress = await storage.completeTask(taskId, childId, notes);
      res.json(progress);
    } catch (error) {
      console.error("Error completing task:", error);
      res.status(500).json({ message: "فشل في إكمال المهمة" });
    }
  });

  app.patch('/api/parental-tasks/:taskId', demoMiddleware, async (req: any, res) => {
    try {
      const { taskId } = req.params;
      const updates = req.body;
      
      const updatedTask = await storage.updateParentalTask(taskId, updates);
      res.json(updatedTask);
    } catch (error) {
      console.error("Error updating task:", error);
      res.status(500).json({ message: "فشل في تحديث المهمة" });
    }
  });

  // AI Assistant endpoints - OpenAI GPT-4o Integration
  app.post('/api/ai-chat', demoMiddleware, async (req: any, res) => {
    try {
      const { message, mode, context } = req.body;
      const userId = req.user.claims.sub;

      // Get user info for context
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Get additional context for AI
      const recentTransactions = await storage.getTransactionsByUser(userId, mode === 'child' ? 'child' : 'adult', 10);
      const savingsGoals = await storage.getSavingsGoalsByUser(userId, mode === 'child' ? 'child' : 'adult');

      const aiContext = {
        user,
        userMode: (mode === 'child' ? 'child' : 'parent') as 'child' | 'parent',
        recentTransactions,
        savingsGoals,
        balance: user.balance,
        childBalance: user.childBalance
      };

      console.log('=== AI Assistant Request ===');
      console.log('User Mode:', mode);
      console.log('User:', user.firstName, user.lastName);
      console.log('Message:', message);
      console.log('Balance:', mode === 'child' ? user.childBalance : user.balance);
      console.log('============================');

      // Import AI assistant dynamically
      const { aiAssistant } = await import('./ai-assistant.js');
      
      let response;
      if (mode === 'child') {
        response = await aiAssistant.getChildResponse(message, aiContext);
      } else {
        response = await aiAssistant.getParentResponse(message, aiContext);
      }

      // Log the response to console as requested
      console.log('=== AI Assistant Response ===');
      console.log('User Mode:', mode);
      console.log('Original Message:', message);
      console.log('AI Response:', response.message);
      console.log('Category:', response.category);
      if (response.suggestions && response.suggestions.length > 0) {
        console.log('Suggestions:', response.suggestions);
      }
      if (response.calculatorResult) {
        console.log('Calculator Result:', response.calculatorResult);
      }
      console.log('==============================');

      res.json(response);
    } catch (error) {
      console.error("Error in OpenAI AI chat:", error);
      
      // Fallback response in case of error
      const fallbackMessage = req.body.mode === 'child'
        ? "عذراً، المساعد غير متاح حالياً. حاول مرة أخرى لاحقاً! 🤖"
        : "عذراً، حدث خطأ في الاتصال بالمساعد الذكي. يرجى المحاولة لاحقاً.";
      
      res.json({ 
        message: fallbackMessage, 
        category: "error" 
      });
    }
  });

  // AI Calculator endpoint
  app.post('/api/ai-calculator', demoMiddleware, async (req: any, res) => {
    try {
      const { type, params } = req.body;
      
      if (!type || !params) {
        return res.status(400).json({ message: "Missing required parameters" });
      }

      console.log('=== AI Calculator Request ===');
      console.log('Type:', type);
      console.log('Params:', params);
      console.log('=============================');

      // Import AI assistant dynamically
      const { aiAssistant } = await import('./ai-assistant.js');
      
      const calculatorResult = await aiAssistant.performCalculation(type, params);

      console.log('=== AI Calculator Response ===');
      console.log('Result:', calculatorResult.result);
      console.log('Explanation:', calculatorResult.explanation);
      console.log('Recommendations:', calculatorResult.recommendations);
      console.log('==============================');

      res.json(calculatorResult);
    } catch (error) {
      console.error("Error in AI calculator:", error);
      res.status(500).json({ 
        message: "حدث خطأ في عملية الحساب", 
        error: (error as Error).message 
      });
    }
  });

  app.get('/api/ai-insights', demoMiddleware, async (req: any, res) => {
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

  app.get('/api/ai-suspicious', demoMiddleware, async (req: any, res) => {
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

  // Investment Simulator API Routes
  app.get('/api/stocks/prices', demoMiddleware, async (req: any, res) => {
    try {
      const stockPrices = await storage.getStockPrices();
      res.json(stockPrices);
    } catch (error) {
      console.error("Error fetching stock prices:", error);
      res.status(500).json({ message: "Failed to fetch stock prices" });
    }
  });

  app.get('/api/investments', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const investments = await storage.getUserInvestments(userId);
      res.json(investments);
    } catch (error) {
      console.error("Error fetching user investments:", error);
      res.status(500).json({ message: "Failed to fetch investments" });
    }
  });

  app.post('/api/investments', demoMiddleware, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { symbol, shares } = req.body;

      if (!symbol || !shares || shares <= 0) {
        return res.status(400).json({ message: "Invalid investment data" });
      }

      // Get current stock price
      const stockPrices = await storage.getStockPrices();
      const stockPrice = stockPrices.find(p => p.symbol === symbol);
      
      if (!stockPrice) {
        return res.status(404).json({ message: "Stock not found" });
      }

      const totalCost = shares * parseFloat(stockPrice.price);
      
      // Check if user has enough balance (for children's wallet)
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const childBalance = parseFloat(user.childBalance || "0");
      if (childBalance < totalCost) {
        return res.status(400).json({ message: "Insufficient balance" });
      }

      // Create investment record
      const investment = await storage.createInvestment({
        userId,
        symbol,
        shares,
        totalInvested: totalCost.toString(),
        currentValue: totalCost.toString()
      });

      // Deduct from child balance
      await storage.updateUserChildBalance(userId, (childBalance - totalCost).toString());

      // Create transaction record
      await storage.createTransaction({
        userId,
        walletType: 'child',
        amount: (-totalCost).toString(),
        type: 'expense',
        description: `Investment in ${symbol}`,
        descriptionAr: `استثمار في ${symbol}`,
        merchant: 'Investment Simulator',
        merchantAr: 'محاكي الاستثمار',
        status: 'completed'
      });

      res.json(investment);
    } catch (error) {
      console.error("Error creating investment:", error);
      res.status(500).json({ message: "Failed to create investment" });
    }
  });

  // Parental Monitoring API Routes for Investments
  app.get('/api/parental/investments/:childId', demoMiddleware, async (req: any, res) => {
    try {
      const { childId } = req.params;
      
      // For demo purposes, return sample investment data to match what's shown in activities
      const demoInvestments = [
        {
          id: "inv-1",
          userId: childId,
          symbol: "ARAMCO",
          shares: 2,
          totalInvested: "250.00",
          currentValue: "161.50", // Down from original investment
          gainLoss: "-88.50",
          gainLossPercent: "-35.4",
          currentPrice: "80.75",
          createdAt: new Date().toISOString(),
          companyName: "أرامكو السعودية",
          sector: "النفط والغاز"
        },
        {
          id: "inv-2", 
          userId: childId,
          symbol: "ARAMCO",
          shares: 1,
          totalInvested: "125.00", 
          currentValue: "80.75",
          gainLoss: "-44.25",
          gainLossPercent: "-35.4",
          currentPrice: "80.75",
          createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
          companyName: "أرامكو السعودية",
          sector: "النفط والغاز"
        }
      ];
      
      res.json(demoInvestments);
    } catch (error) {
      console.error("Error fetching child investments:", error);
      res.status(500).json({ message: "Failed to fetch child investments" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
