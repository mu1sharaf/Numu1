
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Star, 
  Trophy,
  Play,
  CheckCircle,
  Coins,
  PiggyBank,
  Target,
  Shield,
  Gamepad2,
  Award,
  Lock,
  Calculator,
  CreditCard,
  TrendingUp,
  Lightbulb,
  Video,
  FileText,
  Brain,
  Users,
  DollarSign,
  Banknote,
  Wallet
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import ChildrenTopBar from "@/components/ChildrenTopBar";
import VoiceStopButton from "@/components/VoiceStopButton";
import BackButton from "@/components/BackButton";

interface Lesson {
  id: number;
  title: string;
  titleEn: string;
  description: string;
  icon: any;
  color: string;
  difficulty: string;
  points: number;
  duration: string;
  category: string;
  type: 'video' | 'interactive' | 'quiz' | 'challenge';
  content?: {
    videoUrl?: string;
    sections?: string[];
    quiz?: {
      question: string;
      options: string[];
      correct: number;
    }[];
  };
}

interface Category {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  icon: any;
  color: string;
  lessons: Lesson[];
  totalLessons: number;
  completedLessons: number;
}

export default function ChildrenLearn() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [location, setLocation] = useLocation();
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  // Fetch learning progress
  const { data: learningData = {
    completedLessons: [],
    totalPoints: 0,
    streak: 0,
    currentLevel: 1,
    achievements: [],
    categoryProgress: {}
  } } = useQuery({
    queryKey: ["/api/children/learning"],
    enabled: !!user,
  }) as { data: {
    completedLessons: number[];
    totalPoints: number;
    streak: number;
    currentLevel: number;
    achievements: any[];
    categoryProgress: Record<string, { completed: number; total: number }>;
  }};

  // Complete lesson mutation
  const completeLessonMutation = useMutation({
    mutationFn: async (lessonId: number) => {
      const response = await fetch('/api/children/complete-lesson', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ lessonId }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to complete lesson');
      }
      
      return response.json();
    },
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ["/api/children/learning"] });
      toast({
        title: "رائع! 🌟",
        description: `أكملت درساً جديداً وحصلت على ${data.pointsEarned || 10} نقطة!`,
      });
      setSelectedLesson(null);
      setShowResults(false);
      setCurrentQuizIndex(0);
      setUserAnswers([]);
    },
  });

  // Main learning sections
  const mainSections = [
    {
      id: 'digital-police',
      title: 'الشرطي الرقمي',
      titleEn: 'Digital Police',
      description: 'احم نفسك من المحتالين والمخاطر الرقمية',
      icon: Shield,
      color: 'from-blue-400 to-indigo-600',
      totalLessons: 3,
      completedLessons: learningData.categoryProgress?.['digital-police-game']?.completed || 0,
    },
    {
      id: 'educational-lessons',
      title: 'الدروس التعليمية',
      titleEn: 'Educational Lessons',
      description: 'تعلم أساسيات المال والاستثمار والادخار',
      icon: BookOpen,
      color: 'from-green-400 to-emerald-500',
      totalLessons: 18, // Combined from investment and savings lessons
      completedLessons: (learningData.categoryProgress?.['investment-lessons']?.completed || 0) + 
                       (learningData.categoryProgress?.['savings-lessons']?.completed || 0) +
                       (learningData.categoryProgress?.['money-basics']?.completed || 0),
    },
    {
      id: 'interactive-stories',
      title: 'القصص التفاعلية',
      titleEn: 'Interactive Stories',
      description: 'قصص ممتعة تعلمك إدارة المال والحياة',
      icon: FileText,
      color: 'from-purple-400 to-pink-500',
      totalLessons: 4,
      completedLessons: learningData.categoryProgress?.['interactive-stories']?.completed || 0,
    },
    {
      id: 'interactive-games',
      title: 'الألعاب التفاعلية',
      titleEn: 'Interactive Games',
      description: 'ألعاب ممتعة تعلمك إدارة المال والحساب',
      icon: Gamepad2,
      color: 'from-orange-400 to-red-500',
      totalLessons: 5,
      completedLessons: learningData.categoryProgress?.['interactive-games']?.completed || 0,
    }
  ];

  // Learning categories with comprehensive lessons
  const categories: Category[] = [
    // Digital Police Section
    {
      id: 'digital-police-game',
      title: 'لعبة الشرطي الرقمي',
      titleEn: 'Digital Police Game',
      description: 'احم نفسك من المحتالين والمخاطر الرقمية مع الشرطي الرقمي',
      icon: Shield,
      color: 'from-blue-400 to-indigo-600',
      totalLessons: 3,
      completedLessons: learningData.categoryProgress?.['digital-police-game']?.completed || 0,
      lessons: [
        {
          id: 29,
          title: "تدريب الشرطي الرقمي",
          titleEn: "Digital Police Training",
          description: "تعلم كيف تصبح شرطياً رقمياً وتحمي معلوماتك",
          icon: Shield,
          color: "bg-blue-500",
          difficulty: "سهل",
          points: 25,
          duration: "15 دقيقة",
          category: 'digital-police-game',
          type: 'interactive',
          content: {
            sections: [
              "ما هو الشرطي الرقمي؟",
              "التعرف على المخاطر الرقمية",
              "أدوات الحماية الأساسية",
              "خطة الاستجابة للطوارئ"
            ]
          }
        },
        {
          id: 30,
          title: "مهمة القبض على المحتال",
          titleEn: "Catch the Scammer Mission",
          description: "مهمة تفاعلية للقبض على المحتالين وحماية الآخرين",
          icon: Users,
          color: "bg-indigo-500",
          difficulty: "متوسط",
          points: 35,
          duration: "20 دقيقة",
          category: 'digital-police-game',
          type: 'challenge',
          content: {
            sections: [
              "تحديد المحتال المشبوه",
              "جمع الأدلة الرقمية",
              "اتخاذ إجراء الحماية",
              "إبلاغ السلطات المختصة"
            ]
          }
        },
        {
          id: 31,
          title: "اختبار الشرطي الرقمي المحترف",
          titleEn: "Professional Digital Police Test",
          description: "اختبار شامل لتصبح شرطياً رقمياً محترفاً",
          icon: Award,
          color: "bg-purple-500",
          difficulty: "صعب",
          points: 50,
          duration: "25 دقيقة",
          category: 'digital-police-game',
          type: 'quiz',
          content: {
            quiz: [
              {
                question: "كيف تتعامل مع رسالة مشبوهة تطلب معلوماتك المالية؟",
                options: ["إرسال المعلومات فوراً", "تجاهل الرسالة وحذفها", "الرد بسؤال المرسل", "إعطاء معلومات جزئية"],
                correct: 1
              },
              {
                question: "ما هي أول خطوة عند اكتشاف محتال رقمي؟",
                options: ["مواجهته مباشرة", "توثيق الأدلة", "إخبار الأصدقاء", "تجاهل الأمر"],
                correct: 1
              },
              {
                question: "أي من هذه المعلومات يجب عدم مشاركتها أبداً؟",
                options: ["اسمك الأول", "كلمة مرور الحساب", "مدرستك", "هوايتك المفضلة"],
                correct: 1
              }
            ]
          }
        }
      ]
    },
    
    // Educational Lessons - Investment Subsection
    {
      id: 'investment-lessons',
      title: 'دروس الاستثمار',
      titleEn: 'Investment Lessons',
      description: 'تعلم مفاهيم الاستثمار البسيطة والآمنة للأطفال',
      icon: TrendingUp,
      color: 'from-green-400 to-blue-500',
      totalLessons: 11,
      completedLessons: learningData.categoryProgress?.['investment-lessons']?.completed || 0,
      lessons: [
        {
          id: 101,
          title: "لعبة الإستثمار",
          titleEn: "Investment Game",
          description: "تعلم الاستثمار من خلال لعبة ممتعة وتفاعلية",
          icon: Gamepad2,
          color: "bg-green-500",
          difficulty: "سهل",
          points: 25,
          duration: "15 دقيقة",
          category: 'investment-lessons',
          type: 'video',
          content: {
            videoUrl: "https://youtu.be/j0_P6q92NCg?si=7cQ8L6dnoz7bm7Zb",
            sections: [
              "ما هو الاستثمار؟",
              "كيف تعمل الأسهم؟",
              "أساسيات الاستثمار للأطفال",
              "الصبر في الاستثمار"
            ]
          }
        },
        {
          id: 102,
          title: "قصة نجاح في الاستثمار",
          titleEn: "Investment Success Story",
          description: "قصة ملهمة عن كيفية البدء في الاستثمار منذ الصغر",
          icon: Trophy,
          color: "bg-blue-500",
          difficulty: "متوسط",
          points: 30,
          duration: "12 دقيقة",
          category: 'investment-lessons',
          type: 'video',
          content: {
            videoUrl: "https://youtu.be/BrMPLJbd90Y?si=lUCppLULmShZ0EWB",
            sections: [
              "قصة نجاح حقيقية",
              "البداية المبكرة في الاستثمار",
              "الدروس المستفادة",
              "كيف تبدأ رحلتك؟"
            ]
          }
        },
        {
          id: 103,
          title: "محاكي الاستثمار للأطفال",
          titleEn: "Kids Investment Simulator",
          description: "لعبة تفاعلية لتعلم الاستثمار بأمان",
          icon: Calculator,
          color: "bg-purple-500",
          difficulty: "متوسط",
          points: 35,
          duration: "20 دقيقة",
          category: 'investment-lessons',
          type: 'interactive',
          content: {
            sections: [
              "إنشاء محفظة استثمارية وهمية",
              "اختيار الأسهم المناسبة",
              "متابعة الأداء",
              "تعلم من النتائج"
            ]
          }
        },
        {
          id: 104,
          title: "الاستثمار الآمن",
          titleEn: "Safe Investment",
          description: "تعلم كيفية الاستثمار بأمان وتجنب المخاطر",
          icon: Shield,
          color: "bg-indigo-500",
          difficulty: "متقدم",
          points: 40,
          duration: "18 دقيقة",
          category: 'investment-lessons',
          type: 'quiz',
          content: {
            quiz: [
              {
                question: "ما هو أهم مبدأ في الاستثمار للأطفال؟",
                options: ["الحصول على أرباح سريعة", "الاستثمار الآمن والطويل المدى", "المخاطرة بكل المال", "شراء أي سهم"],
                correct: 1
              },
              {
                question: "متى يجب أن تبدأ في الاستثمار؟",
                options: ["عندما أكبر", "عندما أملك مالاً كثيراً", "من الآن بمبالغ صغيرة", "لا أحتاج للاستثمار"],
                correct: 2
              },
              {
                question: "ما هي أفضل طريقة لتعلم الاستثمار؟",
                options: ["القراءة فقط", "النصائح من الأصدقاء", "التعلم التدريجي والممارسة الآمنة", "المخاطرة مباشرة"],
                correct: 2
              }
            ]
          }
        },
        {
          id: 105,
          title: "تعلم الاستثمار من الصفر",
          titleEn: "Learn Investment from Scratch",
          description: "دليل شامل لتعلم الاستثمار للمبتدئين",
          icon: BookOpen,
          color: "bg-emerald-500",
          difficulty: "سهل",
          points: 20,
          duration: "10 دقائق",
          category: 'investment-lessons',
          type: 'video',
          content: {
            videoUrl: "https://youtu.be/gTypkFMzQlQ?si=MkyDJnCEkozwIWk2",
            sections: [
              "مقدمة في الاستثمار",
              "الأساسيات المهمة",
              "البداية الصحيحة",
              "نصائح للمبتدئين"
            ]
          }
        },
        {
          id: 106,
          title: "استراتيجيات الاستثمار للشباب",
          titleEn: "Investment Strategies for Youth",
          description: "تعلم أفضل الاستراتيجيات المناسبة للشباب",
          icon: Target,
          color: "bg-cyan-500",
          difficulty: "متوسط",
          points: 25,
          duration: "12 دقيقة",
          category: 'investment-lessons',
          type: 'video',
          content: {
            videoUrl: "https://youtu.be/j0_P6q92NCg?si=7glTZo0nGn7N-jHa",
            sections: [
              "استراتيجيات مناسبة للشباب",
              "التخطيط المالي",
              "إدارة المخاطر",
              "بناء الثروة تدريجياً"
            ]
          }
        },
        {
          id: 107,
          title: "قصص نجاح في الاستثمار",
          titleEn: "Investment Success Stories",
          description: "تعرف على قصص نجاح ملهمة في عالم الاستثمار",
          icon: Star,
          color: "bg-amber-500",
          difficulty: "متوسط",
          points: 30,
          duration: "15 دقيقة",
          category: 'investment-lessons',
          type: 'video',
          content: {
            videoUrl: "https://youtu.be/BrMPLJbd90Y?si=zYxpnrGDEte15D7r",
            sections: [
              "قصص نجاح حقيقية",
              "الدروس المستفادة",
              "كيف بدأوا؟",
              "نصائح من الناجحين"
            ]
          }
        }
      ]
    },
    
    // Educational Lessons - Savings Subsection
    {
      id: 'savings-lessons',
      title: 'دروس الادخار',
      titleEn: 'Savings Lessons',
      description: 'تعلم فن الادخار ووضع الخطط المالية لتحقيق أهدافك',
      icon: Wallet,
      color: 'from-blue-400 to-cyan-500',
      totalLessons: 3,
      completedLessons: learningData.categoryProgress?.['savings-lessons']?.completed || 0,
      lessons: [
        {
          id: 7,
          title: "لماذا ندخر؟",
          titleEn: "Why Save Money?",
          description: "أهمية الادخار وفوائده في الحياة",
          icon: PiggyBank,
          color: "bg-green-500",
          difficulty: "سهل",
          points: 15,
          duration: "8 دقائق",
          category: 'savings-lessons',
          type: 'video',
          content: {
            sections: [
              "أهمية الادخار",
              "الأهداف قصيرة وطويلة المدى",
              "الأمان المالي",
              "تحقيق الأحلام"
            ]
          }
        },
        {
          id: 8,
          title: "وضع أهداف الادخار",
          titleEn: "Setting Savings Goals",
          description: "كيف تضع أهدافاً ذكية وقابلة للتحقيق",
          icon: Target,
          color: "bg-blue-500",
          difficulty: "متوسط",
          points: 25,
          duration: "12 دقيقة",
          category: 'savings-lessons',
          type: 'interactive',
          content: {
            sections: [
              "الأهداف الذكية SMART",
              "الأهداف قصيرة المدى",
              "الأهداف طويلة المدى",
              "تتبع التقدم"
            ]
          }
        },
        {
          id: 9,
          title: "طرق الادخار",
          titleEn: "Saving Methods",
          description: "تقنيات وطرق مختلفة لادخار المال بفعالية",
          icon: Banknote,
          color: "bg-purple-500",
          difficulty: "متوسط",
          points: 20,
          duration: "10 دقائق",
          category: 'savings-lessons',
          type: 'quiz',
          content: {
            quiz: [
              {
                question: "ما هي أفضل طريقة لادخار جزء من مصروفك؟",
                options: ["ادخار ما يتبقى", "ادخار مبلغ ثابت أولاً", "الادخار أحياناً", "عدم الادخار"],
                correct: 1
              },
              {
                question: "كم يُنصح بادخاره من المصروف الشهري؟",
                options: ["5%", "10-20%", "50%", "كل المصروف"],
                correct: 1
              }
            ]
          }
        }
      ]
    },
    {
      id: 'money-basics',
      title: 'أساسيات إدارة المال',
      titleEn: 'Money Management Basics',
      description: 'تعلم المفاهيم الأساسية حول المال وكيفية إدارته بذكاء',
      icon: Coins,
      color: 'from-yellow-400 to-orange-500',
      totalLessons: 6,
      completedLessons: learningData.categoryProgress?.['money-basics']?.completed || 0,
      lessons: [
        {
          id: 1,
          title: "ما هو المال؟",
          titleEn: "What is Money?",
          description: "تعرف على تاريخ المال وأشكاله المختلفة من المقايضة إلى العملات الرقمية",
          icon: Coins,
          color: "bg-yellow-500",
          difficulty: "سهل",
          points: 10,
          duration: "8 دقائق",
          category: 'money-basics',
          type: 'video',
          content: {
            sections: [
              "تاريخ المال والمقايضة",
              "العملات المعدنية والورقية",
              "العملات الرقمية الحديثة",
              "الريال السعودي وفئاته"
            ]
          }
        },
        {
          id: 2,
          title: "قيمة المال",
          titleEn: "Value of Money",
          description: "فهم كيفية تحديد قيمة الأشياء ومقارنة الأسعار",
          icon: DollarSign,
          color: "bg-green-500",
          difficulty: "سهل",
          points: 15,
          duration: "7 دقائق",
          category: 'money-basics',
          type: 'interactive',
          content: {
            sections: [
              "مفهوم القيمة والسعر",
              "مقارنة الأسعار",
              "العروض والخصومات",
              "القيمة مقابل المال"
            ]
          }
        },
        {
          id: 3,
          title: "أنواع المال",
          titleEn: "Types of Money",
          description: "النقد، البطاقات، والمحفظة الرقمية - تعرف على جميع أشكال المال",
          icon: CreditCard,
          color: "bg-blue-500",
          difficulty: "متوسط",
          points: 20,
          duration: "10 دقائق",
          category: 'money-basics',
          type: 'video',
          content: {
            sections: [
              "النقد الورقي والمعدني",
              "البطاقات المصرفية",
              "المحافظ الرقمية",
              "التحويلات الإلكترونية"
            ]
          }
        },
        {
          id: 4,
          title: "كيف نكسب المال؟",
          titleEn: "How to Earn Money?",
          description: "طرق كسب المال المناسبة للأطفال والمراهقين",
          icon: TrendingUp,
          color: "bg-purple-500",
          difficulty: "متوسط",
          points: 25,
          duration: "12 دقائق",
          category: 'money-basics',
          type: 'interactive',
          content: {
            sections: [
              "المصروف الشهري",
              "المكافآت على الأعمال",
              "بيع الأشياء غير المستخدمة",
              "المواهب والهوايات المفيدة"
            ]
          }
        },
        {
          id: 5,
          title: "إنفاق المال بحكمة",
          titleEn: "Spending Money Wisely",
          description: "تعلم كيف تنفق أموالك بذكاء وتتجنب الإسراف",
          icon: Wallet,
          color: "bg-red-500",
          difficulty: "متوسط",
          points: 20,
          duration: "9 دقائق",
          category: 'money-basics',
          type: 'quiz',
          content: {
            quiz: [
              {
                question: "ما هو أهم شيء يجب فعله قبل شراء شيء باهظ الثمن؟",
                options: ["الشراء فوراً", "التفكير والمقارنة", "استعارة المال", "تجاهل السعر"],
                correct: 1
              },
              {
                question: "أيهما أفضل عند الرغبة في شراء لعبة جديدة؟",
                options: ["الشراء بأسرع وقت", "الانتظار والتوفير", "طلبها من الأهل", "استعارتها من الأصدقاء"],
                correct: 1
              }
            ]
          }
        },
        {
          id: 6,
          title: "حماية الأموال",
          titleEn: "Protecting Money",
          description: "كيف تحافظ على أموالك آمنة من الضياع والسرقة",
          icon: Shield,
          color: "bg-indigo-500",
          difficulty: "صعب",
          points: 30,
          duration: "11 دقائق",
          category: 'money-basics',
          type: 'challenge',
          content: {
            sections: [
              "حفظ النقود في مكان آمن",
              "استخدام البطاقات بأمان",
              "عدم مشاركة المعلومات المالية",
              "التعامل مع المحتالين"
            ]
          }
        }
      ]
    },
    {
      id: 'savings-planning',
      title: 'الادخار والتخطيط',
      titleEn: 'Savings and Planning',
      description: 'تعلم فن الادخار ووضع الخطط المالية لتحقيق أهدافك',
      icon: PiggyBank,
      color: 'from-green-400 to-blue-500',
      totalLessons: 5,
      completedLessons: learningData.categoryProgress?.['savings-planning']?.completed || 0,
      lessons: [
        {
          id: 7,
          title: "لماذا ندخر؟",
          titleEn: "Why Save Money?",
          description: "أهمية الادخار وفوائده في الحياة",
          icon: PiggyBank,
          color: "bg-green-500",
          difficulty: "سهل",
          points: 15,
          duration: "8 دقائق",
          category: 'savings-planning',
          type: 'video',
          content: {
            sections: [
              "أهمية الادخار",
              "الأهداف قصيرة وطويلة المدى",
              "الأمان المالي",
              "تحقيق الأحلام"
            ]
          }
        },
        {
          id: 8,
          title: "وضع أهداف الادخار",
          titleEn: "Setting Savings Goals",
          description: "كيف تضع أهدافاً ذكية وقابلة للتحقيق",
          icon: Target,
          color: "bg-blue-500",
          difficulty: "متوسط",
          points: 25,
          duration: "12 دقائق",
          category: 'savings-planning',
          type: 'interactive',
          content: {
            sections: [
              "الأهداف الذكية SMART",
              "الأهداف قصيرة المدى",
              "الأهداف طويلة المدى",
              "تتبع التقدم"
            ]
          }
        },
        {
          id: 9,
          title: "طرق الادخار",
          titleEn: "Saving Methods",
          description: "تقنيات وطرق مختلفة لادخار المال بفعالية",
          icon: Banknote,
          color: "bg-purple-500",
          difficulty: "متوسط",
          points: 20,
          duration: "10 دقائق",
          category: 'savings-planning',
          type: 'quiz',
          content: {
            quiz: [
              {
                question: "ما هي أفضل طريقة لادخار جزء من مصروفك؟",
                options: ["ادخار ما يتبقى", "ادخار مبلغ ثابت أولاً", "الادخار أحياناً", "عدم الادخار"],
                correct: 1
              },
              {
                question: "كم يُنصح بادخاره من المصروف الشهري؟",
                options: ["5%", "10-20%", "50%", "كل المصروف"],
                correct: 1
              }
            ]
          }
        },
        {
          id: 10,
          title: "الحصالة الذكية",
          titleEn: "Smart Piggy Bank",
          description: "استخدام التكنولوجيا في الادخار والتتبع",
          icon: Gamepad2,
          color: "bg-cyan-500",
          difficulty: "متوسط",
          points: 25,
          duration: "9 دقائق",
          category: 'savings-planning',
          type: 'interactive',
          content: {
            sections: [
              "الحصالة التقليدية مقابل الرقمية",
              "تطبيقات الادخار",
              "تتبع الأهداف",
              "المكافآت والتحفيز"
            ]
          }
        },
        {
          id: 11,
          title: "التحديات المالية",
          titleEn: "Financial Challenges",
          description: "كيف تتعامل مع التحديات التي تواجه خطة الادخار",
          icon: Trophy,
          color: "bg-orange-500",
          difficulty: "صعب",
          points: 30,
          duration: "13 دقائق",
          category: 'savings-planning',
          type: 'challenge',
          content: {
            sections: [
              "التعامل مع الإغراءات",
              "الطوارئ المالية",
              "تعديل الخطط",
              "الصبر والمثابرة"
            ]
          }
        }
      ]
    },
    {
      id: 'investment-kids',
      title: 'الاستثمار للأطفال',
      titleEn: 'Investment for Children',
      description: 'مفاهيم الاستثمار البسيطة وكيفية تنمية المال',
      icon: TrendingUp,
      color: 'from-purple-400 to-pink-500',
      totalLessons: 4,
      completedLessons: learningData.categoryProgress?.['investment-kids']?.completed || 0,
      lessons: [
        {
          id: 12,
          title: "ما هو الاستثمار؟",
          titleEn: "What is Investment?",
          description: "المفهوم البسيط للاستثمار وكيف ينمو المال",
          icon: TrendingUp,
          color: "bg-purple-500",
          difficulty: "متوسط",
          points: 25,
          duration: "10 دقائق",
          category: 'investment-kids',
          type: 'video',
          content: {
            sections: [
              "مفهوم الاستثمار البسيط",
              "الفرق بين الادخار والاستثمار",
              "كيف ينمو المال",
              "المخاطر والعوائد"
            ]
          }
        },
        {
          id: 13,
          title: "أنواع الاستثمار البسيطة",
          titleEn: "Simple Investment Types",
          description: "استثمارات آمنة ومناسبة للمبتدئين",
          icon: Star,
          color: "bg-pink-500",
          difficulty: "متوسط",
          points: 30,
          duration: "12 دقائق",
          category: 'investment-kids',
          type: 'interactive',
          content: {
            sections: [
              "حسابات التوفير",
              "الودائع البنكية",
              "الصناديق الاستثمارية",
              "الذهب والمعادن الثمينة"
            ]
          }
        },
        {
          id: 14,
          title: "الفوائد المركبة",
          titleEn: "Compound Interest",
          description: "سحر الفوائد المركبة وقوة الوقت في الاستثمار",
          icon: Calculator,
          color: "bg-indigo-500",
          difficulty: "صعب",
          points: 35,
          duration: "15 دقائق",
          category: 'investment-kids',
          type: 'quiz',
          content: {
            quiz: [
              {
                question: "إذا استثمرت 100 ريال بفائدة 10% سنوياً، كم ستصبح بعد سنتين؟",
                options: ["110 ريال", "120 ريال", "121 ريال", "130 ريال"],
                correct: 2
              },
              {
                question: "ما هو أهم عامل في نجاح الاستثمار؟",
                options: ["المبلغ الكبير", "الوقت الطويل", "الحظ", "التوقيت المثالي"],
                correct: 1
              }
            ]
          }
        },
        {
          id: 15,
          title: "بناء محفظة استثمارية صغيرة",
          titleEn: "Building a Small Portfolio",
          description: "كيف تبدأ محفظتك الاستثمارية الأولى",
          icon: Wallet,
          color: "bg-teal-500",
          difficulty: "صعب",
          points: 40,
          duration: "18 دقائق",
          category: 'investment-kids',
          type: 'challenge',
          content: {
            sections: [
              "تنويع الاستثمارات",
              "البدء بمبالغ صغيرة",
              "المراجعة الدورية",
              "التعلم المستمر"
            ]
          }
        }
      ]
    },
    {
      id: 'digital-security',
      title: 'الأمان الرقمي',
      titleEn: 'Digital Security',
      description: 'حماية أموالك ومعلوماتك في العالم الرقمي',
      icon: Shield,
      color: 'from-red-400 to-orange-500',
      totalLessons: 4,
      completedLessons: learningData.categoryProgress?.['digital-security']?.completed || 0,
      lessons: [
        {
          id: 16,
          title: "أمان المعلومات المالية",
          titleEn: "Financial Information Security",
          description: "كيف تحمي معلوماتك المالية من المحتالين",
          icon: Shield,
          color: "bg-red-500",
          difficulty: "متوسط",
          points: 25,
          duration: "11 دقائق",
          category: 'digital-security',
          type: 'video',
          content: {
            sections: [
              "حماية كلمات المرور",
              "عدم مشاركة المعلومات",
              "التعرف على المحتالين",
              "الإبلاغ عن الاحتيال"
            ]
          }
        },
        {
          id: 17,
          title: "التسوق الآمن عبر الإنترنت",
          titleEn: "Safe Online Shopping",
          description: "قواعد التسوق الآمن في المتاجر الإلكترونية",
          icon: CreditCard,
          color: "bg-orange-500",
          difficulty: "متوسط",
          points: 30,
          duration: "13 دقائق",
          category: 'digital-security',
          type: 'interactive',
          content: {
            sections: [
              "المواقع الموثوقة",
              "طرق الدفع الآمنة",
              "قراءة التقييمات",
              "حماية البيانات الشخصية"
            ]
          }
        },
        {
          id: 18,
          title: "الألعاب والمشتريات الرقمية",
          titleEn: "Games and Digital Purchases",
          description: "كيف تتجنب الإنفاق المفرط في الألعاب والتطبيقات",
          icon: Gamepad2,
          color: "bg-purple-500",
          difficulty: "سهل",
          points: 20,
          duration: "9 دقائق",
          category: 'digital-security',
          type: 'quiz',
          content: {
            quiz: [
              {
                question: "ما يجب فعله قبل شراء شيء في لعبة؟",
                options: ["الشراء مباشرة", "سؤال الأهل", "استعارة المال", "تجاهل الأمر"],
                correct: 1
              },
              {
                question: "كيف تتجنب الإنفاق المفرط في الألعاب؟",
                options: ["وضع حدود للإنفاق", "الشراء بحرية", "استخدام بطاقة الوالدين", "تجاهل الأسعار"],
                correct: 0
              }
            ]
          }
        },
        {
          id: 19,
          title: "الخصوصية المالية",
          titleEn: "Financial Privacy",
          description: "أهمية الحفاظ على خصوصية معلوماتك المالية",
          icon: Lock,
          color: "bg-gray-500",
          difficulty: "صعب",
          points: 35,
          duration: "14 دقائق",
          category: 'digital-security',
          type: 'challenge',
          content: {
            sections: [
              "أهمية الخصوصية",
              "مخاطر مشاركة المعلومات",
              "إعدادات الخصوصية",
              "التعامل مع الطلبات المشبوهة"
            ]
          }
        }
      ]
    },
    {
      id: 'budgeting-skills',
      title: 'مهارات إعداد الميزانية',
      titleEn: 'Budgeting Skills',
      description: 'تعلم كيفية إعداد الميزانية الشخصية وإدارة الأموال',
      icon: Calculator,
      color: 'from-blue-400 to-cyan-500',
      totalLessons: 5,
      completedLessons: learningData.categoryProgress?.['budgeting-skills']?.completed || 0,
      lessons: [
        {
          id: 20,
          title: "ما هي الميزانية؟",
          titleEn: "What is a Budget?",
          description: "تعرف على مفهوم الميزانية وأهميتها في إدارة المال",
          icon: Calculator,
          color: "bg-blue-500",
          difficulty: "سهل",
          points: 15,
          duration: "8 دقائق",
          category: 'budgeting-skills',
          type: 'video',
          content: {
            sections: [
              "تعريف الميزانية",
              "أهمية التخطيط المالي",
              "الدخل مقابل المصروفات",
              "توازن الميزانية"
            ]
          }
        },
        {
          id: 21,
          title: "الحاجات مقابل الرغبات",
          titleEn: "Needs vs Wants",
          description: "كيف تميز بين ما تحتاجه وما تريده",
          icon: Lightbulb,
          color: "bg-yellow-500",
          difficulty: "سهل",
          points: 20,
          duration: "10 دقائق",
          category: 'budgeting-skills',
          type: 'interactive',
          content: {
            sections: [
              "تعريف الحاجات الأساسية",
              "فهم الرغبات",
              "ترتيب الأولويات",
              "اتخاذ قرارات ذكية"
            ]
          }
        },
        {
          id: 22,
          title: "إعداد ميزانية بسيطة",
          titleEn: "Creating a Simple Budget",
          description: "خطوات عملية لإعداد ميزانيتك الشخصية الأولى",
          icon: FileText,
          color: "bg-green-500",
          difficulty: "متوسط",
          points: 30,
          duration: "15 دقائق",
          category: 'budgeting-skills',
          type: 'interactive',
          content: {
            sections: [
              "حساب الدخل الشهري",
              "تحديد المصروفات الثابتة",
              "تخصيص مبلغ للادخار",
              "مبلغ للأنشطة الترفيهية"
            ]
          }
        },
        {
          id: 23,
          title: "تتبع المصروفات",
          titleEn: "Expense Tracking",
          description: "كيف تسجل وتتبع مصروفاتك اليومية",
          icon: Brain,
          color: "bg-purple-500",
          difficulty: "متوسط",
          points: 25,
          duration: "12 دقائق",
          category: 'budgeting-skills',
          type: 'quiz',
          content: {
            quiz: [
              {
                question: "لماذا من المهم تسجيل مصروفاتك؟",
                options: ["لمعرفة أين يذهب المال", "لإظهار الأصدقاء", "لملء الوقت", "لا أهمية لذلك"],
                correct: 0
              },
              {
                question: "كم مرة يجب مراجعة ميزانيتك؟",
                options: ["مرة في السنة", "شهرياً", "لا نحتاج مراجعة", "عند نفاد المال فقط"],
                correct: 1
              }
            ]
          }
        },
        {
          id: 24,
          title: "تعديل الميزانية",
          titleEn: "Adjusting Your Budget",
          description: "كيف تعدل ميزانيتك عندما تتغير ظروفك",
          icon: Users,
          color: "bg-cyan-500",
          difficulty: "صعب",
          points: 35,
          duration: "16 دقائق",
          category: 'budgeting-skills',
          type: 'challenge',
          content: {
            sections: [
              "متى نحتاج لتعديل الميزانية",
              "كيفية زيادة الدخل",
              "تقليل المصروفات غير الضرورية",
              "التخطيط للطوارئ"
            ]
          }
        }
      ]
    },
    {
      id: 'interactive-stories',
      title: 'القصص التفاعلية',
      titleEn: 'Interactive Stories',
      description: 'قصص مشوقة تعلمك المال والادخار بطريقة ممتعة',
      icon: BookOpen,
      color: 'from-pink-400 to-purple-500',
      totalLessons: 4,
      completedLessons: learningData.categoryProgress?.['interactive-stories']?.completed || 0,
      lessons: [
        {
          id: 25,
          title: "قصة أحمد والحصالة السحرية",
          titleEn: "Ahmed and the Magic Piggy Bank",
          description: "تابع مغامرة أحمد مع حصالته السحرية وتعلم قيمة الادخار",
          icon: BookOpen,
          color: "bg-pink-500",
          difficulty: "سهل",
          points: 20,
          duration: "15 دقيقة",
          category: 'interactive-stories',
          type: 'interactive',
          content: {
            sections: [
              "أحمد يجد الحصالة السحرية",
              "الدرس الأول: الادخار اليومي",
              "التحدي الأول: مقاومة الإغراءات",
              "الجائزة الكبرى: تحقيق الهدف"
            ]
          }
        },
        {
          id: 26,
          title: "مغامرة سارة في مول التسوق",
          titleEn: "Sara's Shopping Mall Adventure",
          description: "ساعد سارة على اتخاذ قرارات شراء ذكية في رحلة التسوق",
          icon: FileText,
          color: "bg-purple-500",
          difficulty: "متوسط",
          points: 25,
          duration: "18 دقيقة",
          category: 'interactive-stories',
          type: 'interactive',
          content: {
            sections: [
              "دخول المول مع الميزانية",
              "مقارنة الأسعار والجودة",
              "اتخاذ قرارات الشراء",
              "العودة بالمال المتبقي"
            ]
          }
        },
        {
          id: 27,
          title: "حكاية خالد ومشروع الليموناضة",
          titleEn: "Khalid's Lemonade Business",
          description: "تعلم مع خالد كيف يبدأ مشروعه الصغير ويحقق الأرباح",
          icon: TrendingUp,
          color: "bg-yellow-500",
          difficulty: "متوسط",
          points: 30,
          duration: "20 دقيقة",
          category: 'interactive-stories',
          type: 'challenge',
          content: {
            sections: [
              "فكرة المشروع والتخطيط",
              "حساب التكاليف والأرباح",
              "التسويق وجذب الزبائن",
              "توسيع المشروع وتطويره"
            ]
          }
        },
        {
          id: 28,
          title: "رحلة فاطمة لحل اللغز المالي",
          titleEn: "Fatima's Financial Mystery",
          description: "انضم لفاطمة في حل الألغاز المالية واكتشاف أسرار الثروة",
          icon: Brain,
          color: "bg-indigo-500",
          difficulty: "صعب",
          points: 35,
          duration: "22 دقيقة",
          category: 'interactive-stories',
          type: 'quiz',
          content: {
            quiz: [
              {
                question: "ما هو سر نجاح فاطمة في حل اللغز المالي؟",
                options: ["الحظ", "التخطيط والصبر", "المساعدة من الآخرين", "الأموال الكثيرة"],
                correct: 1
              },
              {
                question: "أي استراتيجية استخدمتها فاطمة لحل المشكلة؟",
                options: ["التفكير السريع", "التحليل المنطقي", "التخمين", "السؤال فقط"],
                correct: 1
              }
            ]
          }
        }
      ]
    },
    {
      id: 'digital-police-game',
      title: 'لعبة الشرطي الرقمي',
      titleEn: 'Digital Police Game',
      description: 'احم نفسك من المحتالين والمخاطر الرقمية مع الشرطي الرقمي',
      icon: Shield,
      color: 'from-blue-400 to-indigo-600',
      totalLessons: 3,
      completedLessons: learningData.categoryProgress?.['digital-police-game']?.completed || 0,
      lessons: [
        {
          id: 29,
          title: "تدريب الشرطي الرقمي",
          titleEn: "Digital Police Training",
          description: "تعلم كيف تصبح شرطياً رقمياً وتحمي معلوماتك",
          icon: Shield,
          color: "bg-blue-500",
          difficulty: "سهل",
          points: 25,
          duration: "15 دقيقة",
          category: 'digital-police-game',
          type: 'interactive',
          content: {
            sections: [
              "ما هو الشرطي الرقمي؟",
              "التعرف على المخاطر الرقمية",
              "أدوات الحماية الأساسية",
              "خطة الاستجابة للطوارئ"
            ]
          }
        },
        {
          id: 30,
          title: "مهمة القبض على المحتال",
          titleEn: "Catch the Scammer Mission",
          description: "مهمة تفاعلية للقبض على المحتالين وحماية الآخرين",
          icon: Users,
          color: "bg-indigo-500",
          difficulty: "متوسط",
          points: 35,
          duration: "20 دقيقة",
          category: 'digital-police-game',
          type: 'challenge',
          content: {
            sections: [
              "تحديد المحتال المشبوه",
              "جمع الأدلة الرقمية",
              "اتخاذ إجراء الحماية",
              "إبلاغ السلطات المختصة"
            ]
          }
        },
        {
          id: 31,
          title: "اختبار الشرطي الرقمي المحترف",
          titleEn: "Professional Digital Police Test",
          description: "اختبار شامل لتصبح شرطياً رقمياً محترفاً",
          icon: Award,
          color: "bg-purple-500",
          difficulty: "صعب",
          points: 50,
          duration: "25 دقيقة",
          category: 'digital-police-game',
          type: 'quiz',
          content: {
            quiz: [
              {
                question: "كيف تتعامل مع رسالة مشبوهة تطلب معلوماتك المالية؟",
                options: ["إرسال المعلومات فوراً", "تجاهل الرسالة وحذفها", "الرد بسؤال المرسل", "إعطاء معلومات جزئية"],
                correct: 1
              },
              {
                question: "ما هي أول خطوة عند اكتشاف محتال رقمي؟",
                options: ["مواجهته مباشرة", "توثيق الأدلة", "إخبار الأصدقاء", "تجاهل الأمر"],
                correct: 1
              },
              {
                question: "أي من هذه المعلومات يجب عدم مشاركتها أبداً؟",
                options: ["اسمك الأول", "كلمة مرور الحساب", "مدرستك", "هوايتك المفضلة"],
                correct: 1
              }
            ]
          }
        }
      ]
    },
    {
      id: 'interactive-games',
      title: 'الألعاب التفاعلية',
      titleEn: 'Interactive Games',
      description: 'ألعاب ممتعة تعلمك إدارة المال والحساب والادخار',
      icon: Gamepad2,
      color: 'from-green-400 to-teal-500',
      totalLessons: 5,
      completedLessons: learningData.categoryProgress?.['interactive-games']?.completed || 0,
      lessons: [
        {
          id: 32,
          title: "لعبة صيد العملات",
          titleEn: "Coin Catching Game",
          description: "اصطد العملات الذهبية واجمع أكبر عدد من النقاط",
          icon: Coins,
          color: "bg-yellow-500",
          difficulty: "سهل",
          points: 15,
          duration: "10 دقائق",
          category: 'interactive-games',
          type: 'interactive',
          content: {
            sections: [
              "قواعد اللعبة",
              "مستويات الصعوبة",
              "العملات الخاصة والمكافآت",
              "تسجيل أفضل النتائج"
            ]
          }
        },
        {
          id: 33,
          title: "تحدي الادخار السريع",
          titleEn: "Speed Saving Challenge",
          description: "تحدى نفسك في ادخار أكبر مبلغ في أقل وقت",
          icon: PiggyBank,
          color: "bg-green-500",
          difficulty: "متوسط",
          points: 25,
          duration: "12 دقيقة",
          category: 'interactive-games',
          type: 'challenge',
          content: {
            sections: [
              "إعداد هدف الادخار",
              "استراتيجيات الادخار السريع",
              "مواجهة التحديات والإغراءات",
              "الوصول للهدف والاحتفال"
            ]
          }
        },
        {
          id: 34,
          title: "لعبة مطابقة العملات",
          titleEn: "Money Matching Game",
          description: "اربط العملات بقيمها الصحيحة واكتشف عملات العالم",
          icon: CreditCard,
          color: "bg-blue-500",
          difficulty: "سهل",
          points: 20,
          duration: "8 دقائق",
          category: 'interactive-games',
          type: 'interactive',
          content: {
            sections: [
              "عملات المملكة العربية السعودية",
              "عملات دول الخليج",
              "العملات العالمية الشهيرة",
              "تحدي السرعة في المطابقة"
            ]
          }
        },
        {
          id: 35,
          title: "محاكي المتجر الذكي",
          titleEn: "Smart Store Simulator",
          description: "أدر متجرك الخاص واتخذ قرارات تجارية ذكية",
          icon: Users,
          color: "bg-purple-500",
          difficulty: "صعب",
          points: 40,
          duration: "25 دقيقة",
          category: 'interactive-games',
          type: 'challenge',
          content: {
            sections: [
              "تأسيس المتجر ووضع الأسعار",
              "إدارة المخزون والموردين",
              "خدمة العملاء وتحقيق الرضا",
              "تطوير المتجر وزيادة الأرباح"
            ]
          }
        },
        {
          id: 36,
          title: "مسابقة عبقري المال",
          titleEn: "Money Genius Quiz",
          description: "اختبر معلوماتك المالية في مسابقة شاملة ومثيرة",
          icon: Brain,
          color: "bg-red-500",
          difficulty: "صعب",
          points: 45,
          duration: "30 دقيقة",
          category: 'interactive-games',
          type: 'quiz',
          content: {
            quiz: [
              {
                question: "إذا اشتريت لعبة بـ 50 ريال وبعتها بـ 70 ريال، كم ربحت؟",
                options: ["10 ريال", "20 ريال", "30 ريال", "40 ريال"],
                correct: 1
              },
              {
                question: "ما هي أفضل طريقة لادخار 100 ريال في شهر؟",
                options: ["ادخار 100 ريال في آخر يوم", "ادخار 25 ريال كل أسبوع", "ادخار 50 ريال كل أسبوعين", "عدم الادخار"],
                correct: 1
              },
              {
                question: "أي من هذه يعتبر استثماراً جيداً للأطفال؟",
                options: ["شراء الألعاب", "حساب الادخار", "الحلويات", "الألعاب الإلكترونية"],
                correct: 1
              }
            ]
          }
        }
      ]
    }
  ];

  const achievements = [
    { name: "بداية التعلم", icon: BookOpen, earned: (Array.isArray(learningData.completedLessons) ? learningData.completedLessons.length : 0) >= 1, description: "أكمل درسك الأول" },
    { name: "متعلم نشيط", icon: Star, earned: (Array.isArray(learningData.completedLessons) ? learningData.completedLessons.length : 0) >= 5, description: "أكمل 5 دروس" },
    { name: "خبير مالي صغير", icon: Trophy, earned: (Array.isArray(learningData.completedLessons) ? learningData.completedLessons.length : 0) >= 10, description: "أكمل 10 دروس" },
    { name: "ماستر التوفير", icon: Award, earned: (Array.isArray(learningData.completedLessons) ? learningData.completedLessons.length : 0) >= 15, description: "أكمل 15 درس" },
    { name: "أسطورة المال", icon: DollarSign, earned: (Array.isArray(learningData.completedLessons) ? learningData.completedLessons.length : 0) >= 20, description: "أكمل 20 درس" },
    { name: "عبقري الاستثمار", icon: TrendingUp, earned: learningData.totalPoints >= 500, description: "احصل على 500 نقطة" },
  ];

  const getLessonStatus = (lesson: Lesson) => {
    const completedLessons = Array.isArray(learningData.completedLessons) ? learningData.completedLessons : [];
    const isCompleted = completedLessons.includes(lesson.id);
    if (isCompleted) return "completed";
    
    // Check if previous lessons in category are completed
    const categoryLessons = categories
      .find(cat => cat.id === lesson.category)?.lessons
      .sort((a, b) => a.id - b.id) || [];
    
    const lessonIndex = categoryLessons.findIndex(l => l.id === lesson.id);
    const previousLessons = categoryLessons.slice(0, lessonIndex);
    const allPreviousCompleted = previousLessons.every(l => completedLessons.includes(l.id));
    
    return allPreviousCompleted ? "available" : "locked";
  };

  const handleQuizAnswer = (answerIndex: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuizIndex] = answerIndex;
    setUserAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (selectedLesson?.content?.quiz && currentQuizIndex < selectedLesson.content.quiz.length - 1) {
      setCurrentQuizIndex(currentQuizIndex + 1);
    } else {
      // Show results
      setShowResults(true);
    }
  };

  const calculateQuizScore = () => {
    if (!selectedLesson?.content?.quiz) return 0;
    const correctAnswers = userAnswers.filter((answer, index) => 
      answer === selectedLesson.content?.quiz?.[index]?.correct
    ).length;
    return Math.round((correctAnswers / selectedLesson.content.quiz.length) * 100);
  };

  const handleCompleteLesson = () => {
    if (selectedLesson) {
      completeLessonMutation.mutate(selectedLesson.id);
    }
  };

  const totalCompletedLessons = Array.isArray(learningData.completedLessons) ? learningData.completedLessons.length : 0;
  const totalLessons = categories.reduce((sum, cat) => sum + cat.totalLessons, 0);
  const overallProgress = totalLessons > 0 ? (totalCompletedLessons / totalLessons) * 100 : 0;

  return (
    <div className="min-h-screen" style={{
      background: '#FFFFFF',
      position: 'relative'
    }}>
      <ChildrenTopBar />
      <div className="p-3 space-y-4 max-w-md mx-auto">
        {/* Back Button */}
        <div className="flex justify-start">
          <BackButton to="/children" />
        </div>
        
        {!selectedCategory ? (
          <>
            {/* Header */}
            <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
              background: 'linear-gradient(135deg, #00B5A5 0%, #4FC3F7 100%)',
              boxShadow: '0 8px 32px rgba(0, 181, 165, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(16px)'
            }}>
              <CardContent className="p-4 text-center text-white">
                <BookOpen className="h-8 w-8 mx-auto mb-2 drop-shadow-lg" />
                <h1 className="text-lg font-bold mb-1">مدرسة المال الذكية</h1>
                <p className="text-sm opacity-90">رحلتك لتصبح خبيراً في إدارة المال</p>
              </CardContent>
            </Card>

            {/* Progress Overview */}
            <div className="grid grid-cols-3 gap-2">
              <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
                background: 'rgba(255, 255, 255, 0.95)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(16px)'
              }}>
                <CardContent className="p-3 text-center">
                  <Trophy className="h-5 w-5 mx-auto mb-1" style={{ color: '#FF9500' }} />
                  <div className="text-base font-bold" style={{ color: '#FF9500' }}>{learningData.totalPoints}</div>
                  <div className="text-xs text-gray-600">نقطة</div>
                </CardContent>
              </Card>

              <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
                background: 'rgba(255, 255, 255, 0.95)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(16px)'
              }}>
                <CardContent className="p-3 text-center">
                  <CheckCircle className="h-5 w-5 mx-auto mb-1" style={{ color: '#00B5A5' }} />
                  <div className="text-base font-bold" style={{ color: '#00B5A5' }}>{totalCompletedLessons}</div>
                  <div className="text-xs text-gray-600">درس مكتمل</div>
                </CardContent>
              </Card>

              <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
                background: 'rgba(255, 255, 255, 0.95)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(16px)'
              }}>
                <CardContent className="p-3 text-center">
                  <Star className="h-5 w-5 mx-auto mb-1" style={{ color: '#E91E63' }} />
                  <div className="text-base font-bold" style={{ color: '#E91E63' }}>{learningData.streak}</div>
                  <div className="text-xs text-gray-600">يوم متتالي</div>
                </CardContent>
              </Card>
            </div>

            {/* Overall Progress */}
            <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
              background: 'rgba(255, 255, 255, 0.95)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(16px)'
            }}>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-base font-semibold text-gray-800">إجمالي التقدم</h3>
                    <Badge style={{ background: '#00B5A5' }} className="text-white text-xs">
                      المستوى {learningData.currentLevel}
                    </Badge>
                  </div>
                  <Progress value={overallProgress} className="h-3" />
                  <p className="text-xs text-gray-600 text-center">{Math.round(overallProgress)}% مكتمل ({totalCompletedLessons}/{totalLessons})</p>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Award className="h-5 w-5 text-yellow-500" />
                  إنجازاتك
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {achievements.slice(0, 4).map((achievement, index) => (
                    <div
                      key={index}
                      className={`p-2 rounded-lg text-center transition-all ${
                        achievement.earned 
                          ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30 scale-105' 
                          : 'bg-gray-100 dark:bg-gray-800 opacity-50'
                      }`}
                    >
                      <achievement.icon className={`h-5 w-5 mx-auto mb-1 ${achievement.earned ? 'text-yellow-600' : 'text-gray-400'}`} />
                      <div className={`text-xs font-medium ${achievement.earned ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>
                        {achievement.name}
                      </div>
                      {achievement.earned && (
                        <Badge className="mt-1 bg-green-500 text-white text-xs h-4">
                          ✓
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Main Learning Sections */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-gray-800">أقسام التعلم الرئيسية</h2>
              
              {mainSections.map((section) => {
                const progress = section.totalLessons > 0 ? (section.completedLessons / section.totalLessons) * 100 : 0;
                
                return (
                  <Card 
                    key={section.id}
                    className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02] cursor-pointer"
                    style={{
                      background: 'rgba(255, 255, 255, 0.95)',
                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(16px)'
                    }}
                    onClick={() => setSelectedCategory(section.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${section.color} flex items-center justify-center`}>
                          <section.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-base text-gray-800 mb-1">{section.title}</h3>
                          <p className="text-xs text-gray-600 line-clamp-2">{section.description}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-gray-600">{section.completedLessons}/{section.totalLessons} دروس مكتملة</span>
                          <Badge variant="outline" className="text-xs h-5">
                            {Math.round(progress)}%
                          </Badge>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </>
        ) : (
          <>
            {/* Section View */}
            {(() => {
              // Handle main sections
              const mainSection = mainSections.find(section => section.id === selectedCategory);
              
              // Special handling for educational-lessons section
              if (selectedCategory === 'educational-lessons') {
                const educationalCategories = categories.filter(cat => 
                  ['investment-lessons', 'savings-lessons', 'money-basics'].includes(cat.id)
                );
                
                return (
                  <div className="space-y-4">
                    {/* Educational Lessons Header */}
                    <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
                      background: 'linear-gradient(135deg, #10B981, #059669)',
                      boxShadow: '0 8px 32px rgba(16, 185, 129, 0.3)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(16px)'
                    }}>
                      <CardContent className="p-4 text-center text-white">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="absolute top-2 right-2 text-white hover:bg-white/20"
                          onClick={() => setSelectedCategory(null)}
                        >
                          ← العودة
                        </Button>
                        <BookOpen className="h-8 w-8 mx-auto mb-2 drop-shadow-lg" />
                        <h1 className="text-lg font-bold mb-1">الدروس التعليمية</h1>
                        <p className="text-sm opacity-90">تعلم أساسيات المال والاستثمار والادخار</p>
                      </CardContent>
                    </Card>

                    {/* Educational Subsections */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-bold text-gray-800">أقسام الدروس التعليمية</h3>
                      {educationalCategories.map((category) => {
                        const progress = category.totalLessons > 0 ? (category.completedLessons / category.totalLessons) * 100 : 0;
                        
                        return (
                          <Card 
                            key={category.id}
                            className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02] cursor-pointer"
                            style={{
                              background: 'rgba(255, 255, 255, 0.95)',
                              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                              border: '1px solid rgba(255, 255, 255, 0.2)',
                              backdropFilter: 'blur(16px)'
                            }}
                            onClick={() => setSelectedCategory(category.id)}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-center gap-3 mb-3">
                                <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center`}>
                                  <category.icon className="h-5 w-5 text-white" />
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-semibold text-sm text-gray-800 mb-1">{category.title}</h4>
                                  <p className="text-xs text-gray-600">{category.description}</p>
                                </div>
                              </div>
                              
                              <div className="space-y-2">
                                <div className="flex justify-between items-center text-xs">
                                  <span className="text-gray-600">{category.completedLessons}/{category.totalLessons} دروس</span>
                                  <Badge variant="outline" className="text-xs h-4">
                                    {Math.round(progress)}%
                                  </Badge>
                                </div>
                                <Progress value={progress} className="h-1.5" />
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                );
              }
              
              // Handle individual categories
              const category = categories.find(cat => cat.id === selectedCategory);
              if (!category) return null;

              return (
                <div className="space-y-4">
                  {/* Category Header */}
                  <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
                    background: `linear-gradient(135deg, ${category.color.includes('from-') ? category.color.replace('from-', '').replace('to-', ', ') : '#00B5A5, #4FC3F7'})`,
                    boxShadow: '0 8px 32px rgba(0, 181, 165, 0.3)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(16px)'
                  }}>
                    <CardContent className="p-4 text-center text-white">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="absolute top-2 right-2 text-white hover:bg-white/20"
                        onClick={() => setSelectedCategory(null)}
                      >
                        ← العودة
                      </Button>
                      <category.icon className="h-8 w-8 mx-auto mb-2 drop-shadow-lg" />
                      <h1 className="text-lg font-bold mb-1">{category.title}</h1>
                      <p className="text-sm opacity-90">{category.description}</p>
                      
                      <div className="mt-3 space-y-2">
                        <Progress value={(category.completedLessons / category.totalLessons) * 100} className="h-2 bg-white/20" />
                        <div className="text-xs text-[#23252f]">{category.completedLessons}/{category.totalLessons} دروس مكتملة</div>
                      </div>
                    </CardContent>
                  </Card>
                  {/* Category Lessons */}
                  <div className="space-y-3">
                    {category.lessons.map((lesson) => {
                      const status = getLessonStatus(lesson);
                      const isLocked = status === "locked";
                      const isCompleted = status === "completed";
                      const isAvailable = status === "available";

                      return (
                        <Card 
                          key={lesson.id}
                          className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02] cursor-pointer"
                          style={{
                            background: 'rgba(255, 255, 255, 0.95)',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            backdropFilter: 'blur(16px)',
                            opacity: isLocked ? 0.6 : 1
                          }}
                          onClick={() => {
                            console.log('Lesson clicked:', lesson.id, lesson.title, 'Status:', status);
                            if (isAvailable) {
                              // Special handling for Digital Police Game
                              if (lesson.id === 29) {
                                console.log('Navigating to Digital Police game');
                                setLocation('/children/digital-police');
                                return;
                              }
                              setSelectedLesson(lesson);
                              setCurrentQuizIndex(0);
                              setUserAnswers([]);
                              setShowResults(false);
                            } else if (isLocked) {
                              toast({
                                title: "درس مقفل 🔒",
                                description: "يجب إكمال الدروس السابقة أولاً",
                                variant: "destructive",
                              });
                            } else if (isCompleted) {
                              toast({
                                title: "درس مكتمل ✅",
                                description: "لقد أكملت هذا الدرس بالفعل!",
                              });
                            }
                          }}
                        >
                          <CardContent className="p-3">
                            <div className="flex items-center gap-3">
                              {/* Lesson Icon & Type */}
                              <div className={`w-10 h-10 rounded-lg ${lesson.color} flex items-center justify-center relative ${isLocked ? 'grayscale' : ''}`}>
                                {isLocked ? (
                                  <Lock className="h-5 w-5 text-white" />
                                ) : isCompleted ? (
                                  <CheckCircle className="h-5 w-5 text-white" />
                                ) : (
                                  <lesson.icon className="h-5 w-5 text-white" />
                                )}
                                
                                {/* Type indicator */}
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                                  {lesson.type === 'video' && <Video className="h-2 w-2 text-gray-600" />}
                                  {lesson.type === 'quiz' && <Brain className="h-2 w-2 text-gray-600" />}
                                  {lesson.type === 'interactive' && <Gamepad2 className="h-2 w-2 text-gray-600" />}
                                  {lesson.type === 'challenge' && <Trophy className="h-2 w-2 text-gray-600" />}
                                </div>
                              </div>

                              {/* Lesson Info */}
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-semibold text-sm text-gray-800">{lesson.title}</h3>
                                  {isCompleted && <Star className="h-3 w-3 text-yellow-500" />}
                                </div>
                                <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                                  {lesson.description.length > 60 ? lesson.description.substring(0, 60) + '...' : lesson.description}
                                </p>
                                <div className="flex items-center gap-2 text-xs">
                                  <Badge variant="outline" className="text-xs h-5">
                                    {lesson.difficulty}
                                  </Badge>
                                  <span className="text-gray-500">⏱ {lesson.duration}</span>
                                  <span style={{ color: '#00B5A5' }} className="font-semibold">+{lesson.points} نقطة</span>
                                </div>
                              </div>

                              {/* Action Button */}
                              <div className="text-center">
                                {isCompleted ? (
                                  <Badge className="bg-green-500 text-white">
                                    <CheckCircle className="h-3 w-3 ml-1" />
                                    مكتمل
                                  </Badge>
                                ) : isAvailable ? (
                                  <Button size="sm" className="h-7 text-xs px-2" style={{ background: '#00B5A5' }}>
                                    <Play className="h-3 w-3 ml-1" />
                                    ابدأ
                                  </Button>
                                ) : (
                                  <Lock className="h-5 w-5 text-gray-400" />
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </>
        )}

        {/* Lesson Modal */}
        {selectedLesson && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div className="text-center">
                    <selectedLesson.icon className={`h-16 w-16 mx-auto mb-4 p-3 rounded-full ${selectedLesson.color} text-white`} />
                    <h2 className="text-2xl font-bold mb-2">{selectedLesson.title}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{selectedLesson.description}</p>
                  </div>

                  {/* Lesson Type Indicator */}
                  <div className="flex justify-center">
                    <Badge variant="outline" className="text-sm">
                      {selectedLesson.type === 'video' && '📹 درس فيديو'}
                      {selectedLesson.type === 'quiz' && '🧠 اختبار'}
                      {selectedLesson.type === 'interactive' && '🎮 درس تفاعلي'}
                      {selectedLesson.type === 'challenge' && '🏆 تحدي'}
                    </Badge>
                  </div>

                  {/* Quiz Content */}
                  {selectedLesson.type === 'quiz' && selectedLesson.content?.quiz && !showResults && (
                    <div className="space-y-4">
                      <div className="text-center">
                        <h3 className="text-lg font-semibold mb-2">
                          السؤال {currentQuizIndex + 1} من {selectedLesson.content.quiz.length}
                        </h3>
                        <Progress value={((currentQuizIndex + 1) / selectedLesson.content.quiz.length) * 100} className="mb-4" />
                      </div>
                      
                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <h4 className="font-semibold text-lg mb-4">
                          {selectedLesson.content.quiz[currentQuizIndex].question}
                        </h4>
                        
                        <div className="space-y-2">
                          {selectedLesson.content.quiz[currentQuizIndex].options.map((option, index) => (
                            <Button
                              key={index}
                              variant={userAnswers[currentQuizIndex] === index ? "default" : "outline"}
                              onClick={() => handleQuizAnswer(index)}
                              className="w-full text-right justify-start"
                            >
                              {option}
                            </Button>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex justify-center">
                        <Button 
                          onClick={handleNextQuestion}
                          disabled={userAnswers[currentQuizIndex] === undefined}
                          className="bg-green-500 hover:bg-green-600"
                        >
                          {currentQuizIndex === selectedLesson.content.quiz.length - 1 ? 'إنهاء الاختبار' : 'السؤال التالي'}
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Quiz Results */}
                  {selectedLesson.type === 'quiz' && showResults && (
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-4xl mb-2">
                          {calculateQuizScore() >= 80 ? '🎉' : calculateQuizScore() >= 60 ? '👍' : '📚'}
                        </div>
                        <h3 className="text-2xl font-bold mb-2">
                          نتيجتك: {calculateQuizScore()}%
                        </h3>
                        <p className="text-gray-600">
                          {calculateQuizScore() >= 80 ? 'ممتاز! لقد أتقنت الدرس' : 
                           calculateQuizScore() >= 60 ? 'جيد جداً! استمر في التعلم' : 
                           'تحتاج مزيد من المراجعة'}
                        </p>
                      </div>
                      
                      {calculateQuizScore() >= 60 && (
                        <div className="text-center">
                          <Button 
                            onClick={handleCompleteLesson}
                            disabled={completeLessonMutation.isPending}
                            className="bg-green-500 hover:bg-green-600 text-lg px-8 py-3"
                          >
                            <Trophy className="h-5 w-5 ml-2" />
                            إكمال الدرس وكسب النقاط
                          </Button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Other Lesson Types Content */}
                  {selectedLesson.type !== 'quiz' && (
                    <>
                      <div className="space-y-4 text-sm">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <h3 className="font-semibold mb-3">محتوى الدرس:</h3>
                          {selectedLesson.content?.sections ? (
                            <ul className="space-y-2 text-sm">
                              {selectedLesson.content.sections.map((section, index) => (
                                <li key={index} className="flex items-center gap-2">
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                  {section}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div className="space-y-2">
                              <p>• المفاهيم الأساسية والمهمة</p>
                              <p>• أمثلة عملية من الحياة اليومية</p>
                              <p>• نصائح مفيدة للتطبيق</p>
                              <p>• تمارين تفاعلية ممتعة</p>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                            <div className="font-semibold text-purple-600">المدة</div>
                            <div className="text-sm">{selectedLesson.duration}</div>
                          </div>
                          <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                            <div className="font-semibold text-yellow-600">النقاط</div>
                            <div className="text-sm">+{selectedLesson.points}</div>
                          </div>
                          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <div className="font-semibold text-green-600">المستوى</div>
                            <div className="text-sm">{selectedLesson.difficulty}</div>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons for non-quiz lessons */}
                      <div className="text-center">
                        <Button 
                          onClick={handleCompleteLesson}
                          disabled={completeLessonMutation.isPending}
                          className="bg-green-500 hover:bg-green-600 text-lg px-8 py-3"
                        >
                          <Play className="h-5 w-5 ml-2" />
                          ابدأ الدرس واكسب النقاط
                        </Button>
                      </div>
                    </>
                  )}

                  {/* Close Button */}
                  <div className="flex justify-center">
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setSelectedLesson(null);
                        setShowResults(false);
                        setCurrentQuizIndex(0);
                        setUserAnswers([]);
                      }}
                      className="px-8"
                    >
                      إغلاق
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
