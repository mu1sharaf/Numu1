import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import BackButton from "@/components/BackButton";
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Eye
} from "lucide-react";

const lessons = [
  {
    title: "التعرف على الرسائل المشبوهة",
    scenario: "وصلتك رسالة تقول: 'مبروك! ربحت جائزة 1000 ريال! اضغط هنا واكتب اسمك!'",
    question: "ماذا يفعل الشرطي الرقمي الذكي؟",
    options: [
      "أضغط على الرابط لأحصل على الجائزة",
      "أحذف الرسالة ولا أضغط على شيء",
      "أرسل اسمي للحصول على الجائزة"
    ],
    correct: 1,
    explanation: "أحسنت أيها الشرطي الرقمي! الرسائل المشبوهة خطيرة جداً. احذفها دائماً!",
    points: 20
  },
  {
    title: "حماية كلمة المرور",
    scenario: "صديقك في المدرسة يطلب منك كلمة مرور اللعبة الخاصة بك ليساعدك",
    question: "ما هو القرار الصحيح للشرطي الرقمي؟",
    options: [
      "أعطيه كلمة المرور لأنه صديقي",
      "أرفض إعطاء كلمة المرور لأي شخص",
      "أعطيه نصف كلمة المرور فقط"
    ],
    correct: 1,
    explanation: "ممتاز! كلمة المرور سر خاص بك فقط. لا تشاركها مع أحد حتى لو كان صديقك!",
    points: 25
  },
  {
    title: "التعامل مع الغرباء",
    scenario: "في لعبة أونلاين، شخص غريب يسألك: 'ما اسمك الحقيقي؟ أين تسكن؟'",
    question: "كيف يتصرف الشرطي الرقمي الحكيم؟",
    options: [
      "أخبره بكل المعلومات لأنه لاعب مثلي",
      "أرفض إعطاء معلوماتي الشخصية",
      "أعطيه اسماً مزيفاً فقط"
    ],
    correct: 1,
    explanation: "رائع! المعلومات الشخصية مثل اسمك وعنوانك يجب أن تبقى سرية مع الغرباء!",
    points: 30
  },
  {
    title: "المكالمات المشبوهة",
    scenario: "اتصل بك شخص يقول: 'أنا من البنك، نحتاج رقم بطاقة والدك للتأكد'",
    question: "ماذا يفعل الشرطي الرقمي المتدرب؟",
    options: [
      "أعطيه الرقم لأنه من البنك",
      "أقفل المكالمة وأخبر والدي فوراً",
      "أطلب منه الاتصال مرة أخرى لاحقاً"
    ],
    correct: 1,
    explanation: "عظيم! البنوك الحقيقية لا تطلب معلومات سرية عبر الهاتف. أخبر والديك دائماً!",
    points: 35
  },
  {
    title: "النوافذ المزيفة",
    scenario: "ظهرت نافذة على الكمبيوتر تقول: 'خطر! جهازك مصاب! اضغط هنا للإصلاح!'",
    question: "ما هو تصرف الشرطي الرقمي الخبير؟",
    options: [
      "أضغط فوراً لإصلاح الجهاز",
      "أغلق النافذة وأخبر والدي",
      "أحمل البرنامج المقترح"
    ],
    correct: 1,
    explanation: "بطل حقيقي! هذه نوافذ مزيفة تحاول خداعك. أغلقها واطلب المساعدة!",
    points: 25
  }
];

export default function DigitalPoliceFinal() {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    
    if (answerIndex === lessons[currentLesson].correct) {
      setScore(score + lessons[currentLesson].points);
    }
    
    setShowResult(true);
  };

  const nextLesson = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      // Quiz completed
      alert(`تم إكمال التدريب! النقاط النهائية: ${score}`);
      resetQuiz();
    }
  };

  const resetQuiz = () => {
    setCurrentLesson(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const currentLessonData = lessons[currentLesson];

  return (
    <div className="min-h-screen p-4 space-y-6" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
      {/* Back Button */}
      <div className="flex justify-start">
        <BackButton to="/children/learn" />
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white border-0">
          <CardContent className="p-6 text-center">
            <Shield className="h-16 w-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">أكاديمية الشرطي الرقمي</h2>
            <p className="text-blue-100">تدريب الأبطال الصغار على الأمان الرقمي</p>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {/* Quiz Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <CheckCircle className="h-8 w-8 mx-auto text-green-500 mb-2" />
                <div className="text-sm text-gray-600">النقاط</div>
                <div className="text-2xl font-bold text-green-600">{score}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <Eye className="h-8 w-8 mx-auto text-blue-500 mb-2" />
                <div className="text-sm text-gray-600">المهمة</div>
                <div className="text-2xl font-bold text-blue-600">{currentLesson + 1}/{lessons.length}</div>
              </CardContent>
            </Card>
          </div>

          {/* Progress */}
          <Card>
            <CardContent className="p-4">
              <Progress value={((currentLesson + 1) / lessons.length) * 100} className="mb-2" />
              <div className="text-center text-sm text-gray-600">
                تقدم التدريب
              </div>
            </CardContent>
          </Card>

          {/* Current Question */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                {currentLessonData.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Scenario */}
              <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border-r-4 border-orange-400">
                <p className="text-sm leading-relaxed">{currentLessonData.scenario}</p>
              </div>

              {/* Question */}
              <div className="text-center">
                <h3 className="text-lg font-bold text-blue-600 mb-4">{currentLessonData.question}</h3>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentLessonData.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === index ? 
                      (index === currentLessonData.correct ? "default" : "destructive") : 
                      "outline"
                    }
                    className={`w-full text-right p-4 h-auto text-wrap ${
                      selectedAnswer === index
                        ? index === currentLessonData.correct
                          ? "bg-green-500 hover:bg-green-600 text-white"
                          : "bg-red-500 hover:bg-red-600 text-white"
                        : "hover:bg-blue-50 dark:hover:bg-blue-900/20"
                    }`}
                    onClick={() => !showResult && handleAnswer(index)}
                    disabled={showResult}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm leading-relaxed">{option}</span>
                      {showResult && index === currentLessonData.correct && (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      )}
                      {showResult && selectedAnswer === index && index !== currentLessonData.correct && (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                  </Button>
                ))}
              </div>

              {/* Result */}
              {showResult && (
                <div className="space-y-4">
                  <div className={`p-4 rounded-lg ${
                    selectedAnswer === currentLessonData.correct 
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      {selectedAnswer === currentLessonData.correct ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600" />
                      )}
                      <span className="font-bold">
                        {selectedAnswer === currentLessonData.correct ? 'إجابة صحيحة!' : 'إجابة خاطئة'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {currentLessonData.explanation}
                    </p>
                    <div className="mt-2 text-xs text-blue-600">
                      النقاط المكتسبة: +{selectedAnswer === currentLessonData.correct ? currentLessonData.points : 0}
                    </div>
                  </div>

                  <Button 
                    onClick={nextLesson}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                  >
                    {currentLesson < lessons.length - 1 ? 'المهمة التالية' : 'إنهاء التدريب'}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}