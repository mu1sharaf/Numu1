import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { BookOpen, Clock, CheckCircle, Star, Play, ArrowRight, Shield } from "lucide-react";
import { useLocation } from "wouter";

interface UserProgress {
  id: string;
  completed: boolean;
  contentId: string;
}

interface EducationContent {
  id: string;
  title: string;
  category: string;
  difficulty: string;
}

export default function Education() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [, setLocation] = useLocation();
  
  const { data: educationContent = [] } = useQuery<EducationContent[]>({
    queryKey: ["/api/education/content"],
  });

  const { data: userProgress = [] } = useQuery<UserProgress[]>({
    queryKey: ["/api/education/progress"],
  });

  // Type-safe data handling
  const safeEducationContent = Array.isArray(educationContent) ? educationContent : [];
  const safeUserProgress = Array.isArray(userProgress) ? userProgress : [];

  // Static educational content with videos and lessons
  const staticContent: Record<string, any> = {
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
        }
      ],
      lessons: [
        {
          id: "lesson-savings-1",
          title: "أساسيات الادخار",
          titleAr: "أساسيات الادخار",
          description: "تعلم المبادئ الأساسية للادخار الناجح",
          descriptionAr: "تعلم المبادئ الأساسية للادخار الناجح",
          duration: "15 دقيقة",
          difficulty: "beginner",
          completed: false,
          content: "محتوى الدرس هنا..."
        }
      ]
    },
    budgeting: {
      title: "الميزانية",
      emoji: "📊",
      color: "from-green-500 to-green-600",
      videos: [],
      lessons: [
        {
          id: "lesson-budget-1",
          title: "إنشاء ميزانية شخصية",
          titleAr: "إنشاء ميزانية شخصية",
          description: "كيفية تخطيط وإدارة ميزانيتك الشخصية",
          descriptionAr: "كيفية تخطيط وإدارة ميزانيتك الشخصية",
          duration: "20 دقيقة",
          difficulty: "intermediate",
          completed: false,
          content: "محتوى الدرس هنا..."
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
          id: "lesson-investment-1",
          title: "مقدمة في الاستثمار",
          titleAr: "مقدمة في الاستثمار",
          description: "تعلم أساسيات الاستثمار والمخاطر المرتبطة به",
          descriptionAr: "تعلم أساسيات الاستثمار والمخاطر المرتبطة به",
          duration: "25 دقيقة",
          difficulty: "advanced",
          completed: false,
          content: "محتوى الدرس هنا..."
        }
      ]
    }
  };

  const categories = Object.keys(staticContent);

  if (selectedCategory && staticContent[selectedCategory]) {
    const categoryData = staticContent[selectedCategory];
    return (
      <Layout 
        showTopBar={true} 
        topBarTitle={categoryData.title} 
        topBarVariant="gradient"
        showBackButton={true}
      >
        <div className="min-h-screen bg-white dark:bg-gray-900">
          {/* Category Header */}
          <div className={`bg-gradient-to-r ${categoryData.color} text-white p-6 rounded-b-3xl`}>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{categoryData.emoji}</span>
              <h1 className="text-2xl font-bold">{categoryData.title}</h1>
            </div>
          </div>

          {/* Videos Section */}
          {categoryData.videos && categoryData.videos.length > 0 && (
            <div className="p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">الفيديوهات التعليمية</h2>
              <div className="space-y-4">
                {categoryData.videos.map((video: any) => (
                  <Card key={video.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <div className="relative">
                          <img 
                            src={video.thumbnail}
                            alt={video.titleAr}
                            className="w-32 h-20 object-cover rounded-lg"
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Button 
                              size="sm" 
                              variant="secondary"
                              onClick={() => window.open(`https://youtu.be/${video.youtubeId}`, '_blank')}
                              className="bg-red-600 hover:bg-red-700 text-white"
                            >
                              <Play className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                            {video.titleAr}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            {video.descriptionAr}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {video.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Lessons Section */}
          {categoryData.lessons && categoryData.lessons.length > 0 && (
            <div className="p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">الدروس التفاعلية</h2>
              <div className="space-y-4">
                {categoryData.lessons.map((lesson: any) => (
                  <Card key={lesson.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                            {lesson.titleAr}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            {lesson.descriptionAr}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {lesson.duration}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              lesson.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                              lesson.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {lesson.difficulty === 'beginner' ? 'مبتدئ' :
                               lesson.difficulty === 'intermediate' ? 'متوسط' : 'متقدم'}
                            </span>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <BookOpen className="h-4 w-4 mr-2" />
                          ابدأ الدرس
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </Layout>
    );
  }

  return (
    <Layout 
      showTopBar={true} 
      topBarTitle="التعليم المالي" 
      topBarVariant="gradient"
    >
      <div className="min-h-screen bg-white dark:bg-gray-900">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6 rounded-b-3xl">
          <h1 className="text-2xl font-bold mb-2">التعليم المالي</h1>
          <p className="text-blue-100">اكتشف الدروس التعليمية والمحتوى الشامل</p>
        </div>

        {/* Progress Overview */}
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">التقدم الإجمالي</h2>
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-0">
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">الدروس المكتملة</span>
                <span className="text-sm font-bold text-gray-800 dark:text-gray-200">
                  {safeUserProgress.filter((p) => p.completed).length} من {safeEducationContent.length || 12}
                </span>
              </div>
              <Progress 
                value={safeEducationContent.length > 0 ? (safeUserProgress.filter((p) => p.completed).length / safeEducationContent.length) * 100 : 25} 
                className="mb-2"
              />
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="text-xs text-gray-600 dark:text-gray-400">استمر في التعلم لتكسب المزيد من النقاط!</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Categories */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">فئات التعليم</h2>
          </div>
          
          <div className="grid gap-4">
            {categories.map((categoryKey) => {
              const category = staticContent[categoryKey];
              const totalLessons = category.lessons.length + category.videos.length;
              const completedLessons = safeUserProgress.filter((p) => 
                category.lessons.some((l: any) => l.id === p.contentId && p.completed)
              ).length;
              
              return (
                <Card 
                  key={categoryKey}
                  className="hover:shadow-lg transition-all duration-200 cursor-pointer border-0 bg-white/80 backdrop-blur-sm"
                  onClick={() => setSelectedCategory(categoryKey)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center text-white text-xl`}>
                          {category.emoji}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                            {category.title}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                            <span>{totalLessons} دروس</span>
                            <span className="flex items-center gap-1">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              {completedLessons} مكتمل
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-800 dark:text-gray-200">
                            {Math.round((completedLessons / totalLessons) * 100) || 0}%
                          </div>
                        </div>
                        <ArrowRight className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Digital Awareness Card */}
          <Card 
            className="hover:shadow-lg transition-all duration-200 cursor-pointer border-0 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20"
            onClick={() => setLocation('/digital-awareness')}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl flex items-center justify-center text-white">
                    <Shield className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                      الوعي الرقمي
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      تعلم كيفية حماية نفسك من عمليات الاحتيال الرقمية
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}