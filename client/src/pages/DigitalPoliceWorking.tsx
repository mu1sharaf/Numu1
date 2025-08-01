import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import BackButton from "@/components/BackButton";
import { Shield, CheckCircle, XCircle, Trophy } from "lucide-react";

const questions = [
  {
    question: "وصلك رابط مشبوه في رسالة، ماذا تفعل؟ 🕵️‍♂️",
    options: ["أضغط على الرابط لأرى ما فيه", "أحذف الرسالة فوراً", "أشاركها مع أصدقائي"],
    correct: 1,
    explanation: "أحسنت أيها الشرطي الرقمي! 🎉 احذف الرسائل المشبوهة فوراً لحماية نفسك!"
  },
  {
    question: "طلب منك شخص معلوماتك الشخصية، ماذا تفعل؟ 🔐",
    options: ["أعطيه المعلومات", "أرفض وأخبر والدي", "أعطيه معلومات مزيفة"],
    correct: 1,
    explanation: "ممتاز! 🌟 لا تشارك معلوماتك الشخصية مع الغرباء أبداً!"
  },
  {
    question: "ظهر تحذير مزيف على الجهاز، ماذا تفعل؟ 💻",
    options: ["أضغط لإصلاح الجهاز", "أغلق النافذة وأخبر والدي", "أحمل البرنامج"],
    correct: 1,
    explanation: "بطل حقيقي! 🦸‍♂️ التحذيرات المزيفة خطيرة! أغلقها وأخبر والديك."
  }
];

export default function DigitalPoliceWorking() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setGameFinished(true);
    }
  };

  const restartGame = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setGameFinished(false);
    setShowExplanation(false);
  };

  if (gameFinished) {
    const isGoodScore = score >= 2;
    return (
      <div className="min-h-screen p-4 space-y-4" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
        <BackButton to="/children/learn" />
        
        <Card className="text-center p-6 bg-gradient-to-br from-green-50 to-blue-50">
          <CardHeader>
            <Shield className="w-20 h-20 mx-auto text-blue-600 mb-4 animate-pulse" />
            <CardTitle className="text-2xl">🎉 مبروك أيها الشرطي الرقمي! 🎉</CardTitle>
            <p className="text-gray-600 mt-2">لقد أكملت تدريب الأمان الرقمي بنجاح!</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-4xl font-bold text-blue-600">{score}/{questions.length}</div>
            
            <Badge className={isGoodScore ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
              <Trophy className="w-4 h-4 ml-1" />
              {isGoodScore ? "شرطي رقمي ممتاز! 🏆" : "تحتاج للمزيد من التدريب 💪"}
            </Badge>

            <div className="bg-blue-50 rounded-lg p-4 text-right">
              <h3 className="font-bold text-blue-800 mb-2">ما تعلمته اليوم:</h3>
              <ul className="text-blue-700 space-y-1 text-sm">
                <li>• كيفية التعرف على الرسائل المشبوهة</li>
                <li>• أهمية حماية المعلومات الشخصية</li>
                <li>• تجنب النوافذ المزيفة</li>
              </ul>
            </div>

            <div className="space-y-2">
              <Button onClick={restartGame} className="w-full bg-blue-600 hover:bg-blue-700">
                🔄 تدرب مرة أخرى
              </Button>
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/children/learn'} 
                className="w-full"
              >
                📚 العودة للتعلم
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen p-4 space-y-4" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
      <BackButton to="/children/learn" />
      
      <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8" />
              <div>
                <CardTitle>الشرطي الرقمي 👮‍♂️</CardTitle>
                <p className="text-sm">تعلم الأمان الرقمي</p>
              </div>
            </div>
            <Badge className="bg-white/20 text-white">
              {currentQuestion + 1}/{questions.length}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-right text-lg">{question.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {question.options.map((option, index) => {
            let buttonStyle = "w-full p-4 text-right border-2 rounded-lg transition-all ";
            
            if (selectedAnswer === null) {
              buttonStyle += "border-gray-200 hover:border-blue-300 hover:bg-blue-50";
            } else if (index === question.correct) {
              buttonStyle += "border-green-500 bg-green-50 text-green-800";
            } else if (index === selectedAnswer) {
              buttonStyle += "border-red-500 bg-red-50 text-red-800";
            } else {
              buttonStyle += "border-gray-200 bg-gray-50";
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
                className={buttonStyle}
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center">
                    {selectedAnswer !== null && index === question.correct && <CheckCircle className="w-4 h-4" />}
                    {selectedAnswer === index && index !== question.correct && <XCircle className="w-4 h-4" />}
                    {selectedAnswer === null && <span className="text-sm font-bold">{index + 1}</span>}
                  </div>
                  <span className="flex-1">{option}</span>
                </div>
              </button>
            );
          })}
        </CardContent>
      </Card>

      {showExplanation && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Shield className="w-6 h-6 text-green-600 mt-1" />
              <div>
                <h3 className="font-bold text-green-800 mb-1">شرح الشرطي الرقمي:</h3>
                <p className="text-green-700 text-right">{question.explanation}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {showExplanation && (
        <Button 
          onClick={nextQuestion} 
          className="w-full bg-green-600 hover:bg-green-700 py-6 text-lg"
        >
          {currentQuestion < questions.length - 1 ? "🚀 السؤال التالي" : "🏆 إنهاء اللعبة"}
        </Button>
      )}
    </div>
  );
}