import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Award, Home } from "lucide-react";
import BackButton from "@/components/BackButton";
import { useLocation } from "wouter";

interface Question {
  title: string;
  scenario: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  points: number;
}

const questions: Question[] = [
  {
    title: "الرسائل المشبوهة",
    scenario: "وصلتك رسالة تقول: 'مبروك! ربحت جائزة! اضغط على الرابط وأدخل رقم الحساب للحصول على الجائزة'",
    question: "ماذا يفعل الشرطي الرقمي الذكي؟",
    options: [
      "أضغط على الرابط فوراً للحصول على الجائزة",
      "أحذف الرسالة وأخبر والدي",
      "أرسل رقم حسابي للحصول على الجائزة"
    ],
    correct: 1,
    explanation: "أحسنت! الرسائل التي تطلب معلومات شخصية عادة ما تكون احتيال. احذفها وأخبر الكبار!",
    points: 30
  },
  {
    title: "المكالمات المزيفة",
    scenario: "اتصل بك شخص يقول أنه من البنك ويطلب رقم الحساب السري",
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

export default function DigitalPoliceGameFixed() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [, setLocation] = useLocation();

  const currentQ = questions[currentQuestion];

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    
    if (answerIndex === currentQ.correct) {
      setScore(score + currentQ.points);
    }
    
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setGameFinished(true);
    }
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameFinished(false);
  };

  if (gameFinished) {
    const finalGrade = score >= 70 ? "ممتاز" : score >= 50 ? "جيد" : "يحتاج تحسين";
    const badgeColor = score >= 70 ? "bg-green-500" : score >= 50 ? "bg-blue-500" : "bg-orange-500";
    
    return (
      <div className="min-h-screen p-4 space-y-4" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
        <BackButton to="/children/learn" />
        
        <Card className="text-center p-6">
          <CardHeader>
            <Award className="w-16 h-16 mx-auto text-yellow-500 mb-4" />
            <CardTitle className="text-2xl">مبروك! أصبحت شرطي رقمي!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className={`inline-block px-4 py-2 rounded-full text-white font-bold ${badgeColor}`}>
              النتيجة: {score} نقطة - {finalGrade}
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-bold text-blue-800 mb-2">تذكر دائماً:</h3>
              <ul className="text-sm text-blue-700 space-y-1 text-right">
                <li>• لا تشارك معلوماتك الشخصية مع الغرباء</li>
                <li>• اسأل والديك قبل الضغط على أي رابط</li>
                <li>• احذف الرسائل المشبوهة فوراً</li>
                <li>• أبلغ الكبار عن أي شيء مريب</li>
              </ul>
            </div>
            
            <div className="flex gap-3 justify-center">
              <Button onClick={resetGame} className="bg-blue-600 hover:bg-blue-700">
                العب مرة أخرى
              </Button>
              <Button variant="outline" onClick={() => setLocation('/children/learn')}>
                <Home className="h-4 w-4 ml-1" />
                العودة للتعلم
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 space-y-4" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
      <BackButton to="/children/learn" />
      
      {/* Game Header */}
      <Card className="bg-blue-600 text-white">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8" />
              <div>
                <h1 className="text-xl font-bold">الشرطي الرقمي</h1>
                <p className="text-blue-100">السؤال {currentQuestion + 1} من {questions.length}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{score}</div>
              <div className="text-blue-100 text-sm">نقطة</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Question Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-center">{currentQ.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Scenario */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-800">{currentQ.scenario}</p>
          </div>
          
          {/* Question */}
          <div className="font-semibold text-center text-lg">
            {currentQ.question}
          </div>
          
          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <Button
                key={index}
                variant={
                  showResult 
                    ? index === currentQ.correct 
                      ? "default" 
                      : index === selectedAnswer 
                        ? "destructive" 
                        : "outline"
                    : selectedAnswer === index 
                      ? "default" 
                      : "outline"
                }
                className={`w-full text-right p-4 h-auto whitespace-normal ${
                  showResult && index === currentQ.correct 
                    ? "bg-green-500 hover:bg-green-600" 
                    : showResult && index === selectedAnswer && index !== currentQ.correct
                      ? "bg-red-500 hover:bg-red-600"
                      : ""
                }`}
                onClick={() => !showResult && handleAnswer(index)}
                disabled={showResult}
              >
                {option}
              </Button>
            ))}
          </div>
          
          {/* Result */}
          {showResult && (
            <div className="mt-4 space-y-4">
              <div className={`p-4 rounded-lg ${
                selectedAnswer === currentQ.correct 
                  ? "bg-green-100 border border-green-300" 
                  : "bg-red-100 border border-red-300"
              }`}>
                <p className="font-medium">
                  {selectedAnswer === currentQ.correct ? "✅ إجابة صحيحة!" : "❌ إجابة خاطئة"}
                </p>
                <p className="text-sm mt-2">{currentQ.explanation}</p>
                {selectedAnswer === currentQ.correct && (
                  <p className="text-green-600 font-bold mt-2">
                    +{currentQ.points} نقطة
                  </p>
                )}
              </div>
              
              <Button 
                onClick={handleNext}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {currentQuestion < questions.length - 1 ? "السؤال التالي" : "إنهاء اللعبة"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}