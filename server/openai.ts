import OpenAI from "openai";
import { storage } from "./storage";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

interface SpendingAnalysis {
  insights: string[];
  recommendations: string[];
  warnings: string[];
  savings_potential: number;
}

interface FinancialInsight {
  type: "spending_tip" | "savings_advice" | "budget_warning";
  title: string;
  titleAr: string;
  message: string;
  messageAr: string;
  priority: "low" | "medium" | "high";
}

export async function analyzeSpendingPatterns(
  userId: string,
  transactions: any[],
  categoryTotals: any[]
): Promise<FinancialInsight[]> {
  if (!openai.apiKey || openai.apiKey === "default_key") {
    // Return static insights if no API key
    return [
      {
        type: "spending_tip",
        title: "Review your spending habits",
        titleAr: "راجع عاداتك في الإنفاق",
        message: "Consider tracking your expenses more carefully to identify saving opportunities.",
        messageAr: "فكر في تتبع مصروفاتك بعناية أكبر لتحديد فرص التوفير.",
        priority: "medium"
      }
    ];
  }

  try {
    const spendingData = {
      total_transactions: transactions.length,
      categories: categoryTotals.map(cat => ({
        category: cat.categoryId,
        amount: parseFloat(cat.total || "0"),
        count: cat.count
      })),
      recent_transactions: transactions.slice(0, 10).map(t => ({
        amount: parseFloat(t.amount),
        type: t.type,
        merchant: t.merchant || t.merchantAr,
        date: t.createdAt
      }))
    };

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are a financial advisor for young people and children using an Arabic digital wallet app called SmartFi. 
          Analyze spending patterns and provide insights in both English and Arabic. 
          Focus on educational and encouraging advice suitable for youth.
          
          Respond with JSON in this exact format:
          {
            "insights": [
              {
                "type": "spending_tip" | "savings_advice" | "budget_warning",
                "title": "English title",
                "titleAr": "Arabic title",
                "message": "English message",
                "messageAr": "Arabic message",
                "priority": "low" | "medium" | "high"
              }
            ]
          }`
        },
        {
          role: "user",
          content: `Analyze this spending data and provide 2-3 personalized financial insights: ${JSON.stringify(spendingData)}`
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result.insights || [];
  } catch (error) {
    console.error("Error generating AI insights:", error);
    return [
      {
        type: "spending_tip",
        title: "Track your expenses",
        titleAr: "تتبع مصروفاتك",
        message: "Keep monitoring your spending to build good financial habits.",
        messageAr: "استمر في مراقبة إنفاقك لبناء عادات مالية جيدة.",
        priority: "medium"
      }
    ];
  }
}

export async function generateSavingsAdvice(
  userId: string,
  currentBalance: number,
  savingsGoals: any[]
): Promise<FinancialInsight> {
  if (!openai.apiKey || openai.apiKey === "default_key") {
    return {
      type: "savings_advice",
      title: "Set a savings goal",
      titleAr: "ضع هدف للادخار",
      message: "Start small with a savings goal to build good financial habits.",
      messageAr: "ابدأ بهدف صغير للادخار لبناء عادات مالية جيدة.",
      priority: "medium"
    };
  }

  try {
    const savingsData = {
      current_balance: currentBalance,
      goals: savingsGoals.map(goal => ({
        title: goal.titleAr || goal.title,
        target: parseFloat(goal.targetAmount),
        current: parseFloat(goal.currentAmount || "0"),
        progress: (parseFloat(goal.currentAmount || "0") / parseFloat(goal.targetAmount)) * 100
      }))
    };

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are a financial advisor for young people. Provide encouraging savings advice in both English and Arabic.
          
          Respond with JSON in this exact format:
          {
            "type": "savings_advice",
            "title": "English title",
            "titleAr": "Arabic title", 
            "message": "English message",
            "messageAr": "Arabic message",
            "priority": "low" | "medium" | "high"
          }`
        },
        {
          role: "user",
          content: `Provide savings advice based on this data: ${JSON.stringify(savingsData)}`
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result;
  } catch (error) {
    console.error("Error generating savings advice:", error);
    return {
      type: "savings_advice",
      title: "Keep saving",
      titleAr: "استمر في الادخار",
      message: "Every small amount saved gets you closer to your goals.",
      messageAr: "كل مبلغ صغير تدخره يقربك من أهدافك.",
      priority: "medium"
    };
  }
}

export async function generateEducationalContent(
  topic: string,
  difficulty: "beginner" | "intermediate" | "advanced" = "beginner"
): Promise<{ title: string; titleAr: string; content: string; contentAr: string }> {
  if (!openai.apiKey || openai.apiKey === "default_key") {
    return {
      title: "Financial Basics",
      titleAr: "أساسيات المال",
      content: "Learn the fundamentals of managing money effectively.",
      contentAr: "تعلم أساسيات إدارة المال بفعالية."
    };
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are an educational content creator for young people learning about finance.
          Create engaging, age-appropriate content in both English and Arabic.
          
          Respond with JSON in this exact format:
          {
            "title": "English title",
            "titleAr": "Arabic title",
            "content": "English content (500-800 words)",
            "contentAr": "Arabic content (500-800 words)"
          }`
        },
        {
          role: "user",
          content: `Create educational content about "${topic}" at ${difficulty} level for young people learning about personal finance.`
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result;
  } catch (error) {
    console.error("Error generating educational content:", error);
    return {
      title: "Financial Education",
      titleAr: "التعليم المالي",
      content: "Understanding money management is an important life skill.",
      contentAr: "فهم إدارة المال مهارة حياتية مهمة."
    };
  }
}
