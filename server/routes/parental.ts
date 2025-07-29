import type { Express } from "express";
import { storage } from "../storage";
import { isAuthenticated } from "../replitAuth";
import { z } from "zod";

const createChildSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  email: z.string().email().optional(),
  pin: z.string().length(4),
});

const parentalControlsSchema = z.object({
  dailySpendingLimit: z.number().min(0),
  weeklySpendingLimit: z.number().min(0),
  monthlySpendingLimit: z.number().min(0),
  allowedCategories: z.array(z.string()),
  requireApprovalForTransactions: z.boolean(),
  enableSpendingAlerts: z.boolean(),
  enableWeeklyReports: z.boolean(),
  enableMonthlyReports: z.boolean(),
});

export function registerParentalRoutes(app: Express) {
  // إنشاء محفظة طفل
  app.post("/api/parental/create-child", isAuthenticated, async (req: any, res) => {
    try {
      const parentId = req.user.claims.sub;
      const validatedData = createChildSchema.parse(req.body);
      
      // إنشاء الطفل
      const child = await storage.createChildUser({
        ...validatedData,
        parentId,
        id: `child_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      });

      // إنشاء إعدادات الرقابة الأبوية الافتراضية
      await storage.createParentalControls({
        parentId,
        childId: child.id,
        dailySpendingLimit: "50.00",
        weeklySpendingLimit: "200.00", 
        monthlySpendingLimit: "500.00",
        allowedCategories: [],
        requireApprovalForTransactions: true,
        enableSpendingAlerts: true,
        enableWeeklyReports: true,
        enableMonthlyReports: true,
      });

      res.json(child);
    } catch (error) {
      console.error("Error creating child:", error);
      res.status(500).json({ message: "فشل في إنشاء محفظة الطفل" });
    }
  });

  // الحصول على أطفال الوالد
  app.get("/api/parental/children", isAuthenticated, async (req: any, res) => {
    try {
      const parentId = req.user.claims.sub;
      const children = await storage.getChildrenByParent(parentId);
      res.json(children);
    } catch (error) {
      console.error("Error fetching children:", error);
      res.status(500).json({ message: "فشل في جلب بيانات الأطفال" });
    }
  });

  // تحديث إعدادات الرقابة الأبوية
  app.put("/api/parental/controls/:childId", isAuthenticated, async (req: any, res) => {
    try {
      const parentId = req.user.claims.sub;
      const { childId } = req.params;
      const validatedData = parentalControlsSchema.parse(req.body);
      
      // التحقق من أن الطفل ينتمي للوالد
      const child = await storage.getUser(childId);
      if (!child || child.parentId !== parentId) {
        return res.status(403).json({ message: "غير مصرح لك بتعديل هذا الحساب" });
      }

      const updatedControls = await storage.updateParentalControls(childId, {
        ...validatedData,
        dailySpendingLimit: validatedData.dailySpendingLimit.toString(),
        weeklySpendingLimit: validatedData.weeklySpendingLimit.toString(),
        monthlySpendingLimit: validatedData.monthlySpendingLimit.toString(),
      });

      res.json(updatedControls);
    } catch (error) {
      console.error("Error updating parental controls:", error);
      res.status(500).json({ message: "فشل في تحديث إعدادات الرقابة الأبوية" });
    }
  });

  // الحصول على إعدادات الرقابة الأبوية
  app.get("/api/parental/controls/:childId", isAuthenticated, async (req: any, res) => {
    try {
      const parentId = req.user.claims.sub;
      const { childId } = req.params;
      
      // التحقق من أن الطفل ينتمي للوالد
      const child = await storage.getUser(childId);
      if (!child || child.parentId !== parentId) {
        return res.status(403).json({ message: "غير مصرح لك بالوصول لهذا الحساب" });
      }

      const controls = await storage.getParentalControlsByChild(childId);
      res.json(controls);
    } catch (error) {
      console.error("Error fetching parental controls:", error);
      res.status(500).json({ message: "فشل في جلب إعدادات الرقابة الأبوية" });
    }
  });

  // الحصول على التقارير الأبوية
  app.get("/api/parental/reports", isAuthenticated, async (req: any, res) => {
    try {
      const parentId = req.user.claims.sub;
      const reports = await storage.getParentalReportsByParent(parentId);
      res.json(reports);
    } catch (error) {
      console.error("Error fetching parental reports:", error);
      res.status(500).json({ message: "فشل في جلب التقارير الأبوية" });
    }
  });

  // الحصول على تقارير طفل معين
  app.get("/api/parental/reports/:childId", isAuthenticated, async (req: any, res) => {
    try {
      const parentId = req.user.claims.sub;
      const { childId } = req.params;
      
      // التحقق من أن الطفل ينتمي للوالد
      const child = await storage.getUser(childId);
      if (!child || child.parentId !== parentId) {
        return res.status(403).json({ message: "غير مصرح لك بالوصول لهذا الحساب" });
      }

      const reports = await storage.getParentalReportsByChild(childId);
      res.json(reports);
    } catch (error) {
      console.error("Error fetching child reports:", error);
      res.status(500).json({ message: "فشل في جلب تقارير الطفل" });
    }
  });

  // الحصول على التقرير الأسبوعي لطفل معين
  app.get("/api/parental/weekly-report/:childId", isAuthenticated, async (req: any, res) => {
    try {
      const parentId = req.user.claims.sub;
      const { childId } = req.params;
      
      // التحقق من أن الطفل ينتمي للوالد
      const child = await storage.getUser(childId);
      if (!child || child.parentId !== parentId) {
        return res.status(403).json({ message: "غير مصرح لك بالوصول لهذا الحساب" });
      }

      const weeklyReport = await storage.generateChildWeeklyReport(childId);
      res.json(weeklyReport);
    } catch (error) {
      console.error("Error generating weekly report:", error);
      res.status(500).json({ message: "فشل في إنشاء التقرير الأسبوعي" });
    }
  });

  // الحصول على التقرير الشهري لطفل معين
  app.get("/api/parental/monthly-report/:childId", isAuthenticated, async (req: any, res) => {
    try {
      const parentId = req.user.claims.sub;
      const { childId } = req.params;
      
      // التحقق من أن الطفل ينتمي للوالد
      const child = await storage.getUser(childId);
      if (!child || child.parentId !== parentId) {
        return res.status(403).json({ message: "غير مصرح لك بالوصول لهذا الحساب" });
      }

      const monthlyReport = await storage.generateChildMonthlyReport(childId);
      res.json(monthlyReport);
    } catch (error) {
      console.error("Error generating monthly report:", error);
      res.status(500).json({ message: "فشل في إنشاء التقرير الشهري" });
    }
  });
}