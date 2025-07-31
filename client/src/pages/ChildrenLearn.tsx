import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Star, 
  Trophy,
  Play,
  CheckCircle,
  Coins,
  PiggyBank,
  Target,
  Shield,
  Gamepad2,
  Award,
  Lock
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import ChildrenTopBar from "@/components/ChildrenTopBar";

export default function ChildrenLearn() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);

  // Fetch learning progress
  const { data: learningData = {
    completedLessons: 0,
    totalLessons: 8,
    points: 0,
    streak: 0,
    currentLevel: 1,
    achievements: []
  } } = useQuery({
    queryKey: ["/api/children/learning"],
    enabled: !!user,
  }) as { data: {
    completedLessons: number;
    totalLessons: number;
    points: number;
    streak: number;
    currentLevel: number;
    achievements: any[];
  }};

  // Complete lesson mutation
  const completeLessonMutation = useMutation({
    mutationFn: async (lessonId: number) => {
      const response = await fetch('/api/children/complete-lesson', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ lessonId }),
      });
      return response.json();
    },
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ["/api/children/learning"] });
      toast({
        title: "رائع! 🌟",
        description: `أكملت درساً جديداً وحصلت على ${data.pointsEarned || 10} نقطة!`,
      });
      setSelectedLesson(null);
    },
  });

  const lessons = [
    {
      id: 1,
      title: "ما هو المال؟",
      description: "المال هو وسيلة تبادل نستخدمها لشراء الأشياء التي نحتاجها. في السعودية نستخدم الريال السعودي. تعلم كيف ظهر المال وتطور عبر التاريخ من المقايضة إلى العملات المعدنية والورقية.",
      icon: Coins,
      color: "bg-yellow-500",
      difficulty: "سهل",
      points: 10,
      duration: "5 دقائق"
    },
    {
      id: 2,
      title: "كيف نحصل على المال؟",
      description: "تعرف على طرق كسب المال المختلفة",
      icon: PiggyBank,
      color: "bg-green-500",
      difficulty: "سهل",
      points: 15,
      duration: "7 دقائق"
    },
    {
      id: 3,
      title: "أهمية التوفير",
      description: "لماذا ندخر المال وكيف نبدأ؟",
      icon: Star,
      color: "bg-blue-500",
      difficulty: "متوسط",
      points: 20,
      duration: "8 دقائق"
    },
    {
      id: 4,
      title: "وضع الأهداف المالية",
      description: "كيف تضع أهدافاً ذكية لتوفيرك",
      icon: Target,
      color: "bg-purple-500",
      difficulty: "متوسط",
      points: 25,
      duration: "10 دقائق"
    },
    {
      id: 5,
      title: "الحاجات والرغبات",
      description: "الفرق بين ما نحتاجه وما نريده",
      icon: Shield,
      color: "bg-red-500",
      difficulty: "متوسط",
      points: 20,
      duration: "8 دقائق"
    },
    {
      id: 6,
      title: "التسوق الذكي",
      description: "كيف نشتري بذكاء ونوفر المال",
      icon: CheckCircle,
      color: "bg-indigo-500",
      difficulty: "صعب",
      points: 30,
      duration: "12 دقائق"
    },
    {
      id: 7,
      title: "الأمان المالي",
      description: "كيف نحافظ على أموالنا آمنة",
      icon: Shield,
      color: "bg-orange-500",
      difficulty: "صعب",
      points: 25,
      duration: "10 دقائق"
    },
    {
      id: 8,
      title: "التخطيط للمستقبل",
      description: "كيف نخطط مالياً لأحلامنا المستقبلية",
      icon: Trophy,
      color: "bg-pink-500",
      difficulty: "صعب",
      points: 35,
      duration: "15 دقائق"
    }
  ];

  const achievements = [
    { name: "بداية التعلم", icon: BookOpen, earned: learningData.completedLessons >= 1 },
    { name: "متعلم نشيط", icon: Star, earned: learningData.completedLessons >= 3 },
    { name: "خبير مالي صغير", icon: Trophy, earned: learningData.completedLessons >= 5 },
    { name: "ماستر التوفير", icon: Award, earned: learningData.completedLessons >= 8 },
  ];

  const getLessonStatus = (lessonId: number) => {
    if (lessonId <= learningData.completedLessons) return "completed";
    if (lessonId === learningData.completedLessons + 1) return "available";
    return "locked";
  };

  return (
    <div className="min-h-screen" style={{
      background: '#FFFFFF',
      position: 'relative'
    }}>
      <ChildrenTopBar />
      
      <div className="p-3 space-y-3 max-w-md mx-auto">
      {/* Header */}
      <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
        background: 'linear-gradient(135deg, #00B5A5 0%, #4FC3F7 100%)',
        boxShadow: '0 8px 32px rgba(0, 181, 165, 0.3)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        backdropFilter: 'blur(16px)'
      }}>
        <CardContent className="p-4 text-center text-white">
          <BookOpen className="h-8 w-8 mx-auto mb-2 drop-shadow-lg" />
          <h1 className="text-lg font-bold mb-1">تعلم المال</h1>
          <p className="text-sm opacity-90">اكتشف أسرار المال والتوفير بطريقة ممتعة</p>
        </CardContent>
      </Card>

      {/* Progress Overview */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
          background: 'rgba(255, 255, 255, 0.95)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(16px)'
        }}>
          <CardContent className="p-3 text-center">
            <Trophy className="h-6 w-6 mx-auto mb-1" style={{ color: '#FF9500' }} />
            <div className="text-lg font-bold" style={{ color: '#FF9500' }}>{learningData.points || 150}</div>
            <div className="text-xs text-gray-600">نقاط التعلم</div>
          </CardContent>
        </Card>

        <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
          background: 'rgba(255, 255, 255, 0.95)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(16px)'
        }}>
          <CardContent className="p-3 text-center">
            <Gamepad2 className="h-6 w-6 mx-auto mb-1" style={{ color: '#00B5A5' }} />
            <div className="text-lg font-bold" style={{ color: '#00B5A5' }}>2/8</div>
            <div className="text-xs text-gray-600">دروس مكتملة</div>
          </CardContent>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
        background: 'rgba(255, 255, 255, 0.95)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        backdropFilter: 'blur(16px)'
      }}>
        <CardContent className="p-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-semibold text-gray-800">تقدمك في التعلم</h3>
              <Badge style={{ background: '#00B5A5' }} className="text-white text-xs">
                المستوى 1
              </Badge>
            </div>
            <Progress value={25} className="h-3" />
            <p className="text-xs text-gray-600 text-center">25% مكتمل</p>
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-yellow-500" />
            إنجازاتك
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg text-center transition-all ${
                  achievement.earned 
                    ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30 scale-105' 
                    : 'bg-gray-100 dark:bg-gray-800 opacity-50'
                }`}
              >
                <achievement.icon className={`h-6 w-6 mx-auto mb-2 ${achievement.earned ? 'text-yellow-600' : 'text-gray-400'}`} />
                <div className={`text-sm font-medium ${achievement.earned ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>
                  {achievement.name}
                </div>
                {achievement.earned && (
                  <Badge className="mt-1 bg-green-500 text-white text-xs">
                    ✓ حققتها!
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Lessons */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-gray-800">الدروس التعليمية</h2>
        
        {lessons.map((lesson) => {
          const status = getLessonStatus(lesson.id);
          const isLocked = status === "locked";
          const isCompleted = status === "completed";
          const isAvailable = status === "available";

          return (
            <Card 
              key={lesson.id}
              className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02] cursor-pointer"
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(16px)',
                opacity: isLocked ? 0.6 : 1
              }}
              onClick={() => {
                if (isAvailable) {
                  setSelectedLesson(lesson.id);
                } else if (isLocked) {
                  toast({
                    title: "درس مقفل",
                    description: "يجب إكمال الدروس السابقة أولاً",
                    variant: "destructive",
                  });
                }
              }}
            >
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  {/* Lesson Icon */}
                  <div className={`w-10 h-10 rounded-lg ${lesson.color} flex items-center justify-center ${isLocked ? 'grayscale' : ''}`}>
                    {isLocked ? (
                      <Lock className="h-6 w-6 text-white" />
                    ) : isCompleted ? (
                      <CheckCircle className="h-6 w-6 text-white" />
                    ) : (
                      <lesson.icon className="h-5 w-5 text-white" />
                    )}
                  </div>

                  {/* Lesson Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-sm text-gray-800">{lesson.title}</h3>
                      {isCompleted && <Star className="h-3 w-3 text-yellow-500" />}
                    </div>
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                      {lesson.description.length > 50 ? lesson.description.substring(0, 50) + '...' : lesson.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs">
                      <Badge variant="outline" className="text-xs h-5">
                        {lesson.difficulty}
                      </Badge>
                      <span className="text-gray-500">⏱ {lesson.duration}</span>
                      <span style={{ color: '#00B5A5' }} className="font-semibold">+{lesson.points} نقطة</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="text-center">
                    {isCompleted ? (
                      <Badge className="bg-green-500 text-white">
                        <CheckCircle className="h-3 w-3 ml-1" />
                        مكتمل
                      </Badge>
                    ) : isAvailable ? (
                      <Button size="sm" className="h-7 text-xs px-2" style={{ background: '#00B5A5' }}>
                        <Play className="h-3 w-3 ml-1" />
                        ابدأ
                      </Button>
                    ) : (
                      <Lock className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Lesson Modal */}
      {selectedLesson && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              {(() => {
                const lesson = lessons.find(l => l.id === selectedLesson);
                if (!lesson) return null;

                return (
                  <div className="space-y-6">
                    <div className="text-center">
                      <lesson.icon className={`h-16 w-16 mx-auto mb-4 p-3 rounded-full ${lesson.color} text-white`} />
                      <h2 className="text-2xl font-bold mb-2">{lesson.title}</h2>
                      <p className="text-gray-600 dark:text-gray-400">{lesson.description}</p>
                    </div>

                    {/* Lesson Content */}
                    <div className="space-y-4 text-sm">
                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <h3 className="font-semibold mb-2">في هذا الدرس ستتعلم:</h3>
                        <ul className="space-y-1 text-sm">
                          <li>• المفاهيم الأساسية</li>
                          <li>• أمثلة عملية من الحياة</li>
                          <li>• نصائح مفيدة للتطبيق</li>
                          <li>• تمارين تفاعلية</li>
                        </ul>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <div className="font-semibold text-purple-600">المدة</div>
                          <div className="text-sm">{lesson.duration}</div>
                        </div>
                        <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                          <div className="font-semibold text-yellow-600">النقاط</div>
                          <div className="text-sm">+{lesson.points}</div>
                        </div>
                        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <div className="font-semibold text-green-600">المستوى</div>
                          <div className="text-sm">{lesson.difficulty}</div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => completeLessonMutation.mutate(selectedLesson)}
                        disabled={completeLessonMutation.isPending}
                        className="flex-1 bg-green-500 hover:bg-green-600 h-12 text-lg"
                      >
                        <Play className="h-5 w-5 ml-2" />
                        ابدأ الدرس الآن
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => setSelectedLesson(null)}
                        className="px-6"
                      >
                        إغلاق
                      </Button>
                    </div>
                  </div>
                );
              })()}
            </CardContent>
          </Card>
        </div>
      )}
      </div>
    </div>
  );
}