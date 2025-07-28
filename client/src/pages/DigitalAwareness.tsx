import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Lock,
  Smartphone,
  Wifi,
  CreditCard,
  User
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function DigitalAwareness() {
  const { user } = useAuth();
  const [currentLesson, setCurrentLesson] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const lessons = [
    {
      title: "التعرف على الرسائل المشبوهة",
      scenario: "وصلتك رسالة نصية تقول: 'مبروك! ربحت 10,000 ريال! اضغط على الرابط واكتب معلوماتك الشخصية'",
      question: "ما هو التصرف الصحيح؟",
      options: [
        "الضغط على الرابط فوراً لاستلام الجائزة",
        "حذف الرسالة وعدم الضغط على أي رابط",
        "إرسال معلوماتي الشخصية للتأكد"
      ],
      correct: 1,
      explanation: "الرسائل المشبوهة التي تطلب معلومات شخصية أو تعد بجوائز هي محاولات احتيال. احذفها دائماً."
    },
    {
      title: "حماية كلمة المرور",
      scenario: "صديقك يطلب منك كلمة مرور حسابك في التطبيق ليساعدك في شيء ما",
      question: "ما هو القرار الصحيح؟",
      options: [
        "إعطاؤه كلمة المرور لأنه صديق",
        "رفض إعطاء كلمة المرور لأي شخص",
        "إعطاؤه كلمة المرور ولكن تغييرها بعدها"
      ],
      correct: 1,
      explanation: "كلمة المرور سر شخصي ولا يجب مشاركتها مع أي شخص حتى لو كان صديقاً مقرباً."
    },
    {
      title: "التسوق الآمن",
      scenario: "تريد شراء لعبة من موقع إلكتروني جديد بسعر رخيص جداً مقارنة بالمواقع الأخرى",
      question: "كيف تتأكد من أمان الموقع؟",
      options: [
        "الشراء فوراً لأن السعر جيد",
        "التحقق من تبدأ بـ https:// ووجود آراء المستخدمين",
        "إدخال معلومات البطاقة الائتمانية مباشرة"
      ],
      correct: 1,
      explanation: "تأكد دائماً من أن الموقع آمن (https://) واقرأ آراء المستخدمين قبل الشراء."
    },
    {
      title: "الاتصالات المشبوهة",
      scenario: "اتصل بك شخص يدعي أنه من البنك ويطلب رقم بطاقتك الائتمانية للتحقق من حسابك",
      question: "ما هو الإجراء الصحيح؟",
      options: [
        "إعطاؤه المعلومات لأنه من البنك",
        "إنهاء المكالمة والاتصال بالبنك مباشرة",
        "إعطاؤه بعض المعلومات فقط"
      ],
      correct: 1,
      explanation: "البنوك لا تطلب معلومات حساسة عبر الهاتف. اتصل بالبنك مباشرة للتأكد."
    },
    {
      title: "مشاركة المعلومات الشخصية",
      scenario: "في لعبة إلكترونية، لاعب آخر يسألك عن اسمك الحقيقي وعنوان منزلك",
      question: "كيف تتصرف؟",
      options: [
        "مشاركة المعلومات لأنه لاعب في نفس اللعبة",
        "رفض مشاركة أي معلومات شخصية",
        "مشاركة اسمي فقط"
      ],
      correct: 1,
      explanation: "لا تشارك معلوماتك الشخصية مع الغرباء على الإنترنت، حتى في الألعاب."
    }
  ];

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    if (answerIndex === lessons[currentLesson].correct) {
      setScore(score + 1);
    }
    setShowResult(true);
  };

  const nextLesson = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const resetQuiz = () => {
    setCurrentLesson(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const currentLessonData = lessons[currentLesson];
  const isCompleted = currentLesson === lessons.length - 1 && showResult;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-indigo-900 dark:via-purple-900 dark:to-blue-900 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-6 text-center">
            <Shield className="h-16 w-16 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">
              {(user as any)?.isChild ? "الشرطي الرقمي" : "الوعي الرقمي"}
            </h1>
            <p className="text-blue-100">
              {(user as any)?.isChild 
                ? "تعلم كيف تحمي نفسك من المحتالين والمخترقين" 
                : "تعزيز الوعي بالأمان الرقمي والحماية من التهديدات الإلكترونية"
              }
            </p>
          </CardContent>
        </Card>

        {/* Progress */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">التقدم</span>
              <span className="text-sm text-gray-600">
                {currentLesson + 1} من {lessons.length}
              </span>
            </div>
            <Progress value={((currentLesson + 1) / lessons.length) * 100} className="mb-2" />
            <div className="flex items-center justify-between text-sm">
              <span>النقاط: {score}</span>
              <span>النسبة: {Math.round((score / (currentLesson + (showResult ? 1 : 0))) * 100) || 0}%</span>
            </div>
          </CardContent>
        </Card>

        {!isCompleted ? (
          /* Current Lesson */
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                {currentLessonData.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Scenario */}
              <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border-l-4 border-orange-500">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  الموقف:
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {currentLessonData.scenario}
                </p>
              </div>

              {/* Question */}
              <div className="space-y-3">
                <h3 className="font-semibold">{currentLessonData.question}</h3>
                
                {currentLessonData.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === index ? "default" : "outline"}
                    className={`w-full text-right justify-start p-4 h-auto ${
                      showResult
                        ? index === currentLessonData.correct
                          ? "bg-green-100 border-green-500 text-green-800"
                          : selectedAnswer === index && index !== currentLessonData.correct
                          ? "bg-red-100 border-red-500 text-red-800"
                          : ""
                        : ""
                    }`}
                    onClick={() => !showResult && handleAnswer(index)}
                    disabled={showResult}
                  >
                    <span className="flex items-center gap-2">
                      {showResult && index === currentLessonData.correct && (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      )}
                      {showResult && selectedAnswer === index && index !== currentLessonData.correct && (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      {option}
                    </span>
                  </Button>
                ))}
              </div>

              {/* Explanation */}
              {showResult && (
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    التفسير:
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    {currentLessonData.explanation}
                  </p>
                </div>
              )}

              {/* Next Button */}
              {showResult && (
                <div className="flex justify-center pt-4">
                  <Button onClick={nextLesson} className="px-8">
                    {currentLesson < lessons.length - 1 ? "التالي" : "إنهاء"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          /* Final Results */
          <Card>
            <CardContent className="p-8 text-center">
              <div className="space-y-4">
                {score >= 4 ? (
                  <Shield className="h-16 w-16 mx-auto text-green-500" />
                ) : score >= 3 ? (
                  <AlertTriangle className="h-16 w-16 mx-auto text-yellow-500" />
                ) : (
                  <XCircle className="h-16 w-16 mx-auto text-red-500" />
                )}
                
                <h2 className="text-2xl font-bold">
                  {score >= 4 ? "ممتاز!" : score >= 3 ? "جيد!" : "يحتاج تحسين"}
                </h2>
                
                <p className="text-lg">
                  حصلت على {score} من {lessons.length} نقطة
                </p>
                
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">تقييم مستوى الأمان الرقمي:</h3>
                  <div className="text-center">
                    {score >= 4 && (
                      <p className="text-green-600">أنت محمي جيداً من التهديدات الرقمية!</p>
                    )}
                    {score === 3 && (
                      <p className="text-yellow-600">مستوى جيد، لكن يمكن التحسن أكثر</p>
                    )}
                    {score < 3 && (
                      <p className="text-red-600">تحتاج لمزيد من التعلم عن الأمان الرقمي</p>
                    )}
                  </div>
                </div>

                <Button onClick={resetQuiz} className="px-8">
                  إعادة المحاولة
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Safety Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-500" />
              نصائح الأمان الرقمي
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Lock className="h-5 w-5 text-green-500 mt-1" />
                  <div>
                    <h4 className="font-semibold">كلمات المرور القوية</h4>
                    <p className="text-sm text-gray-600">استخدم كلمات مرور قوية ولا تشاركها مع أحد</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Smartphone className="h-5 w-5 text-blue-500 mt-1" />
                  <div>
                    <h4 className="font-semibold">حدث تطبيقاتك</h4>
                    <p className="text-sm text-gray-600">حافظ على تحديث التطبيقات والنظام</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Wifi className="h-5 w-5 text-purple-500 mt-1" />
                  <div>
                    <h4 className="font-semibold">شبكات الواي فاي الآمنة</h4>
                    <p className="text-sm text-gray-600">تجنب الشبكات المفتوحة للمعاملات المهمة</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-orange-500 mt-1" />
                  <div>
                    <h4 className="font-semibold">خصوصية المعلومات</h4>
                    <p className="text-sm text-gray-600">لا تشارك معلوماتك الشخصية مع الغرباء</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}