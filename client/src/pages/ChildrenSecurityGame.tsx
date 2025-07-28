import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Star,
  Trophy,
  Heart,
  Zap
} from "lucide-react";

interface GameScenario {
  id: number;
  title: string;
  scenario: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  points: number;
}

export default function ChildrenSecurityGame() {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  const scenarios: GameScenario[] = [
    {
      id: 1,
      title: "الرسالة المشبوهة",
      scenario: "وصلتك رسالة على الجوال تقول: 'مبروك! ربحت آيفون جديد! اضغط هنا واكتب اسمك ورقم جوالك'",
      question: "ماذا تفعل؟",
      options: [
        "أضغط على الرابط بسرعة لأستلم الآيفون",
        "أحذف الرسالة ولا أضغط على أي شيء",
        "أرسل اسمي ورقم جوالي"
      ],
      correct: 1,
      explanation: "أحسنت! الرسائل التي تعدك بجوائز مجانية غالباً ما تكون خدع من المحتالين. احذفها دائماً!",
      points: 10
    },
    {
      id: 2,
      title: "طلب صداقة غريب",
      scenario: "شخص لا تعرفه أرسل لك طلب صداقة على لعبة وقال: 'أريد أن ألتقي بك، أين تسكن؟'",
      question: "كيف تتصرف؟",
      options: [
        "أخبره عن عنوان البيت",
        "أرفض طلب الصداقة وأخبر أهلي",
        "أخبره اسم المدينة فقط"
      ],
      correct: 1,
      explanation: "ممتاز! لا تخبر الغرباء عن مكان سكنك أبداً، وأخبر أهلك دائماً عن هذه الأمور.",
      points: 15
    },
    {
      id: 3,
      title: "مكالمة مشبوهة",
      scenario: "اتصل بك شخص وقال: 'أنا من شركة الألعاب، سنعطيك ألعاب مجانية، فقط أعطني كلمة سر حسابك'",
      question: "ما الذي تفعله؟",
      options: [
        "أعطيه كلمة السر لأحصل على الألعاب",
        "أقفل المكالمة وأخبر أهلي",
        "أسأله أسئلة أولاً"
      ],
      correct: 1,
      explanation: "رائع! كلمة السر سر خاص بك فقط. الشركات الحقيقية لا تطلب كلمة السر بالمكالمات.",
      points: 20
    },
    {
      id: 4,
      title: "الفيروس المزيف",
      scenario: "ظهرت رسالة على الشاشة تقول: 'خطر! جهازك مصاب بفيروس! اتصل على هذا الرقم فوراً: 123456'",
      question: "ماذا تفعل؟",
      options: [
        "أتصل على الرقم بسرعة",
        "أغلق الرسالة وأخبر أهلي",
        "أضغط على 'حل المشكلة'"
      ],
      correct: 1,
      explanation: "ممتاز! هذه رسائل مزيفة لخداعك. اطلب المساعدة من أهلك دائماً.",
      points: 15
    },
    {
      id: 5,
      title: "تحدي خطير",
      scenario: "صديقك أرسل لك فيديو وقال: 'هذا تحدي جديد! صور نفسك وأنت تفعل هذا الشيء الخطير!'",
      question: "كيف تتصرف؟",
      options: [
        "أفعل التحدي وأصور نفسي",
        "أرفض وأقول لصديقي إن هذا خطير",
        "أفعل التحدي لكن لا أصور"
      ],
      correct: 1,
      explanation: "أحسنت! التحديات الخطيرة قد تؤذيك. كن قدوة لأصدقائك ولا تفعل أشياء خطيرة.",
      points: 25
    }
  ];

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    
    if (answerIndex === scenarios[currentScenario].correct) {
      setScore(score + scenarios[currentScenario].points);
    } else {
      setLives(lives - 1);
    }
    
    setShowResult(true);
  };

  const nextScenario = () => {
    if (lives <= 0) {
      setGameOver(true);
      return;
    }

    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setGameWon(true);
    }
  };

  const resetGame = () => {
    setCurrentScenario(0);
    setScore(0);
    setLives(3);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameOver(false);
    setGameWon(false);
  };

  const currentScenarioData = scenarios[currentScenario];

  if (gameOver) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-100 via-orange-100 to-yellow-100 dark:from-red-900 dark:via-orange-900 dark:to-yellow-900 p-4">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <CardContent className="p-8">
              <XCircle className="h-20 w-20 mx-auto text-red-500 mb-4" />
              <h2 className="text-2xl font-bold mb-4 text-red-600">انتهت المحاولات!</h2>
              <p className="text-lg mb-4">لا تقلق، التعلم يحتاج ممارسة!</p>
              <p className="text-gray-600 mb-6">النقاط النهائية: {score}</p>
              <Button onClick={resetGame} size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                جرب مرة أخرى
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (gameWon) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-100 to-purple-100 dark:from-green-900 dark:via-blue-900 dark:to-purple-900 p-4">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <CardContent className="p-8">
              <Trophy className="h-20 w-20 mx-auto text-yellow-500 mb-4" />
              <h2 className="text-2xl font-bold mb-4 text-green-600">مبروك! أنت بطل الأمان الرقمي!</h2>
              <div className="flex justify-center space-x-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-8 w-8 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-lg mb-4">أصبحت الآن خبيراً في حماية نفسك من المحتالين!</p>
              <p className="text-gray-600 mb-6">النقاط النهائية: {score}</p>
              <div className="space-y-4">
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">تعلمت:</h3>
                  <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                    <li>• عدم الضغط على الروابط المشبوهة</li>
                    <li>• عدم مشاركة معلوماتك الشخصية</li>
                    <li>• طلب المساعدة من الأهل</li>
                    <li>• رفض التحديات الخطيرة</li>
                  </ul>
                </div>
                <Button onClick={resetGame} size="lg" className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600">
                  العب مرة أخرى
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 dark:from-purple-900 dark:via-pink-900 dark:to-blue-900 p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
          <CardContent className="p-6 text-center">
            <Shield className="h-12 w-12 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">لعبة الشرطي الرقمي</h1>
            <p className="text-purple-100">احم نفسك من المحتالين والمخترقين!</p>
          </CardContent>
        </Card>

        {/* Game Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Star className="h-6 w-6 mx-auto text-yellow-500 mb-2" />
              <div className="text-sm text-gray-600">النقاط</div>
              <div className="text-xl font-bold text-yellow-600">{score}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Heart className="h-6 w-6 mx-auto text-red-500 mb-2" />
              <div className="text-sm text-gray-600">المحاولات</div>
              <div className="flex justify-center space-x-1">
                {[...Array(3)].map((_, i) => (
                  <Heart 
                    key={i} 
                    className={`h-4 w-4 ${i < lives ? 'text-red-500 fill-current' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Zap className="h-6 w-6 mx-auto text-blue-500 mb-2" />
              <div className="text-sm text-gray-600">السيناريو</div>
              <div className="text-xl font-bold text-blue-600">{currentScenario + 1}/{scenarios.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Progress */}
        <Card>
          <CardContent className="p-4">
            <Progress value={((currentScenario + 1) / scenarios.length) * 100} className="mb-2" />
            <div className="text-center text-sm text-gray-600">
              التقدم في اللعبة
            </div>
          </CardContent>
        </Card>

        {/* Current Scenario */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              {currentScenarioData.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Scenario */}
            <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border-2 border-dashed border-orange-200 dark:border-orange-700">
              <p className="text-gray-700 dark:text-gray-300 text-center text-base">
                {currentScenarioData.scenario}
              </p>
            </div>

            {/* Question */}
            <div className="text-center">
              <h3 className="font-bold text-lg mb-4">{currentScenarioData.question}</h3>
              
              <div className="space-y-3">
                {currentScenarioData.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === index ? "default" : "outline"}
                    className={`w-full text-right justify-center p-4 h-auto text-sm ${
                      showResult
                        ? index === currentScenarioData.correct
                          ? "bg-green-100 border-green-500 text-green-800 dark:bg-green-900/20"
                          : selectedAnswer === index && index !== currentScenarioData.correct
                          ? "bg-red-100 border-red-500 text-red-800 dark:bg-red-900/20"
                          : ""
                        : "hover:bg-purple-50 dark:hover:bg-purple-900/20"
                    }`}
                    onClick={() => !showResult && handleAnswer(index)}
                    disabled={showResult}
                  >
                    <span className="flex items-center gap-2">
                      {showResult && index === currentScenarioData.correct && (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      )}
                      {showResult && selectedAnswer === index && index !== currentScenarioData.correct && (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      {option}
                    </span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Explanation */}
            {showResult && (
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-gray-700 dark:text-gray-300 text-center">
                  {currentScenarioData.explanation}
                </p>
                {selectedAnswer === currentScenarioData.correct && (
                  <div className="flex items-center justify-center gap-2 mt-2 text-green-600">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm font-semibold">+{currentScenarioData.points} نقطة</span>
                  </div>
                )}
              </div>
            )}

            {/* Next Button */}
            {showResult && (
              <div className="flex justify-center pt-4">
                <Button 
                  onClick={nextScenario} 
                  size="lg"
                  className="px-8 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                >
                  {currentScenario < scenarios.length - 1 ? "التالي" : "إنهاء اللعبة"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}