import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { BookOpen, Clock, CheckCircle, Star } from "lucide-react";

export default function Education() {
  const { data: educationContent = [] } = useQuery({
    queryKey: ["/api/education/content"],
  });

  const { data: userProgress = [] } = useQuery({
    queryKey: ["/api/education/progress"],
  });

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

  const averageProgress = userProgress.length > 0 
    ? userProgress.reduce((sum, p) => sum + p.progress, 0) / userProgress.length 
    : 0;

  return (
    <Layout>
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
                <div className="text-2xl font-bold">{Math.round(averageProgress)}%</div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 ml-1" />
                  <span className="text-sm">{userProgress.filter(p => p.isCompleted).length} دروس مكتملة</span>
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
          {[
            { title: "أساسيات المال", emoji: "💰", color: "from-emerald-500 to-emerald-600" },
            { title: "الادخار", emoji: "🏦", color: "from-blue-500 to-blue-600" },
            { title: "الاستثمار", emoji: "📈", color: "from-purple-500 to-purple-600" },
            { title: "الميزانية", emoji: "📊", color: "from-amber-500 to-amber-600" },
          ].map((category, index) => (
            <Card key={index} className="border-0 shadow-md">
              <CardContent className="p-4">
                <div className={`w-full h-20 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mb-3`}>
                  <span className="text-3xl">{category.emoji}</span>
                </div>
                <h4 className="font-semibold text-center text-gray-900 dark:text-white">
                  {category.title}
                </h4>
              </CardContent>
            </Card>
          ))}
        </div>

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
