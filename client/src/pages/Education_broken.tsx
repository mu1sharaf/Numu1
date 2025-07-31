import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { BookOpen, Clock, CheckCircle, Star, Play, ArrowRight, Shield } from "lucide-react";
import { useLocation } from "wouter";

export default function Education() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [, setLocation] = useLocation();
  
  const { data: educationContent = [] } = useQuery({
    queryKey: ["/api/education/content"],
  });

  const { data: userProgress = [] } = useQuery({
    queryKey: ["/api/education/progress"],
  });

  // Type-safe data handling
  const safeEducationContent = Array.isArray(educationContent) ? educationContent : [];
  const safeUserProgress = Array.isArray(userProgress) ? userProgress : [];

  // Static educational content with videos and lessons
  const staticContent = {
    savings: {
      title: "الادخار",
      emoji: "🏦",
      color: "from-blue-500 to-blue-600",
      videos: [
        {
          id: "savings-video-1",
          title: "ثقافة الادخار 💰",
          titleAr: "ثقافة الادخار 💰",
          youtubeId: "k4qKR0Cz7yA",
          thumbnail: `https://img.youtube.com/vi/k4qKR0Cz7yA/maxresdefault.jpg`,
          duration: "1:11",
          description: "تعلم أهمية ثقافة الادخار وكيفية تطبيقها في حياتك اليومية",
          descriptionAr: "تعلم أهمية ثقافة الادخار وكيفية تطبيقها في حياتك اليومية",
          difficulty: "beginner",
          watched: false
        },
        {
          id: "savings-video-2",
          title: "أساسيات الادخار والاستثمار",
          titleAr: "أساسيات الادخار والاستثمار",
          youtubeUrl: "https://youtu.be/0xjkPjgzkZI?si=MBMRa42AQmvHD69e",
          thumbnail: "https://img.youtube.com/vi/0xjkPjgzkZI/maxresdefault.jpg",
          duration: "12:30",
          description: "تعلم كيفية بناء خطة ادخار ناجحة",
          descriptionAr: "تعلم كيفية بناء خطة ادخار ناجحة",
          difficulty: "intermediate",
          watched: false
        },
        {
          id: "savings-video-3",
          title: "بث مباشر: استراتيجيات الادخار",
          titleAr: "بث مباشر: استراتيجيات الادخار",
          youtubeUrl: "https://www.youtube.com/live/ph6gSNodXs0?si=EIzEvbGTGSqyIcLG",
          thumbnail: "https://img.youtube.com/vi/ph6gSNodXs0/maxresdefault.jpg",
          duration: "بث مباشر",
          description: "جلسة تفاعلية حول أفضل طرق الادخار والاستثمار",
          descriptionAr: "جلسة تفاعلية حول أفضل طرق الادخار والاستثمار",
          difficulty: "advanced",
          watched: false
        }
      ],
      lessons: [
        {
          id: "savings-lesson-1",
          title: "قواعد الادخار الذهبية",
          titleAr: "قواعد الادخار الذهبية",
          difficulty: "beginner",
          duration: "5",
          progress: 100,
          completed: true
        },
        {
          id: "savings-lesson-2", 
          title: "كيفية وضع هدف ادخار",
          titleAr: "كيفية وضع هدف ادخار",
          difficulty: "beginner",
          duration: "7",
          progress: 60,
          completed: false
        }
      ]
    },
    basics: {
      title: "أساسيات المال",
      emoji: "💰",
      color: "from-emerald-500 to-emerald-600",
      videos: [],
      lessons: [
        {
          id: "basics-lesson-1",
          title: "ما هو المال وأهميته",
          titleAr: "ما هو المال وأهميته",
          difficulty: "beginner",
          duration: "8",
          progress: 100,
          completed: true,
          content: "المال هو وسيلة التبادل التي نستخدمها لشراء السلع والخدمات. يُعتبر المال أداة مهمة في حياتنا اليومية، فهو يساعدنا على تلبية احتياجاتنا الأساسية مثل الطعام والسكن والملبس. كما يمكن استخدام المال لتحقيق أهدافنا المستقبلية من خلال الادخار والاستثمار. من المهم أن نتعلم كيفية إدارة المال بحكمة منذ الصغر."
        },
        {
          id: "basics-lesson-2",
          title: "الفرق بين الحاجات والرغبات",
          titleAr: "الفرق بين الحاجات والرغبات",
          difficulty: "beginner",
          duration: "6",
          progress: 80,
          completed: false,
          content: "الحاجات هي الأشياء الضرورية للبقاء والعيش بكرامة، مثل الطعام والماء والمأوى والتعليم والرعاية الصحية. أما الرغبات فهي الأشياء التي نريدها ولكنها ليست ضرورية للبقاء، مثل الألعاب الإضافية أو الملابس الفاخرة. فهم هذا الفرق مهم جداً في اتخاذ قرارات مالية حكيمة وترتيب الأولويات."
        }
      ]
    },
    investment: {
      title: "الاستثمار", 
      emoji: "📈",
      color: "from-purple-500 to-purple-600",
      videos: [],
      lessons: [
        {
          id: "investment-lesson-1",
          title: "مقدمة في الاستثمار",
          titleAr: "مقدمة في الاستثمار",
          difficulty: "intermediate",
          duration: "12",
          progress: 0,
          completed: false,
          content: "الاستثمار هو استخدام المال لشراء أصول أو أدوات مالية بهدف تحقيق عوائد مالية في المستقبل. يمكن الاستثمار في أشياء مختلفة مثل الأسهم، السندات، العقارات، أو الذهب. الهدف من الاستثمار هو نمو رأس المال مع مرور الوقت. من المهم فهم أن كل استثمار يحمل مخاطر، لذلك يجب التعلم والاستعانة بالخبراء قبل اتخاذ قرارات استثمارية."
        },
        {
          id: "investment-lesson-2",
          title: "أنواع الاستثمارات الأساسية",
          titleAr: "أنواع الاستثمارات الأساسية",
          difficulty: "intermediate",
          duration: "15",
          progress: 0,
          completed: false,
          content: "هناك عدة أنواع من الاستثمارات: 1) الأسهم: شراء حصة في شركة. 2) السندات: إقراض المال للحكومة أو الشركات مقابل فوائد. 3) الصناديق الاستثمارية: تجميع أموال عدة مستثمرين لاستثمارها في محفظة متنوعة. 4) العقارات: شراء الأراضي أو المباني. 5) الذهب والمعادن النفيسة. كل نوع له مميزاته ومخاطره الخاصة."
        }
      ]
    },
    budget: {
      title: "الميزانية",
      emoji: "📊", 
      color: "from-amber-500 to-amber-600",
      videos: [],
      lessons: [
        {
          id: "budget-lesson-1",
          title: "كيفية إعداد ميزانية شخصية",
          titleAr: "كيفية إعداد ميزانية شخصية",
          difficulty: "beginner",
          duration: "10",
          progress: 100,
          completed: true,
          content: "الميزانية الشخصية هي خطة مالية تساعدك على تتبع دخلك ومصروفاتك. لإعداد ميزانية فعالة: 1) احسب إجمالي دخلك الشهري. 2) اكتب جميع مصروفاتك الثابتة (إيجار، فواتير). 3) حدد المصروفات المتغيرة (طعام، ترفيه). 4) خصص مبلغاً للادخار (10-20% من الدخل). 5) راجع ميزانيتك شهرياً وعدّلها حسب الحاجة."
        },
        {
          id: "budget-lesson-2",
          title: "قاعدة 50/30/20 في الميزانية",
          titleAr: "قاعدة 50/30/20 في الميزانية",
          difficulty: "beginner",
          duration: "8",
          progress: 60,
          completed: false,
          content: "قاعدة 50/30/20 هي طريقة بسيطة لتوزيع الدخل: 50% للحاجات الأساسية (إيجار، طعام، فواتير)، 30% للرغبات (ترفيه، تسوق، هوايات)، 20% للادخار والاستثمار. هذه القاعدة تساعد على تحقيق توازن صحي بين تلبية الاحتياجات الحالية والتخطيط للمستقبل."
        }
      ]
    }
  };

  const getProgressForContent = (contentId: string) => {
    const progress = userProgress.find(p => p.contentId === contentId);
    return progress?.progress || 0;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/20';
      case 'intermediate':
        return 'text-amber-600 bg-amber-100 dark:bg-amber-900/20';
      case 'advanced':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-800';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'مبتدئ';
      case 'intermediate':
        return 'متوسط';
      case 'advanced':
        return 'متقدم';
      default:
        return difficulty;
    }
  };

  // Calculate realistic progress based on completed lessons
  const getAllLessons = () => {
    return Object.values(staticContent).reduce((acc, category) => {
      return acc + category.lessons.length + category.videos.length;
    }, 0);
  };

  const getCompletedLessons = () => {
    return Object.values(staticContent).reduce((acc, category) => {
      const completedLessons = category.lessons.filter(lesson => lesson.completed).length;
      const watchedVideos = category.videos.filter(video => video.watched).length;
      return acc + completedLessons + watchedVideos;
    }, 0);
  };

  const totalLessons = getAllLessons();
  const completedLessons = getCompletedLessons();
  const averageProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <Layout 
      showTopBar={true} 
      topBarTitle="التعليم المالي" 
      topBarVariant="default"
    >
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            🎓 التعليم المالي
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            تعلم إدارة الأموال بطريقة ممتعة وتفاعلية
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="bg-gradient-to-r from-emerald-500 to-primary text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg">تقدمك العام</h3>
                <p className="text-sm opacity-90">استمر في التعلم!</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">{averageProgress}%</div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 ml-1" />
                  <span className="text-sm">{completedLessons} من {totalLessons} دروس مكتملة</span>
                </div>
              </div>
            </div>
            <Progress value={averageProgress} className="bg-white/20" />
          </CardContent>
        </Card>

        {/* Today's Lesson */}
        {educationContent.length > 0 && (
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="w-5 h-5 ml-2 text-primary" />
                درس اليوم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg text-gray-900 dark:text-white">
                      {educationContent[0].titleAr || educationContent[0].title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                      {educationContent[0].contentAr?.substring(0, 150) || 
                       educationContent[0].content?.substring(0, 150)}...
                    </p>
                  </div>
                  <div className="text-2xl ml-3">
                    {educationContent[0].emoji}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      getDifficultyColor(educationContent[0].difficulty)
                    }`}>
                      {getDifficultyLabel(educationContent[0].difficulty)}
                    </span>
                    {educationContent[0].duration && (
                      <div className="flex items-center text-gray-500">
                        <Clock className="w-4 h-4 ml-1" />
                        <span className="text-sm">{educationContent[0].duration} دقيقة</span>
                      </div>
                    )}
                  </div>
                  <Button className="bg-primary hover:bg-primary-600">
                    ابدأ التعلم
                  </Button>
                </div>
                <Progress value={getProgressForContent(educationContent[0].id)} />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Learning Categories */}
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(staticContent).map(([key, category]) => (
            <Card 
              key={key} 
              className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedCategory(selectedCategory === key ? null : key)}
            >
              <CardContent className="p-4">
                <div className={`w-full h-20 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mb-3`}>
                  <span className="text-3xl">{category.emoji}</span>
                </div>
                <h4 className="font-semibold text-center text-gray-900 dark:text-white">
                  {category.title}
                </h4>
                {(category.videos.length > 0 || category.lessons.length > 0) && (
                  <div className="text-center mt-2">
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                      {category.videos.length + category.lessons.length} عنصر
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
          
          {/* Digital Awareness Card */}
          <Card 
            className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setLocation('/digital-awareness')}
          >
            <CardContent className="p-4">
              <div className="w-full h-20 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center mb-3">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-center text-gray-900 dark:text-white">
                الوعي الرقمي
              </h4>
              <div className="text-center mt-2">
                <span className="text-xs bg-red-500/10 text-red-600 px-2 py-1 rounded-full">
                  جديد
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Selected Category Content */}
        {selectedCategory && staticContent[selectedCategory] && (
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-2xl ml-3">{staticContent[selectedCategory].emoji}</span>
                  <span>{staticContent[selectedCategory].title}</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setSelectedCategory(null)}
                >
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Videos Section */}
              {staticContent[selectedCategory].videos.length > 0 && (
                <div>
                  <h4 className="font-semibold text-lg mb-4 flex items-center">
                    <Play className="w-5 h-5 ml-2 text-red-500" />
                    فيديوهات تعليمية
                  </h4>
                  <div className="space-y-4">
                    {staticContent[selectedCategory].videos.map((video) => (
                      <Card key={video.id} className="overflow-hidden">
                        <div className="md:flex">
                          <div className="md:w-1/3">
                            <div className="relative">
                              <img 
                                src={video.thumbnail}
                                alt={video.titleAr}
                                className="w-full h-48 md:h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <Button
                                  onClick={() => {
                                    if (video.youtubeUrl) {
                                      window.open(video.youtubeUrl, '_blank');
                                    } else if (video.youtubeId) {
                                      window.open(`https://youtube.com/watch?v=${video.youtubeId}`, '_blank');
                                    }
                                  }}
                                  className="bg-red-600 hover:bg-red-700 rounded-full w-16 h-16"
                                >
                                  <Play className="w-8 h-8 text-white" />
                                </Button>
                              </div>
                              <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-sm">
                                {video.duration}
                              </div>
                            </div>
                          </div>
                          <div className="md:w-2/3 p-4">
                            <h5 className="font-semibold text-lg mb-2">{video.titleAr}</h5>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                              {video.descriptionAr}
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2 space-x-reverse">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  getDifficultyColor(video.difficulty)
                                }`}>
                                  {getDifficultyLabel(video.difficulty)}
                                </span>
                                <div className="flex items-center text-gray-500">
                                  <Clock className="w-4 h-4 ml-1" />
                                  <span className="text-sm">{video.duration}</span>
                                </div>
                              </div>
                              <Button 
                                onClick={() => {
                                  if (video.youtubeUrl) {
                                    window.open(video.youtubeUrl, '_blank');
                                  } else if (video.youtubeId) {
                                    window.open(`https://youtube.com/watch?v=${video.youtubeId}`, '_blank');
                                  }
                                }}
                                className="bg-red-600 hover:bg-red-700 text-white"
                              >
                                <Play className="w-4 h-4 ml-1" />
                                مشاهدة
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Lessons Section */}
              {staticContent[selectedCategory].lessons.length > 0 && (
                <div>
                  <h4 className="font-semibold text-lg mb-4 flex items-center">
                    <BookOpen className="w-5 h-5 ml-2 text-primary" />
                    الدروس النظرية
                  </h4>
                  <div className="space-y-3">
                    {staticContent[selectedCategory].lessons.map((lesson) => (
                      <Card key={lesson.id} className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <h5 className="font-semibold text-gray-900 dark:text-white">
                                {lesson.titleAr}
                              </h5>
                              {lesson.completed && (
                                <CheckCircle className="w-5 h-5 text-emerald-500 mr-2" />
                              )}
                            </div>
                            <div className="flex items-center space-x-4 space-x-reverse">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                getDifficultyColor(lesson.difficulty)
                              }`}>
                                {getDifficultyLabel(lesson.difficulty)}
                              </span>
                              <div className="flex items-center text-gray-500">
                                <Clock className="w-4 h-4 ml-1" />
                                <span className="text-sm">{lesson.duration} دقيقة</span>
                              </div>
                            </div>
                          </div>
                          <Button
                            variant={lesson.completed ? "outline" : "default"}
                            size="sm"
                          >
                            {lesson.completed ? "مراجعة" : "ابدأ"}
                          </Button>
                        </div>
                        
                        {lesson.progress > 0 && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600 dark:text-gray-400">التقدم</span>
                              <span className="font-medium">{Math.round(lesson.progress)}%</span>
                            </div>
                            <Progress value={lesson.progress} />
                          </div>
                        )}
                        
                        {lesson.content && (
                          <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                              {lesson.content.substring(0, 200)}...
                            </p>
                          </div>
                        )}
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* All Lessons */}
        <Card>
          <CardHeader>
            <CardTitle>جميع الدروس</CardTitle>
          </CardHeader>
          <CardContent>
            {educationContent.length > 0 ? (
              <div className="space-y-4">
                {educationContent.map((content) => {
                  const progress = getProgressForContent(content.id);
                  const isCompleted = progress >= 100;
                  
                  return (
                    <div key={content.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <span className="text-xl ml-2">{content.emoji}</span>
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                              {content.titleAr || content.title}
                            </h4>
                            {isCompleted && (
                              <CheckCircle className="w-5 h-5 text-emerald-500 mr-2" />
                            )}
                          </div>
                          <div className="flex items-center space-x-4 space-x-reverse mb-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              getDifficultyColor(content.difficulty)
                            }`}>
                              {getDifficultyLabel(content.difficulty)}
                            </span>
                            {content.duration && (
                              <div className="flex items-center text-gray-500">
                                <Clock className="w-4 h-4 ml-1" />
                                <span className="text-sm">{content.duration} دقيقة</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <Button
                          variant={isCompleted ? "outline" : "default"}
                          size="sm"
                        >
                          {isCompleted ? "مراجعة" : "ابدأ"}
                        </Button>
                      </div>
                      
                      {progress > 0 && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">التقدم</span>
                            <span className="font-medium">{Math.round(progress)}%</span>
                          </div>
                          <Progress value={progress} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>لا توجد دروس متاحة حالياً</p>
                <p className="text-sm">سيتم إضافة محتوى تعليمي قريباً</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
