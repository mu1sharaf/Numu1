import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  Star, 
  Trophy,
  BookOpen,
  Target,
  Calendar,
  Gift,
  Settings,
  Edit,
  Save,
  X,
  Award,
  TrendingUp,
  PiggyBank,
  Coins
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import ChildrenTopBar from "@/components/ChildrenTopBar";

// اسم الطفل الثابت
const CHILD_NAME = "أحمد";

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: any;
  earned: boolean;
  dateEarned?: string;
  points: number;
}

interface ChildProfile {
  name: string;
  age: number;
  avatar: string;
  totalPoints: number;
  currentLevel: number;
  completedLessons: number;
  totalSavings: number;
  achievements: Achievement[];
  favoriteSubject: string;
  joinDate: string;
}

export default function ChildrenProfile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editedAge, setEditedAge] = useState(10);

  // Fetch child profile data
  const { data: profileData = {
    name: CHILD_NAME,
    age: 10,
    avatar: "👦",
    totalPoints: 250,
    currentLevel: 3,
    completedLessons: 8,
    totalSavings: 200,
    achievements: [],
    favoriteSubject: "الادخار والتخطيط",
    joinDate: "2024-01-15"
  } } = useQuery({
    queryKey: ["/api/children/profile"],
    enabled: !!user,
  }) as { data: ChildProfile };

  // Sample achievements data
  const achievements: Achievement[] = [
    {
      id: "first-lesson",
      name: "بداية التعلم",
      description: "أكمل درسك الأول",
      icon: BookOpen,
      earned: true,
      dateEarned: "2024-01-20",
      points: 10
    },
    {
      id: "first-save",
      name: "أول ادخار",
      description: "ادخر 50 ريال لأول مرة",
      icon: PiggyBank,
      earned: true,
      dateEarned: "2024-01-25",
      points: 20
    },
    {
      id: "quiz-master",
      name: "بطل المسابقات",
      description: "احصل على 100% في 3 مسابقات",
      icon: Trophy,
      earned: true,
      dateEarned: "2024-02-01",
      points: 30
    },
    {
      id: "saving-goal",
      name: "محقق الأهداف",
      description: "حقق هدف ادخار كبير",
      icon: Target,
      earned: false,
      points: 50
    },
    {
      id: "digital-police",
      name: "الشرطي الرقمي",
      description: "اكمل جميع تحديات الأمان الرقمي",
      icon: Award,
      earned: false,
      points: 40
    },
    {
      id: "money-expert",
      name: "خبير المال",
      description: "احصل على 500 نقطة",
      icon: Star,
      earned: false,
      points: 100
    }
  ];

  const earnedAchievements = achievements.filter(a => a.earned);
  const progressToNextLevel = ((profileData.totalPoints % 100) / 100) * 100;

  const handleSaveProfile = () => {
    // Here you would typically save to the backend
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen" style={{
      background: '#FFFFFF',
      position: 'relative'
    }}>
      <ChildrenTopBar />
      
      <div className="p-3 space-y-4 max-w-md mx-auto">
        {/* Profile Header */}
        <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02] rounded-3xl" style={{
          background: 'linear-gradient(135deg, #00B5A5 0%, #4FC3F7 100%)',
          boxShadow: '0 8px 32px rgba(0, 181, 165, 0.3)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(16px)'
        }}>
          <CardContent className="p-4 text-center text-white">
            <div className="relative mb-4">
              <div className="w-20 h-20 rounded-full mx-auto bg-white/20 flex items-center justify-center text-4xl mb-2">
                👦
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-0 right-4 text-white hover:bg-white/20"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? <X className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
              </Button>
            </div>
            
            <h1 className="text-xl font-bold mb-1">{CHILD_NAME}</h1>
            
            {isEditing ? (
              <div className="space-y-3 text-left">
                <div>
                  <Label className="text-white text-sm">العمر</Label>
                  <Input 
                    type="number" 
                    value={editedAge}
                    onChange={(e) => setEditedAge(parseInt(e.target.value))}
                    className="bg-white/20 border-white/30 text-white placeholder-white/70"
                    min="5"
                    max="18"
                  />
                </div>
                <Button
                  onClick={handleSaveProfile}
                  className="w-full bg-white/20 hover:bg-white/30 text-white"
                >
                  <Save className="w-4 h-4 ml-2" />
                  حفظ التغييرات
                </Button>
              </div>
            ) : (
              <>
                <p className="text-sm opacity-90 mb-3">{profileData.age} سنة • المستوى {profileData.currentLevel}</p>
                <div className="flex justify-center gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold">{profileData.totalPoints}</div>
                    <div className="text-xs opacity-80">نقطة</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold">{profileData.completedLessons}</div>
                    <div className="text-xs opacity-80">درس مكتمل</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold">{profileData.totalSavings}</div>
                    <div className="text-xs opacity-80">ريال مدخر</div>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Level Progress */}
        <Card className="border-0" style={{
          background: 'rgba(255, 255, 255, 0.95)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(16px)'
        }}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-semibold text-gray-800">تقدم المستوى</h3>
              <Badge style={{ background: '#00B5A5' }} className="text-white">
                المستوى {profileData.currentLevel}
              </Badge>
            </div>
            <Progress value={progressToNextLevel} className="h-3 mb-2" />
            <p className="text-xs text-gray-600 text-center">
              {100 - (profileData.totalPoints % 100)} نقطة للمستوى التالي
            </p>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="border-0" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(16px)'
          }}>
            <CardContent className="p-3 text-center">
              <Calendar className="h-6 w-6 mx-auto mb-2" style={{ color: '#00B5A5' }} />
              <div className="text-sm font-semibold text-gray-800 mb-1">تاريخ الانضمام</div>
              <div className="text-xs text-gray-600">15 يناير 2024</div>
            </CardContent>
          </Card>

          <Card className="border-0" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(16px)'
          }}>
            <CardContent className="p-3 text-center">
              <BookOpen className="h-6 w-6 mx-auto mb-2" style={{ color: '#E91E63' }} />
              <div className="text-sm font-semibold text-gray-800 mb-1">المادة المفضلة</div>
              <div className="text-xs text-gray-600">{profileData.favoriteSubject}</div>
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <Card className="border-0" style={{
          background: 'rgba(255, 255, 255, 0.95)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(16px)'
        }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Trophy className="h-5 w-5 text-yellow-500" />
              إنجازاتي ({earnedAchievements.length}/{achievements.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-3 rounded-lg text-center transition-all ${
                    achievement.earned 
                      ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 scale-105' 
                      : 'bg-gray-100 opacity-50'
                  }`}
                >
                  <achievement.icon className={`h-6 w-6 mx-auto mb-2 ${
                    achievement.earned ? 'text-yellow-600' : 'text-gray-400'
                  }`} />
                  <div className={`text-xs font-medium mb-1 ${
                    achievement.earned ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {achievement.name}
                  </div>
                  <div className={`text-xs ${
                    achievement.earned ? 'text-gray-700' : 'text-gray-400'
                  }`}>
                    {achievement.description}
                  </div>
                  {achievement.earned && (
                    <div className="mt-2">
                      <Badge className="bg-green-500 text-white text-xs">
                        +{achievement.points} نقطة
                      </Badge>
                    </div>
                  )}
                  {achievement.dateEarned && (
                    <div className="text-xs text-gray-500 mt-1">
                      {new Date(achievement.dateEarned).toLocaleDateString('ar-SA')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Profile Settings */}
        <Card className="border-0" style={{
          background: 'rgba(255, 255, 255, 0.95)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(16px)'
        }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Settings className="h-5 w-5 text-gray-600" />
              إعدادات الملف الشخصي
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start text-right"
                onClick={() => setIsEditing(true)}
              >
                <Edit className="w-4 h-4 ml-2" />
                تعديل المعلومات الشخصية
              </Button>
              
              <Button
                variant="outline"
                className="w-full justify-start text-right"
                disabled
              >
                <Gift className="w-4 h-4 ml-2" />
                اختيار الصورة الشخصية
                <Badge variant="secondary" className="mr-auto text-xs">قريباً</Badge>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}