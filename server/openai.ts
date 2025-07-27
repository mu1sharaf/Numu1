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
  type: "spending_tip" | "savings_advice" | "budget_warning" | "emotional_control";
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
    // Return static insights with emotional control focus if no API key
    return [
      {
        type: "emotional_control",
        title: "Think before you spend",
        titleAr: "فكر قبل أن تنفق",
        message: "Take time to consider whether you really need something before making a purchase. Wait 24 hours for non-essential items.",
        messageAr: "خذ وقتاً للتفكير فيما إذا كنت تحتاج شيئاً حقاً قبل الشراء. انتظر 24 ساعة للأشياء غير الضرورية.",
        priority: "high"
      },
      {
        type: "spending_tip",
        title: "Control your emotions while shopping",
        titleAr: "تحكم في مشاعرك أثناء التسوق",
        message: "Don't let emotions like excitement or peer pressure drive your spending decisions. Stay calm and rational.",
        messageAr: "لا تدع المشاعر مثل الإثارة أو ضغط الأقران تقود قراراتك المالية. ابق هادئاً ومنطقياً.",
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
          content: `You are a financial advisor for young people and children using an Arabic digital wallet app called نمو (Numu). 
          Analyze spending patterns and provide insights in both English and Arabic. 
          Focus on educational and encouraging advice suitable for youth, especially emphasizing:
          
          1. Self-control and emotional regulation in financial decisions
          2. Avoiding impulsive purchases and thinking before spending
          3. Patience and long-term thinking
          4. Managing spending emotions (FOMO, impulse buying, peer pressure)
          5. Developing disciplined financial habits
          
          Include specific advice about not rushing into purchases, taking time to think, and controlling emotional spending triggers.
          
          Respond with JSON in this exact format:
          {
            "insights": [
              {
                "type": "spending_tip" | "savings_advice" | "budget_warning" | "emotional_control",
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
          content: `Analyze this spending data and provide 2-4 personalized financial insights, including at least one insight about emotional control and patience in spending decisions: ${JSON.stringify(spendingData)}`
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
        type: "emotional_control",
        title: "Practice the 24-hour rule",
        titleAr: "اتبع قاعدة الـ 24 ساعة",
        message: "Before making any non-essential purchase, wait 24 hours. This helps you avoid impulsive decisions.",
        messageAr: "قبل القيام بأي شراء غير ضروري، انتظر 24 ساعة. هذا يساعدك على تجنب القرارات المتسرعة.",
        priority: "high"
      },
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

export async function generateEmotionalControlAdvice(
  userId: string,
  recentTransactions: any[],
  spendingPattern: string = "normal"
): Promise<FinancialInsight> {
  if (!openai.apiKey || openai.apiKey === "default_key") {
    const emotionalAdvice = [
      {
        type: "emotional_control" as const,
        title: "Use the stop-and-think method",
        titleAr: "استخدم طريقة توقف وفكر",
        message: "When you feel the urge to buy something, stop and ask yourself: Do I really need this? Will I still want it tomorrow?",
        messageAr: "عندما تشعر برغبة في شراء شيء، توقف واسأل نفسك: هل أحتاج هذا حقاً؟ هل سأريده غداً أيضاً؟",
        priority: "high" as const
      },
      {
        type: "emotional_control" as const,
        title: "Identify your spending triggers",
        titleAr: "حدد محفزات الإنفاق لديك",
        message: "Notice what emotions or situations make you want to spend money. Being aware helps you control these impulses.",
        messageAr: "لاحظ أي المشاعر أو المواقف تجعلك تريد إنفاق المال. الوعي يساعدك على التحكم في هذه النوازع.",
        priority: "medium" as const
      },
      {
        type: "emotional_control" as const,
        title: "Practice gratitude for what you have",
        titleAr: "مارس الامتنان لما تملك",
        message: "Take time to appreciate what you already own. This reduces the desire to buy more things you don't need.",
        messageAr: "خذ وقتاً لتقدير ما تملكه بالفعل. هذا يقلل من الرغبة في شراء المزيد من الأشياء التي لا تحتاجها.",
        priority: "medium" as const
      }
    ];
    
    return emotionalAdvice[Math.floor(Math.random() * emotionalAdvice.length)];
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are a behavioral finance expert providing advice to young people using the نمو (Numu) app from Alinma Bank.
          Focus specifically on emotional regulation, impulse control, and patient decision-making in financial matters.
          
          Provide practical, actionable advice about:
          - Managing FOMO (fear of missing out) in spending
          - Controlling impulse purchases
          - Dealing with peer pressure about money
          - Building patience and self-discipline
          - Recognizing emotional spending triggers
          
          Respond with JSON in this exact format:
          {
            "type": "emotional_control",
            "title": "English title",
            "titleAr": "Arabic title",
            "message": "English message (specific and actionable)",
            "messageAr": "Arabic message (specific and actionable)",
            "priority": "high" | "medium" | "low"
          }`
        },
        {
          role: "user",
          content: `Based on recent spending pattern: ${spendingPattern}, provide one specific emotional control advice for better financial discipline.`
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result;
  } catch (error) {
    console.error("Error generating emotional control advice:", error);
    return {
      type: "emotional_control",
      title: "Take a deep breath before spending",
      titleAr: "خذ نفساً عميقاً قبل الإنفاق",
      message: "Before making any purchase, take three deep breaths and count to ten. This simple pause can prevent impulsive decisions.",
      messageAr: "قبل القيام بأي شراء، خذ ثلاثة أنفاس عميقة وعد إلى العشرة. هذا التوقف البسيط يمكن أن يمنع القرارات المتسرعة.",
      priority: "high"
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
