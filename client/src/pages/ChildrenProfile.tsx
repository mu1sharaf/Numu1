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
        {/* Digital Wallet Card */}
        <div className="relative mx-auto" style={{
          width: '320px', // 3.37 inch converted to pixels (approx. 320px)
          height: '200px', // 2.125 inch converted to pixels (approx. 200px)
          perspective: '1000px'
        }}>
          <div className="relative w-full h-full transition-transform duration-700 cursor-pointer group" style={{ transformStyle: 'preserve-3d' }}>
            {/* Front of Card */}
            <div className="absolute inset-0 w-full h-full" style={{
              backfaceVisibility: 'hidden',
              background: 'linear-gradient(135deg, #00B5A5 0%, #2DD4BF 50%, #14B8A6 100%)',
              borderRadius: '8px', // 0.125 inch corner radius
              boxShadow: '0 8px 25px rgba(0, 181, 165, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)',
              border: '2px solid rgba(255, 255, 255, 0.15)'
            }}>
              <div className="absolute inset-0 p-5 text-white flex flex-col justify-between">
                {/* Top Row - Bank Name and Logo */}
                <div className="flex justify-between items-start">
                  <div className="text-right">
                    <div className="text-lg font-bold mb-1">بنك نمو</div>
                    <div className="text-xs opacity-80">NUMU BANK</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-2 backdrop-blur-sm">
                    <div className="w-8 h-6 bg-white rounded-sm flex items-center justify-center">
                      <span className="text-teal-600 text-xs font-bold">مدى</span>
                    </div>
                  </div>
                </div>

                {/* Middle - Chip and Card Number */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-9 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-md flex items-center justify-center">
                      <div className="w-8 h-6 bg-black/20 rounded-sm grid grid-cols-2 gap-px p-1">
                        <div className="bg-yellow-300 rounded-sm"></div>
                        <div className="bg-yellow-300 rounded-sm"></div>
                        <div className="bg-yellow-300 rounded-sm"></div>
                        <div className="bg-yellow-300 rounded-sm"></div>
                      </div>
                    </div>
                    <div className="text-xs opacity-70">تجريبي</div>
                  </div>
                  
                  <div className="font-mono text-lg tracking-widest">
                    5234 **** **** 8791
                  </div>
                </div>

                {/* Bottom Row - Name and Expiry */}
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-xs opacity-70 mb-1">اسم حامل البطاقة</div>
                    <div className="text-sm font-semibold">{CHILD_NAME}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs opacity-70 mb-1">تاريخ الانتهاء</div>
                    <div className="text-sm font-mono">12/29</div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-8 translate-x-8"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-4 -translate-x-4"></div>
            </div>

            {/* Back of Card */}
            <div className="absolute inset-0 w-full h-full" style={{
              backfaceVisibility: 'hidden',
              background: 'linear-gradient(135deg, #14B8A6 0%, #0F766E 50%, #134E4A 100%)',
              borderRadius: '8px',
              boxShadow: '0 8px 25px rgba(0, 181, 165, 0.4)',
              transform: 'rotateY(180deg)'
            }}>
              <div className="absolute inset-0 p-5 text-white flex flex-col justify-between">
                {/* Magnetic Strip */}
                <div className="bg-black h-10 w-full rounded-md mt-4"></div>

                {/* Card Info */}
                <div className="space-y-4">
                  <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                    <div className="text-xs opacity-80 mb-2">رصيد البطاقة</div>
                    <div className="text-2xl font-bold">{profileData.totalSavings} ر.س</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-white/10 p-2 rounded text-center">
                      <div className="opacity-80">النقاط</div>
                      <div className="font-bold text-sm">{profileData.totalPoints}</div>
                    </div>
                    <div className="bg-white/10 p-2 rounded text-center">
                      <div className="opacity-80">المستوى</div>
                      <div className="font-bold text-sm">{profileData.currentLevel}</div>
                    </div>
                  </div>
                </div>

                {/* Support Info */}
                <div className="text-xs text-center opacity-70">
                  <div>للدعم الفني: 8001234567</div>
                  <div className="mt-1">العضوية رقم: 12345</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Button */}
        <div className="text-center mt-4">
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-600 hover:bg-gray-100"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? <X className="w-4 h-4 ml-2" /> : <Edit className="w-4 h-4 ml-2" />}
            {isEditing ? 'إلغاء التعديل' : 'تعديل البروفايل'}
          </Button>
        </div>

        {/* Editing Form */}
        {isEditing && (
          <Card className="p-4 border border-gray-200 rounded-xl">
            <div className="space-y-3">
              <div>
                <Label className="text-gray-700 text-sm">العمر</Label>
                <Input 
                  type="number" 
                  value={editedAge}
                  onChange={(e) => setEditedAge(parseInt(e.target.value))}
                  className="mt-1"
                  min="5"
                  max="18"
                />
              </div>
              <Button
                onClick={handleSaveProfile}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white"
              >
                <Save className="w-4 h-4 ml-2" />
                حفظ التغييرات
              </Button>
            </div>
          </Card>
        )}

        {/* Profile Stats */}
        <Card className="p-4 border border-gray-200 rounded-xl">
          <div className="text-center mb-4">
            <div className="w-16 h-16 rounded-full mx-auto bg-teal-100 flex items-center justify-center text-2xl mb-2">
              👦
            </div>
            <h2 className="text-xl font-bold text-gray-800">{CHILD_NAME}</h2>
            <p className="text-sm text-gray-600">{profileData.age} سنة • المستوى {profileData.currentLevel}</p>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-teal-600">{profileData.totalPoints}</div>
              <div className="text-xs text-gray-600">نقطة</div>
            </div>
            <div>
              <div className="text-lg font-bold text-teal-600">{profileData.completedLessons}</div>
              <div className="text-xs text-gray-600">درس مكتمل</div>
            </div>
            <div>
              <div className="text-lg font-bold text-teal-600">{profileData.totalSavings}</div>
              <div className="text-xs text-gray-600">ريال مدخر</div>
            </div>
          </div>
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