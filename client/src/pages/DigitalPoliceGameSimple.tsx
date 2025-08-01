import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import BackButton from "@/components/BackButton";
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Trophy, 
  AlertTriangle,
  Eye,
  Lock,
  Smartphone
} from "lucide-react";

const lessons = [
  {
    title: "التعرف على الرسائل المشبوهة 🕵️‍♂️",
    scenario: "وصلتك رسالة تقول: 'مبروك! ربحت جائزة! اضغط هنا واكتب اسمك!'",
    question: "ماذا يفعل الشرطي الرقمي الذكي؟",
    options: [
      "أضغط على الرابط لأحصل على الجائزة 🎁",
      "أحذف الرسالة ولا أضغط على شيء 🗑️",
      "أرسل اسمي للحصول على الجائزة 📝"
    ],
    correct: 1,
    explanation: "أحسنت أيها الشرطي الرقمي! 🎉 الرسائل المشبوهة خطيرة جداً. احذفها دائماً!",
    points: 20
  },
  {
    title: "حماية كلمة المرور 🔐",
    scenario: "صديقك في المدرسة يطلب منك كلمة مرور اللعبة الخاصة بك",
    question: "ما هو القرار الصحيح للشرطي الرقمي؟",
    options: [
      "أعطيه كلمة المرور لأنه صديقي 👥",
      "أرفض إعطاء كلمة المرور لأي شخص 🛡️",
      "أعطيه نصف كلمة المرور فقط ✂️"
    ],
    correct: 1,
    explanation: "ممتاز! 🌟 كلمة المرور سر خاص بك فقط. لا تشاركها مع أحد حتى لو كان صديقك!",
    points: 25
  },
  {
    title: "التعامل مع الغرباء 👤",
    scenario: "في لعبة أونلاين، شخص غريب يسألك: 'ما اسمك الحقيقي؟ أين تسكن؟'",
    question: "كيف يتصرف الشرطي الرقمي الحكيم؟",
    options: [
      "أخبره بكل المعلومات لأنه لاعب مثلي 🎮",
      "أرفض إعطاء معلوماتي الشخصية 🚫",
      "أعطيه اسماً مزيفاً فقط 🎭"
    ],
    correct: 1,
    explanation: "رائع! 👏 المعلومات الشخصية مثل اسمك وعنوانك يجب أن تبقى سرية مع الغرباء!",
    points: 30
  },
  {
    title: "المكالمات المشبوهة ☎️",
    scenario: "اتصل بك شخص يقول: 'أنا من البنك، نحتاج رقم بطاقة والدك للتأكد'",
    question: "ماذا يفعل الشرطي الرقمي المتدرب؟",
    options: [
      "أعطيه الرقم لأنه من البنك 🏦",
      "أقفل المكالمة وأخبر والدي فوراً 📞",
      "أطلب منه الاتصال مرة أخرى لاحقاً ⏰"
    ],
    correct: 1,
    explanation: "عظيم! 🎯 البنوك الحقيقية لا تطلب معلومات سرية عبر الهاتف. أخبر والديك دائماً!",
    points: 35
  },
  {
    title: "النوافذ المزيفة 💻",
    scenario: "ظهرت نافذة على الكمبيوتر تقول: 'خطر! جهازك مصاب! اضغط هنا للإصلاح!'",
    question: "ما هو تصرف الشرطي الرقمي الخبير؟",
    options: [
      "أضغط فوراً لإصلاح الجهاز ⚡",
      "أغلق النافذة وأخبر والدي 🔄",
      "أحمل البرنامج المقترح 💾"
    ],
    correct: 1,
    explanation: "بطل حقيقي! 🦸‍♂️ هذه نوافذ مزيفة تحاول خداعك. أغلقها واطلب المساعدة!",
    points: 25
  }
];

export default function DigitalPoliceGameSimple() {
  console.log('DigitalPoliceGameSimple component loaded'); // Debug log
  const [currentLesson, setCurrentLesson] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // Safety check for lessons data
  if (!lessons || lessons.length === 0) {
    console.error('No lessons data available');
    return (
      <div className="min-h-screen p-4 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
        <div className="text-center">
          <h2 className="text-xl font-bold mb-4">جاري تحميل اللعبة...</h2>
          <BackButton to="/children/learn" />
        </div>
      </div>
    );
  }

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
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
      setGameFinished(true);
    }
  };

  const restartGame = () => {
    setCurrentLesson(0);
    setSelectedAnswer(null);
    setScore(0);
    setGameFinished(false);
    setShowResult(false);
  };

  if (gameFinished) {
    const maxScore = lessons.reduce((sum, lesson) => sum + lesson.points, 0);
    const percentage = (score / maxScore) * 100;
    const getRank = () => {
      if (percentage >= 90) return { rank: "شرطي رقمي خبير! 🏆", color: "bg-yellow-100 text-yellow-800", emoji: "🥇" };
      if (percentage >= 75) return { rank: "شرطي رقمي ممتاز! 🌟", color: "bg-green-100 text-green-800", emoji: "🥈" };
      if (percentage >= 60) return { rank: "شرطي رقمي جيد! 👍", color: "bg-blue-100 text-blue-800", emoji: "🥉" };
      return { rank: "متدرب شرطي رقمي! 💪", color: "bg-gray-100 text-gray-800", emoji: "🎖️" };
    };
    const rankInfo = getRank();

    return (
      <div className="min-h-screen p-4 space-y-4" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
        <BackButton to="/children/learn" />
        
        <Card className="text-center p-6 bg-gradient-to-br from-green-50 to-blue-50">
          <CardHeader>
            <Shield className="w-20 h-20 mx-auto text-blue-600 mb-4 animate-pulse" />
            <CardTitle className="text-2xl">🎉 مبروك أيها الشرطي الرقمي! 🎉</CardTitle>
            <p className="text-gray-600 mt-2">لقد أكملت تدريب الأمان الرقمي بنجاح!</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="text-5xl font-bold text-blue-600 mb-2">{score}</div>
              <div className="text-sm text-gray-500">من أصل {maxScore} نقطة</div>
              <div className="text-lg font-semibold text-gray-700">{Math.round(percentage)}%</div>
            </div>
            
            <Badge className={`${rankInfo.color} text-lg py-2 px-4`}>
              <Trophy className="w-5 h-5 ml-2" />
              {rankInfo.rank}
            </Badge>

            <div className="text-4xl mb-4">{rankInfo.emoji}</div>

            <div className="bg-blue-50 rounded-lg p-4 text-right">
              <h3 className="font-bold text-blue-800 mb-2">ما تعلمته اليوم:</h3>
              <ul className="text-blue-700 space-y-1 text-sm">
                <li>• كيفية التعرف على الرسائل المشبوهة</li>
                <li>• أهمية حماية كلمة المرور</li>
                <li>• عدم مشاركة المعلومات الشخصية</li>
                <li>• التعامل مع المكالمات المشبوهة</li>
                <li>• تجنب النوافذ المزيفة</li>
              </ul>
            </div>

            <div className="space-y-3">
              <Button 
                onClick={restartGame} 
                className="w-full bg-blue-600 hover:bg-blue-700 py-3 text-lg"
              >
                🔄 تدرب مرة أخرى
              </Button>
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/children/learn'} 
                className="w-full py-3 text-lg"
              >
                📚 العودة للتعلم
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentLessonData = lessons[currentLesson];
  const progress = ((currentLesson + 1) / lessons.length) * 100;

  return (
    <div className="min-h-screen p-4 space-y-4" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
      <BackButton to="/children/learn" />
      
      {/* Header */}
      <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-10 h-10" />
              <div>
                <CardTitle className="text-xl">الشرطي الرقمي 👮‍♂️</CardTitle>
                <p className="text-blue-100 text-sm">تدريب الأمان الرقمي للأبطال الصغار</p>
              </div>
            </div>
            <div className="text-right">
              <Badge className="bg-white/20 text-white mb-1">
                المهمة {currentLesson + 1}/{lessons.length}
              </Badge>
              <div className="text-xs text-blue-100">النقاط: {score}</div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>تقدم التدريب</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-3 bg-white/50" />
      </div>

      {/* Lesson Card */}
      <Card className="border-2 border-blue-200 bg-gradient-to-br from-white to-blue-50">
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg text-right text-blue-800">
                {currentLessonData.title}
              </CardTitle>
              <div className="mt-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800 text-right font-medium">
                  <strong>الموقف:</strong> {currentLessonData.scenario}
                </p>
              </div>
              <p className="mt-3 text-blue-700 font-semibold text-right">
                {currentLessonData.question}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {currentLessonData.options.map((option, index) => {
              let buttonClass = "w-full p-4 text-right border-2 rounded-xl transition-all duration-200 text-base ";
              
              if (selectedAnswer === null) {
                buttonClass += "border-gray-200 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md";
              } else if (index === currentLessonData.correct) {
                buttonClass += "border-green-500 bg-green-50 text-green-800 shadow-lg";
              } else if (index === selectedAnswer && index !== currentLessonData.correct) {
                buttonClass += "border-red-500 bg-red-50 text-red-800 shadow-lg";
              } else {
                buttonClass += "border-gray-200 bg-gray-50 text-gray-600";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={buttonClass}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center flex-shrink-0">
                      {selectedAnswer !== null && index === currentLessonData.correct && (
                        <CheckCircle className="w-5 h-5" />
                      )}
                      {selectedAnswer === index && index !== currentLessonData.correct && (
                        <XCircle className="w-5 h-5" />
                      )}
                      {selectedAnswer === null && (
                        <span className="text-sm font-bold">{String.fromCharCode(65 + index)}</span>
                      )}
                    </div>
                    <span className="flex-1 leading-relaxed">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Explanation */}
      {showResult && (
        <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-blue-50">
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-green-800 mb-2 text-lg">شرح الشرطي الرقمي:</h3>
                <p className="text-green-700 text-right leading-relaxed text-base">
                  {currentLessonData.explanation}
                </p>
                <div className="mt-3 flex justify-between items-center">
                  <Badge className="bg-green-100 text-green-800">
                    +{currentLessonData.points} نقطة
                  </Badge>
                  <div className="text-sm text-green-600">
                    مجموع النقاط: {score}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Next Button */}
      {showResult && (
        <Button 
          onClick={nextLesson} 
          className="w-full bg-green-600 hover:bg-green-700 text-white py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
        >
          {currentLesson < lessons.length - 1 ? (
            <>
              🚀 المهمة التالية
            </>
          ) : (
            <>
              🏆 إنهاء التدريب
            </>
          )}
        </Button>
      )}
    </div>
  );
}