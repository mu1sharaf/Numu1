import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import BackButton from "@/components/BackButton";
import { Shield, CheckCircle, XCircle, AlertTriangle, Trophy, Star } from "lucide-react";

interface Question {
  id: number;
  question: string;
  scenario: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const gameQuestions: Question[] = [
  {
    id: 1,
    question: "وصلك رابط مشبوه عبر الواتساب من رقم غير محفوظ، ماذا تفعل؟",
    scenario: "رسالة: 'اضغط هنا للحصول على جائزة 1000 ريال! 🎁'",
    options: [
      "أضغط على الرابط فوراً للحصول على الجائزة",
      "أشارك الرابط مع أصدقائي أولاً",
      "أحذف الرسالة ولا أضغط على الرابط",
      "أسأل الرقم عن الجائزة"
    ],
    correctAnswer: 2,
    explanation: "الخيار الصحيح هو حذف الرسالة! الروابط المشبوهة قد تحتوي على فيروسات أو تسرق معلوماتك الشخصية.",
    difficulty: 'easy'
  },
  {
    id: 2,
    question: "طلب منك شخص غريب معلوماتك الشخصية في لعبة أونلاين، ماذا تفعل؟",
    scenario: "اللاعب: 'أخبرني اسمك الحقيقي ومدرستك لنكون أصدقاء!'",
    options: [
      "أخبره بكل معلوماتي لنصبح أصدقاء",
      "أرفض إعطاء معلوماتي الشخصية",
      "أعطيه معلومات مزيفة فقط",
      "أطلب رقم هاتفه أولاً"
    ],
    correctAnswer: 1,
    explanation: "لا تشارك معلوماتك الشخصية مع الغرباء! المعلومات الشخصية يجب أن تبقى سرية.",
    difficulty: 'medium'
  },
  {
    id: 3,
    question: "ظهرت لك نافذة تقول 'جهازك مصاب بفيروس! اضغط هنا للإصلاح'، ماذا تفعل؟",
    scenario: "تحذير مزيف: 'خطر! 🚨 جهازك في خطر!'",
    options: [
      "أضغط فوراً لإصلاح الجهاز",
      "أغلق النافذة وأخبر والديّ",
      "أحمل البرنامج المقترح",
      "أعيد تشغيل الجهاز فقط"
    ],
    correctAnswer: 1,
    explanation: "هذه نوافذ مزيفة! أغلق النافذة وأخبر والديك. البرامج الحقيقية لا تظهر مثل هذه التحذيرات.",
    difficulty: 'medium'
  },
  {
    id: 4,
    question: "وصلتك رسالة تطلب كلمة مرور حساب والدك البنكي، ماذا تفعل؟",
    scenario: "رسالة: 'للحصول على مكافأة، أدخل كلمة مرور والدك البنكية'",
    options: [
      "أدخل كلمة المرور للحصول على المكافأة",
      "أرفض وأخبر والدي فوراً",
      "أطلب مكافأة أكبر أولاً",
      "أتجاهل الرسالة فقط"
    ],
    correctAnswer: 1,
    explanation: "لا تشارك كلمات المرور البنكية أبداً! هذا نوع من الاحتيال. أخبر والديك فوراً.",
    difficulty: 'hard'
  },
  {
    id: 5,
    question: "اتصل بك شخص يدعي أنه من البنك ويطلب رقم بطاقتك الائتمانية، ماذا تفعل؟",
    scenario: "المتصل: 'أنا من خدمة العملاء، نحتاج تأكيد رقم بطاقتك للأمان'",
    options: [
      "أعطيه الرقم لأنه من البنك",
      "أرفض وأخبر والدي عن المكالمة",
      "أطلب منه الاتصال لاحقاً",
      "أعطيه نصف الرقم فقط"
    ],
    correctAnswer: 1,
    explanation: "البنوك لا تطلب معلومات سرية عبر الهاتف! هذا احتيال. أخبر والديك فوراً.",
    difficulty: 'hard'
  }
];

export default function DigitalPoliceGameNew() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize game when component mounts
  useEffect(() => {
    const initializeGame = () => {
      setCurrentQuestion(0);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setScore(0);
      setGameCompleted(false);
      setIsLoading(false);
    };
    
    // Small delay to ensure proper initialization
    const timer = setTimeout(initializeGame, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    if (answerIndex === gameQuestions[currentQuestion].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < gameQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setGameCompleted(true);
    }
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setGameCompleted(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / gameQuestions.length) * 100;
    if (percentage >= 80) return { message: "ممتاز! أنت شرطي رقمي خبير! 🏆", color: "text-green-600", badge: "خبير" };
    if (percentage >= 60) return { message: "جيد جداً! تتقن أساسيات الأمان الرقمي! 🛡️", color: "text-blue-600", badge: "متقدم" };
    if (percentage >= 40) return { message: "جيد! ولكن تحتاج لمزيد من التدريب! 💪", color: "text-yellow-600", badge: "مبتدئ" };
    return { message: "تحتاج للمزيد من التعلم! لا تقلق، ستتحسن! 📚", color: "text-red-600", badge: "متدرب" };
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen p-4 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
        <Card className="text-center p-6">
          <CardContent>
            <Shield className="w-16 h-16 mx-auto text-blue-600 mb-4 animate-pulse" />
            <h2 className="text-xl font-bold text-gray-800">جاري تحميل اللعبة...</h2>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Game completed screen
  if (gameCompleted) {
    const scoreInfo = getScoreMessage();
    return (
      <div className="min-h-screen p-4 space-y-4" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
        <BackButton to="/children/learn" />
        
        <Card className="text-center p-6 bg-gradient-to-br from-blue-50 to-green-50">
          <CardContent>
            <div className="mb-4">
              <Shield className="w-16 h-16 mx-auto text-blue-600 mb-2" />
              <h2 className="text-2xl font-bold text-gray-800">مبروك! أكملت تدريب الشرطي الرقمي!</h2>
            </div>
            
            <div className="bg-white rounded-xl p-4 mb-4">
              <div className="text-4xl font-bold text-blue-600 mb-2">{score}/{gameQuestions.length}</div>
              <p className={`text-lg font-semibold ${scoreInfo.color}`}>{scoreInfo.message}</p>
              <Badge className="mt-2 bg-blue-100 text-blue-800">
                <Trophy className="w-4 h-4 ml-1" />
                {scoreInfo.badge}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-green-100 rounded-lg p-3">
                <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-1" />
                <div className="text-sm text-green-700">إجابات صحيحة</div>
                <div className="text-lg font-bold text-green-800">{score}</div>
              </div>
              <div className="bg-red-100 rounded-lg p-3">
                <XCircle className="w-6 h-6 text-red-600 mx-auto mb-1" />
                <div className="text-sm text-red-700">إجابات خاطئة</div>
                <div className="text-lg font-bold text-red-800">{gameQuestions.length - score}</div>
              </div>
            </div>

            <div className="space-y-2">
              <Button onClick={resetGame} className="w-full bg-blue-600 hover:bg-blue-700">
                العب مرة أخرى
              </Button>
              <Button variant="outline" onClick={() => window.history.back()} className="w-full">
                العودة للتعلم
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = gameQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / gameQuestions.length) * 100;

  return (
    <div className="min-h-screen p-4 space-y-4" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
      <BackButton to="/children/learn" />
      
      {/* Header */}
      <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8" />
              <div>
                <CardTitle className="text-xl">الشرطي الرقمي 👮‍♂️</CardTitle>
                <p className="text-blue-100">تعلم كيف تحمي نفسك على الإنترنت</p>
              </div>
            </div>
            <Badge className="bg-white/20 text-white">
              السؤال {currentQuestion + 1}/{gameQuestions.length}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>التقدم</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Score Display */}
      <div className="flex justify-center">
        <Badge className="bg-green-100 text-green-800">
          <Star className="w-4 h-4 ml-1" />
          النقاط: {score}/{gameQuestions.length}
        </Badge>
      </div>

      {/* Question Card */}
      <Card className="border-2 border-blue-200">
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              <AlertTriangle className="w-4 h-4 text-blue-600" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg text-right">{currentQ.question}</CardTitle>
              <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800 text-right">
                  <strong>الموقف:</strong> {currentQ.scenario}
                </p>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {currentQ.options.map((option, index) => {
              let buttonClass = "w-full p-4 text-right border-2 rounded-xl transition-all duration-200 ";
              
              if (selectedAnswer === null) {
                buttonClass += "border-gray-200 hover:border-blue-300 hover:bg-blue-50";
              } else if (index === currentQ.correctAnswer) {
                buttonClass += "border-green-500 bg-green-50 text-green-800";
              } else if (index === selectedAnswer && index !== currentQ.correctAnswer) {
                buttonClass += "border-red-500 bg-red-50 text-red-800";
              } else {
                buttonClass += "border-gray-200 bg-gray-50 text-gray-600";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={buttonClass}
                  disabled={selectedAnswer !== null}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center flex-shrink-0">
                      {selectedAnswer !== null && index === currentQ.correctAnswer && (
                        <CheckCircle className="w-4 h-4" />
                      )}
                      {selectedAnswer === index && index !== currentQ.correctAnswer && (
                        <XCircle className="w-4 h-4" />
                      )}
                      {selectedAnswer === null && (
                        <span className="text-xs font-bold">{String.fromCharCode(65 + index)}</span>
                      )}
                    </div>
                    <span className="flex-1">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Explanation */}
      {showExplanation && (
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-blue-800 mb-2">التفسير:</h3>
                <p className="text-blue-700 text-right">{currentQ.explanation}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Next Button */}
      {showExplanation && (
        <Button 
          onClick={handleNextQuestion} 
          className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
        >
          {currentQuestion < gameQuestions.length - 1 ? "السؤال التالي" : "إنهاء اللعبة"}
        </Button>
      )}
    </div>
  );
}