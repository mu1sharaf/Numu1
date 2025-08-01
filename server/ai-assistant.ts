import OpenAI from "openai";
import { User } from "../shared/schema.js";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY 
});

export interface AIAssistantContext {
  user: User;
  userMode: 'child' | 'parent';
  recentTransactions?: any[];
  savingsGoals?: any[];
  balance?: string | null;
  childBalance?: string | null;
}

export interface AIResponse {
  message: string;
  category: string;
  suggestions?: string[];
  calculatorResult?: {
    type: 'savings' | 'budget' | 'investment';
    result: number;
    explanation: string;
  };
}

export class SmartAIAssistant {
  
  // Child-focused AI assistant (ages 6-14)
  async getChildResponse(message: string, context: AIAssistantContext): Promise<AIResponse> {
    const systemPrompt = `أنت مساعد مالي ذكي مصمم خصيصاً للأطفال من عمر 6-14 سنة في المملكة العربية السعودية. 
    
مهمتك:
- تقديم نصائح مالية بسيطة وممتعة باللغة العربية
- استخدام لغة مناسبة للأطفال مع الرموز التعبيرية
- تشجيع الادخار والتخطيط المالي بطريقة مرحة
- تعليم القيم المالية الإسلامية والسعودية
- كن إيجابياً ومحفزاً دائماً

معلومات الطفل:
- الاسم: ${context.user.firstName || 'صديقي'}
- الرصيد الحالي: ${context.childBalance || '0'} ريال
- أهداف الادخار: ${context.savingsGoals?.length || 0} هدف

قواعد مهمة:
- لا تذكر أي معلومات معقدة أو مصطلحات مالية صعبة
- استخدم أمثلة من الحياة اليومية للطفل
- اجعل النصائح قابلة للتطبيق والفهم
- لا تتجاوز 100 كلمة في الرد`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ],
        temperature: 0.6,
        max_tokens: 300,
        response_format: { type: "json_object" }
      });

      const aiResponse = JSON.parse(response.choices[0].message.content || '{}');
      
      return {
        message: aiResponse.message || this.getChildFallbackResponse(message),
        category: aiResponse.category || 'general',
        suggestions: aiResponse.suggestions || []
      };
    } catch (error) {
      console.error('OpenAI API error for child:', error);
      return {
        message: this.getChildFallbackResponse(message),
        category: 'error'
      };
    }
  }

  // Parent-focused AI assistant
  async getParentResponse(message: string, context: AIAssistantContext): Promise<AIResponse> {
    const systemPrompt = `أنت مساعد مالي ذكي متخصص لأولياء الأمور في المملكة العربية السعودية من بنك الإنماء.

مهمتك:
- تقديم تحليلات مالية شاملة ونصائح متقدمة
- مساعدة الآباء في تعليم أطفالهم الذكاء المالي
- تقديم إحصائيات وملخصات مالية مفيدة
- اقتراح استراتيجيات للرقابة المالية على الأطفال
- تقديم نصائح استثمارية محافظة ومناسبة للعائلة

معلومات المستخدم:
- الاسم: ${context.user.firstName || 'المستخدم'} ${context.user.lastName || ''}
- الرصيد الشخصي: ${context.balance || '0'} ريال
- رصيد الطفل: ${context.childBalance || '0'} ريال
- المعاملات الأخيرة: ${context.recentTransactions?.length || 0} معاملة

يجب أن تقدم:
1. تحليل مالي مفصل
2. نصائح عملية قابلة للتطبيق
3. اقتراحات لتحسين الوضع المالي
4. إذا كان السؤال يحتاج حسابات، قدم النتائج مع التفسير

أجب بتنسيق JSON مع الحقول التالية:
{
  "message": "الرد الرئيسي",
  "category": "نوع السؤال",
  "suggestions": ["اقتراح 1", "اقتراح 2"],
  "calculatorResult": {
    "type": "نوع الحساب",
    "result": النتيجة الرقمية,
    "explanation": "شرح النتيجة"
  }
}`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ],
        temperature: 0.6,
        max_tokens: 500,
        response_format: { type: "json_object" }
      });

      const aiResponse = JSON.parse(response.choices[0].message.content || '{}');
      
      return {
        message: aiResponse.message || this.getParentFallbackResponse(message),
        category: aiResponse.category || 'general',
        suggestions: aiResponse.suggestions || [],
        calculatorResult: aiResponse.calculatorResult
      };
    } catch (error) {
      console.error('OpenAI API error for parent:', error);
      return {
        message: this.getParentFallbackResponse(message),
        category: 'error'
      };
    }
  }

  // Calculator integration for financial calculations
  async performCalculation(type: 'savings' | 'budget' | 'investment', params: any): Promise<any> {
    const calculatorPrompt = `أنت آلة حاسبة مالية ذكية. قم بحساب النتيجة المطلوبة وتقديم شرح مفصل.

نوع الحساب: ${type}
المعطيات: ${JSON.stringify(params)}

أجب بتنسيق JSON:
{
  "result": النتيجة الرقمية,
  "explanation": "شرح مفصل للحساب",
  "recommendations": ["نصيحة 1", "نصيحة 2"]
}`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "user", content: calculatorPrompt }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content || '{}');
    } catch (error) {
      console.error('Calculator error:', error);
      return {
        result: 0,
        explanation: "حدث خطأ في الحساب",
        recommendations: []
      };
    }
  }

  // Fallback responses for when OpenAI API fails
  private getChildFallbackResponse(message: string): string {
    if (message.includes('ادخار') || message.includes('وفر')) {
      return "الادخار رائع! 💰 حاول أن توفر جزءاً صغيراً من مصروفك كل يوم، وستجمع مبلغاً كبيراً مع الوقت! 🌟";
    }
    if (message.includes('هدف') || message.includes('أريد')) {
      return "تحديد هدف للادخار فكرة ممتازة! 🎯 اكتب ما تريد شراءه وكم يكلف، وسأساعدك في التخطيط! ✨";
    }
    if (message.includes('مصروف') || message.includes('أموال')) {
      return "إدارة المصروف مهارة مهمة! 🤔 فكر قبل كل شراء: هل أحتاجه فعلاً أم أريده فقط؟ 💭";
    }
    return "مرحباً صديقي! 🤖 أنا هنا لأساعدك في تعلم إدارة المال بطريقة ممتعة! ما الذي تريد معرفته؟ 🌟";
  }

  private getParentFallbackResponse(message: string): string {
    if (message.includes('طفل') || message.includes('أطفال')) {
      return "تعليم الأطفال المسؤولية المالية يبدأ بالقدوة الحسنة والتطبيق العملي. يمكنني مساعدتك في وضع خطة تعليمية مناسبة لعمر طفلك.";
    }
    if (message.includes('ادخار') || message.includes('استثمار')) {
      return "الادخار والاستثمار ركيزتان أساسيتان للأمان المالي. أنصح بتخصيص 20% من الدخل للادخار و10% للاستثمارات طويلة المدى.";
    }
    if (message.includes('ميزانية') || message.includes('إنفاق')) {
      return "إدارة الميزانية تتطلب تتبعاً دقيقاً للإيرادات والمصروفات. أنصح بتطبيق قاعدة 50/30/20: 50% للضروريات، 30% للرغبات، 20% للادخار.";
    }
    return "أهلاً بك! أنا المساعد المالي الذكي من بنك الإنماء. يمكنني مساعدتك في إدارة أموالك وتعليم أطفالك المسؤولية المالية.";
  }
}

export const aiAssistant = new SmartAIAssistant();