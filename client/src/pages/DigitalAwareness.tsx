import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Layout from "@/components/Layout";
import { useLocation } from "wouter";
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
  User,
  Home,
  ArrowRight,
  RotateCcw,
  Play,
  ExternalLink,
  BookOpen,
  TrendingUp
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface VideoContent {
  id: number;
  title: string;
  description: string;
  youtubeUrl: string;
  thumbnail: string;
  category: "fraud" | "savings";
  duration: string;
}

export default function DigitalAwareness() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [currentLesson, setCurrentLesson] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"lessons" | "videos">("videos");

  const fraudVideos: VideoContent[] = [
    {
      id: 1,
      title: "التحذير من عمليات الاحتيال الرقمي",
      description: "تعرف على أساليب المحتالين وكيفية الحماية منها",
      youtubeUrl: "https://youtu.be/IROPO_ihVws?si=N2Fe_JJSJjJF0aHX",
      thumbnail: "https://img.youtube.com/vi/IROPO_ihVws/maxresdefault.jpg",
      category: "fraud",
      duration: "5:30"
    },
    {
      id: 2,
      title: "حماية البيانات الشخصية من الاختراق",
      description: "نصائح مهمة لحماية معلوماتك الشخصية والمالية",
      youtubeUrl: "https://youtu.be/BNEZ9n3-mFo?si=Yswn11w1dAmNUXb3",
      thumbnail: "https://img.youtube.com/vi/BNEZ9n3-mFo/maxresdefault.jpg",
      category: "fraud",
      duration: "7:15"
    },
    {
      id: 3,
      title: "التعامل الآمن مع الروابط المشبوهة",
      description: "كيفية تمييز الروابط الآمنة من المخادعة",
      youtubeUrl: "https://youtu.be/jceD4Tg4-og?si=UkJPMCtqYbFQqmew",
      thumbnail: "https://img.youtube.com/vi/jceD4Tg4-og/maxresdefault.jpg",
      category: "fraud",
      duration: "4:45"
    },
    {
      id: 4,
      title: "احتيال الهندسة الاجتماعية",
      description: "فهم أساليب المحتالين النفسية وطرق مقاومتها",
      youtubeUrl: "https://youtu.be/l4yqVX0nIw0?si=ieIedbwGJyjiBgUT",
      thumbnail: "https://img.youtube.com/vi/l4yqVX0nIw0/maxresdefault.jpg",
      category: "fraud",
      duration: "6:20"
    },
    {
      id: 5,
      title: "أمان المعاملات المصرفية الإلكترونية",
      description: "ضمان أمان عملياتك المصرفية عبر الإنترنت",
      youtubeUrl: "https://youtu.be/fHHekjOa0bU?si=UUwthxk8rKLxPOox",
      thumbnail: "https://img.youtube.com/vi/fHHekjOa0bU/maxresdefault.jpg",
      category: "fraud",
      duration: "8:10"
    },
    {
      id: 6,
      title: "التسوق الآمن عبر الإنترنت",
      description: "نصائح للتسوق الآمن وتجنب المواقع المخادعة",
      youtubeUrl: "https://youtu.be/0LIjuZrz8Bs?si=vwj6KOwhYPh5W8Ha",
      thumbnail: "https://img.youtube.com/vi/0LIjuZrz8Bs/maxresdefault.jpg",
      category: "fraud",
      duration: "5:55"
    }
  ];

  const savingsVideos: VideoContent[] = [
    {
      id: 7,
      title: "أساسيات الادخار والاستثمار",
      description: "تعلم كيفية بناء خطة ادخار ناجحة",
      youtubeUrl: "https://youtu.be/0xjkPjgzkZI?si=MBMRa42AQmvHD69e",
      thumbnail: "https://img.youtube.com/vi/0xjkPjgzkZI/maxresdefault.jpg",
      category: "savings",
      duration: "12:30"
    },
    {
      id: 8,
      title: "بث مباشر: استراتيجيات الادخار",
      description: "جلسة تفاعلية حول أفضل طرق الادخار والاستثمار",
      youtubeUrl: "https://www.youtube.com/live/ph6gSNodXs0?si=EIzEvbGTGSqyIcLG",
      thumbnail: "https://img.youtube.com/vi/ph6gSNodXs0/maxresdefault.jpg",
      category: "savings",
      duration: "بث مباشر"
    }
  ];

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
      explanation: "الرسائل المشبوهة التي تطلب معلومات شخصية أو تعد بجوائز هي محاولات احتيال. احذفها دائماً.",
      points: 20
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
      explanation: "كلمة المرور سر شخصي ولا يجب مشاركتها مع أي شخص حتى لو كان صديقاً مقرباً.",
      points: 25
    },
    {
      title: "التسوق الآمن",
      scenario: "تريد شراء لعبة من موقع إلكتروني جديد بسعر رخيص جداً مقارنة بالمواقع الأخرى",
      question: "كيف تتأكد من أمان الموقع؟",
      options: [
        "الشراء فوراً لأن السعر جيد",
        "التحقق من أن عنوان الموقع يبدأ بـ https:// ووجود آراء المستخدمين",
        "إدخال معلومات البطاقة الائتمانية مباشرة"
      ],
      correct: 1,
      explanation: "تأكد دائماً من أن الموقع آمن (https://) واقرأ آراء المستخدمين قبل الشراء.",
      points: 30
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
      explanation: "البنوك لا تطلب معلومات حساسة عبر الهاتف. اتصل بالبنك مباشرة للتأكد.",
      points: 35
    },
    {
      title: "مشاركة المعلومات الشخصية",
      scenario: "في لعبة إلكترونية، لاعب آخر يسألك عن اسمك الحقيقي وعنوان منزلك",
      question: "كيف تتعامل مع هذا الطلب؟",
      options: [
        "إخباره بالمعلومات لأنها مجرد لعبة",
        "رفض إعطاء أي معلومات شخصية",
        "إعطاؤه معلومات مزيفة"
      ],
      correct: 1,
      explanation: "لا تشارك معلوماتك الشخصية مع أشخاص لا تعرفهم، حتى في الألعاب.",
      points: 25
    }
  ];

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
      alert(`تم إكمال الاختبار! النقاط النهائية: ${score}`);
      resetQuiz();
    }
  };

  const resetQuiz = () => {
    setCurrentLesson(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const openVideoInNewTab = (url: string) => {
    window.open(url, '_blank');
  };

  const currentLessonData = lessons[currentLesson];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-red-950 dark:via-orange-950 dark:to-yellow-950 p-4">
        {/* Top Control Bar */}
        <div className="flex justify-between items-center mb-6">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setLocation('/home')}
            className="bg-white/90 border-red-300"
          >
            <Home className="h-4 w-4 ml-1" />
            الرئيسية
          </Button>
          <div className="text-center">
            <h1 className="text-xl font-bold text-red-600">الوعي الرقمي</h1>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setLocation('/education')}
            className="bg-white/90 border-red-300"
          >
            <BookOpen className="h-4 w-4 ml-1" />
            التعليم
          </Button>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header Card */}
          <Card className="bg-gradient-to-r from-red-600 to-orange-600 text-white border-0">
            <CardContent className="p-6 text-center">
              <Shield className="h-16 w-16 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">مركز الوعي الرقمي</h2>
              <p className="text-red-100">تعلم كيفية الحماية من الاحتيال الرقمي والتسوق الآمن</p>
            </CardContent>
          </Card>

          {/* Tab Navigation */}
          <div className="flex justify-center space-x-4 space-x-reverse">
            <Button
              variant={activeTab === "videos" ? "default" : "outline"}
              onClick={() => setActiveTab("videos")}
              className={activeTab === "videos" ? "bg-red-600 hover:bg-red-700" : ""}
            >
              <Play className="h-4 w-4 ml-1" />
              مقاطع تعليمية
            </Button>
            <Button
              variant={activeTab === "lessons" ? "default" : "outline"}
              onClick={() => setActiveTab("lessons")}
              className={activeTab === "lessons" ? "bg-red-600 hover:bg-red-700" : ""}
            >
              <AlertTriangle className="h-4 w-4 ml-1" />
              اختبار تفاعلي
            </Button>
          </div>

          {/* Videos Section */}
          {activeTab === "videos" && (
            <div className="space-y-6">
              {/* Fraud Prevention Videos */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-600">
                    <Shield className="h-5 w-5" />
                    مقاطع التحذير من الاحتيال
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {fraudVideos.map((video) => (
                      <div key={video.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                        <div className="relative">
                          <img 
                            src={video.thumbnail} 
                            alt={video.title}
                            className="w-full h-40 object-cover"
                          />
                          <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                            {video.duration}
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-sm mb-2 line-clamp-2">{video.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400 text-xs mb-3 line-clamp-2">
                            {video.description}
                          </p>
                          <Button 
                            size="sm" 
                            className="w-full bg-red-600 hover:bg-red-700"
                            onClick={() => openVideoInNewTab(video.youtubeUrl)}
                          >
                            <ExternalLink className="h-3 w-3 ml-1" />
                            مشاهدة الفيديو
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Savings Education Videos */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-600">
                    <TrendingUp className="h-5 w-5" />
                    مقاطع تعليم الادخار
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {savingsVideos.map((video) => (
                      <div key={video.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                        <div className="relative">
                          <img 
                            src={video.thumbnail} 
                            alt={video.title}
                            className="w-full h-40 object-cover"
                          />
                          <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                            {video.duration}
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-sm mb-2 line-clamp-2">{video.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400 text-xs mb-3 line-clamp-2">
                            {video.description}
                          </p>
                          <Button 
                            size="sm" 
                            className="w-full bg-green-600 hover:bg-green-700"
                            onClick={() => openVideoInNewTab(video.youtubeUrl)}
                          >
                            <ExternalLink className="h-3 w-3 ml-1" />
                            مشاهدة الفيديو
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Interactive Quiz Section */}
          {activeTab === "lessons" && (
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
                    <div className="text-sm text-gray-600">السؤال</div>
                    <div className="text-2xl font-bold text-blue-600">{currentLesson + 1}/{lessons.length}</div>
                  </CardContent>
                </Card>
              </div>

              {/* Progress */}
              <Card>
                <CardContent className="p-4">
                  <Progress value={((currentLesson + 1) / lessons.length) * 100} className="mb-2" />
                  <div className="text-center text-sm text-gray-600">
                    التقدم في الاختبار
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
                    <h3 className="text-lg font-bold text-red-600 mb-4">{currentLessonData.question}</h3>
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
                            : "hover:bg-red-50 dark:hover:bg-red-900/20"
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
                        {selectedAnswer === currentLessonData.correct && (
                          <div className="mt-2 text-sm font-bold text-green-600">
                            +{currentLessonData.points} نقطة!
                          </div>
                        )}
                      </div>

                      <div className="flex justify-center">
                        <Button 
                          onClick={nextLesson}
                          className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white"
                        >
                          {currentLesson < lessons.length - 1 ? 'السؤال التالي' : 'إنهاء الاختبار'}
                          <ArrowRight className="h-4 w-4 mr-2" />
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quiz Controls */}
              <div className="flex gap-3 justify-center">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setLocation('/home')}
                >
                  <Home className="h-4 w-4 ml-1" />
                  الرئيسية
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={resetQuiz}
                >
                  <RotateCcw className="h-4 w-4 ml-1" />
                  إعادة بدء
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}