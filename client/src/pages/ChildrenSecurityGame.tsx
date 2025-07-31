import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import ChildrenLayout from "@/components/ChildrenLayout";
import { useLocation } from "wouter";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Star,
  Trophy,
  Heart,
  Zap,
  ArrowRight,
  Home,
  RotateCcw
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
  const [, setLocation] = useLocation();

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
      <ChildrenLayout>
        <div className="min-h-screen bg-gradient-to-br from-red-100 via-orange-100 to-yellow-100 dark:from-red-900 dark:via-orange-900 dark:to-yellow-900 p-4">
          {/* Top Control Bar */}
          <div className="flex justify-between items-center mb-4">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setLocation('/children')}
              className="bg-white/90 border-red-300"
            >
              <Home className="h-4 w-4 ml-1" />
              الرئيسية
            </Button>
            <div className="text-center">
              <h2 className="text-lg font-bold text-red-600">انتهت المحاولات!</h2>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setLocation('/children/learn')}
              className="bg-white/90 border-red-300"
            >
              <ArrowRight className="h-4 w-4 ml-1" />
              تعلم
            </Button>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <Card className="text-center">
              <CardContent className="p-6">
                <XCircle className="h-16 w-16 mx-auto text-red-500 mb-4" />
                <p className="text-base mb-4">لا تقلق، التعلم يحتاج ممارسة!</p>
                <p className="text-gray-600 mb-6">النقاط النهائية: {score}</p>
                <div className="flex gap-3 justify-center">
                  <Button onClick={resetGame} size="sm" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                    <RotateCcw className="h-4 w-4 ml-1" />
                    جرب مرة أخرى
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setLocation('/children')}
                  >
                    <Home className="h-4 w-4 ml-1" />
                    الرئيسية
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </ChildrenLayout>
    );
  }

  if (gameWon) {
    return (
      <ChildrenLayout>
        <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-100 to-purple-100 dark:from-green-900 dark:via-blue-900 dark:to-purple-900 p-4">
          {/* Top Control Bar */}
          <div className="flex justify-between items-center mb-4">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setLocation('/children')}
              className="bg-white/90 border-green-300"
            >
              <Home className="h-4 w-4 ml-1" />
              الرئيسية
            </Button>
            <div className="text-center">
              <h2 className="text-lg font-bold text-green-600">مبروك! بطل الأمان الرقمي!</h2>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setLocation('/children/learn')}
              className="bg-white/90 border-green-300"
            >
              <ArrowRight className="h-4 w-4 ml-1" />
              تعلم
            </Button>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <Card className="text-center">
              <CardContent className="p-6">
                <Trophy className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
                <div className="flex justify-center space-x-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-base mb-4">أصبحت الآن خبيراً في حماية نفسك من المحتالين!</p>
                <p className="text-gray-600 mb-4">النقاط النهائية: {score}</p>
                <div className="space-y-3">
                  <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                    <h3 className="font-bold mb-2 text-sm">تعلمت:</h3>
                    <ul className="text-xs space-y-1 text-gray-700 dark:text-gray-300">
                      <li>• عدم الضغط على الروابط المشبوهة</li>
                      <li>• عدم مشاركة معلوماتك الشخصية</li>
                      <li>• طلب المساعدة من الأهل</li>
                      <li>• رفض التحديات الخطيرة</li>
                    </ul>
                  </div>
                  <div className="flex gap-3 justify-center">
                    <Button onClick={resetGame} size="sm" className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600">
                      <RotateCcw className="h-4 w-4 ml-1" />
                      العب مرة أخرى
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setLocation('/children')}
                    >
                      <Home className="h-4 w-4 ml-1" />
                      الرئيسية
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </ChildrenLayout>
    );
  }

  return (
    <ChildrenLayout>
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 dark:from-purple-900 dark:via-pink-900 dark:to-blue-900 p-4">
        {/* Top Control Bar */}
        <div className="flex justify-between items-center mb-4">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setLocation('/children')}
            className="bg-white/90 border-purple-300"
          >
            <Home className="h-4 w-4 ml-1" />
            الرئيسية
          </Button>
          <div className="text-center">
            <h1 className="text-lg font-bold text-purple-600">الشرطي الرقمي</h1>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setLocation('/children/learn')}
            className="bg-white/90 border-purple-300"
          >
            <ArrowRight className="h-4 w-4 ml-1" />
            تعلم
          </Button>
        </div>
        
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Header */}
          <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
            <CardContent className="p-4 text-center">
              <Shield className="h-10 w-10 mx-auto mb-3" />
              <h2 className="text-lg font-bold mb-2">لعبة الشرطي الرقمي</h2>
              <p className="text-purple-100 text-sm">احم نفسك من المحتالين والمخترقين!</p>
            </CardContent>
          </Card>

          {/* Game Stats */}
          <div className="grid grid-cols-3 gap-3">
            <Card>
              <CardContent className="p-3 text-center">
                <Star className="h-5 w-5 mx-auto text-yellow-500 mb-2" />
                <div className="text-xs text-gray-600">النقاط</div>
                <div className="text-lg font-bold text-yellow-600">{score}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-3 text-center">
                <Heart className="h-5 w-5 mx-auto text-red-500 mb-2" />
                <div className="text-xs text-gray-600">المحاولات</div>
                <div className="flex justify-center space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <Heart 
                      key={i} 
                      className={`h-3 w-3 ${i < lives ? 'text-red-500 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-3 text-center">
                <Zap className="h-5 w-5 mx-auto text-blue-500 mb-2" />
                <div className="text-xs text-gray-600">السيناريو</div>
                <div className="text-lg font-bold text-blue-600">{currentScenario + 1}/{scenarios.length}</div>
              </CardContent>
            </Card>
          </div>

          {/* Progress */}
          <Card>
            <CardContent className="p-3">
              <Progress value={((currentScenario + 1) / scenarios.length) * 100} className="mb-2" />
              <div className="text-center text-sm text-gray-600">
                التقدم في اللعبة
              </div>
            </CardContent>
          </Card>

          {/* Current Scenario */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertTriangle className="h-4 w-4 text-orange-500" />
                {currentScenarioData.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Scenario Description */}
              <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg border-r-4 border-orange-400">
                <p className="text-sm leading-relaxed">{currentScenarioData.scenario}</p>
              </div>

              {/* Question */}
              <div className="text-center">
                <h3 className="text-base font-bold text-purple-600 mb-4">{currentScenarioData.question}</h3>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentScenarioData.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === index ? 
                      (index === currentScenarioData.correct ? "default" : "destructive") : 
                      "outline"
                    }
                    className={`w-full text-right p-4 h-auto text-wrap ${
                      selectedAnswer === index
                        ? index === currentScenarioData.correct
                          ? "bg-green-500 hover:bg-green-600 text-white"
                          : "bg-red-500 hover:bg-red-600 text-white"
                        : "hover:bg-purple-50 dark:hover:bg-purple-900/20"
                    }`}
                    onClick={() => !showResult && handleAnswer(index)}
                    disabled={showResult}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm leading-relaxed">{option}</span>
                      {showResult && index === currentScenarioData.correct && (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      )}
                      {showResult && selectedAnswer === index && index !== currentScenarioData.correct && (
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
                    selectedAnswer === currentScenarioData.correct 
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      {selectedAnswer === currentScenarioData.correct ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600" />
                      )}
                      <span className="font-bold text-sm">
                        {selectedAnswer === currentScenarioData.correct ? 'إجابة صحيحة!' : 'إجابة خاطئة'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {currentScenarioData.explanation}
                    </p>
                    {selectedAnswer === currentScenarioData.correct && (
                      <div className="mt-2 text-sm font-bold text-green-600">
                        +{currentScenarioData.points} نقطة!
                      </div>
                    )}
                  </div>

                  <div className="flex justify-center">
                    <Button 
                      onClick={nextScenario}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                    >
                      {currentScenario < scenarios.length - 1 ? 'السيناريو التالي' : 'إنهاء اللعبة'}
                      <ArrowRight className="h-4 w-4 mr-2" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Bottom Control Bar */}
          <div className="flex gap-3 justify-center pt-4">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setLocation('/children')}
            >
              <Home className="h-4 w-4 ml-1" />
              الرئيسية
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={resetGame}
            >
              <RotateCcw className="h-4 w-4 ml-1" />
              إعادة بدء
            </Button>
          </div>
        </div>
      </div>
    </ChildrenLayout>
  );
}