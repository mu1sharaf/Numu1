import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { 
  Coins, 
  Target, 
  Trophy, 
  Gift, 
  Star,
  PiggyBank,
  Gamepad2,
  Calculator,
  ChevronDown,
  ChevronUp,
  Volume2,
  VolumeX
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import RiyalSymbol from "@/components/RiyalSymbol";
import ChildrenTopBar from "@/components/ChildrenTopBar";


export default function ChildrenMode() {
  const { user } = useAuth();
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState({
    weeklyProgress: false,
    savingsGoals: false,
    achievements: false
  });
  const [isMuted, setIsMuted] = useState(false);



  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Fetch child-safe data
  const { data: childData = {
    balance: 0,
    weeklyAllowance: 0,
    savingsGoals: [],
    achievements: [],
    points: 0,
    streak: 0,
    completedLessons: 0
  } } = useQuery({
    queryKey: ["/api/children/dashboard"],
    enabled: !!user,
  }) as { data: {
    balance: number;
    weeklyAllowance: number;
    savingsGoals: any[];
    achievements: any[];
    points: number;
    streak: number;
    completedLessons: number;
  }};

  const { data: weeklyProgress = {
    spent: 0,
    saved: 0,
    earned: 0,
    allowanceLeft: 0
  } } = useQuery({
    queryKey: ["/api/children/weekly-progress"],
    enabled: !!user,
  }) as { data: {
    spent: number;
    saved: number;
    earned: number;
    allowanceLeft: number;
  }};

  const badges = [
    { name: "محدخر مميز", icon: PiggyBank, color: "bg-blue-500", earned: true },
    { name: "قارئ نشيط", icon: Target, color: "bg-green-500", earned: true },
    { name: "هدف محقق", icon: Target, color: "bg-yellow-500", earned: false },
    { name: "نجمة ذهبية", icon: Star, color: "bg-purple-500", earned: false },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 dark:from-purple-900 dark:via-blue-900 dark:to-indigo-900 transition-all duration-1000 ease-in-out">
      <ChildrenTopBar />
      
      <div className="container mx-auto p-4 space-y-3">
        {/* Welcome Header - مصغر */}
        <Card className="bg-gradient-to-r from-yellow-400 to-orange-500 dark:from-purple-600 dark:to-indigo-700 border-0 text-white transition-all duration-1000 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-2xl">
          <CardContent className="p-3">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg font-bold mb-1">
                  أهلاً {(user as any)?.firstName || "صغيري"}! 👋
                </h1>
                <p className="text-sm opacity-90">
                  محفظتي الذكية للأطفال
                </p>
              </div>
              <div className="text-right">
                <div className="text-base font-bold">{childData.points} نقطة</div>
                <div className="text-xs opacity-90">{childData.streak} يوم متتالي</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Balance Card - مصغر */}
        <Card className="bg-gradient-to-r from-green-400 to-blue-500 dark:from-emerald-600 dark:to-teal-700 border-0 text-white transition-all duration-1000 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-2xl">
          <CardContent className="p-2">
            <div className="text-center">
              <Coins className="h-6 w-6 mx-auto mb-2" />
              <div className="text-lg font-bold mb-1 flex items-center justify-center gap-2">
                {childData.balance.toFixed(2)} <RiyalSymbol size="sm" />
              </div>
              <p className="text-sm opacity-90">رصيدي الحالي</p>
            </div>
          </CardContent>
        </Card>

        {/* Kids Bank Card */}
        <Card className="bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 dark:from-purple-600 dark:via-indigo-600 dark:to-blue-700 border-0 text-white overflow-hidden relative transition-all duration-1000 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-2xl">
          <CardContent className="p-2">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-sm font-medium opacity-90">بطاقة الأطفال</p>
                <p className="text-xs opacity-75">بنك الإنماء</p>
              </div>
              <div className="text-right">
                <div className="w-8 h-6 bg-white/20 rounded flex items-center justify-center">
                  <div className="w-4 h-3 bg-white/40 rounded-sm"></div>
                </div>
              </div>
            </div>
            
            <div className="mb-3">
              <div className="text-lg font-bold tracking-wider">
                •••• •••• •••• 1234
              </div>
            </div>
            
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs opacity-75">اسم الطفل</p>
                <p className="text-sm font-semibold">{(user as any)?.firstName || "طفلي العزيز"}</p>
              </div>
              <div className="text-right">
                <p className="text-xs opacity-75">تاريخ الانتهاء</p>
                <p className="text-sm font-semibold">12/28</p>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-full"></div>
          </CardContent>
        </Card>

        {/* Weekly Progress - قابل للطي */}
        <Card>
          <CardHeader 
            className="pb-2 cursor-pointer"
            onClick={() => toggleSection('weeklyProgress')}
          >
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center gap-2">
                <Gamepad2 className="h-5 w-5 text-purple-500" />
                تقدمي هذا الأسبوع
              </div>
              <div className="flex items-center">
                {expandedSections.weeklyProgress ? 
                  <ChevronUp className="h-4 w-4" /> : 
                  <ChevronDown className="h-4 w-4" />
                }
              </div>
            </CardTitle>
          </CardHeader>
          {expandedSections.weeklyProgress && (
            <CardContent className="space-y-3 pt-0">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-lg font-bold text-red-600">{weeklyProgress.spent}</div>
                  <div className="text-xs">صرفت</div>
                </div>
                <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-lg font-bold text-green-600">{weeklyProgress.saved}</div>
                  <div className="text-xs">وفرت</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>باقي من المصروف الأسبوعي</span>
                  <span className="flex items-center gap-1">{weeklyProgress.allowanceLeft} <RiyalSymbol size="sm" /></span>
                </div>
                <Progress 
                  value={(weeklyProgress.allowanceLeft / childData.weeklyAllowance) * 100} 
                  className="h-2"
                />
              </div>
            </CardContent>
          )}
        </Card>

        {/* Savings Goals - قابل للطي */}
        <Card>
          <CardHeader 
            className="pb-2 cursor-pointer"
            onClick={() => toggleSection('savingsGoals')}
          >
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-500" />
                أهدافي للادخار
              </div>
              <div className="flex items-center">
                {expandedSections.savingsGoals ? 
                  <ChevronUp className="h-4 w-4" /> : 
                  <ChevronDown className="h-4 w-4" />
                }
              </div>
            </CardTitle>
          </CardHeader>
          {expandedSections.savingsGoals && (
            <CardContent className="pt-0">
              <div className="grid gap-3">
                {childData.savingsGoals?.length > 0 ? (
                  childData.savingsGoals.map((goal: any) => (
                    <div 
                      key={goal.id}
                      className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedGoal === goal.id 
                          ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' 
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                      onClick={() => setSelectedGoal(selectedGoal === goal.id ? null : goal.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="text-lg">{goal.icon || "🎁"}</div>
                          <div>
                            <div className="font-bold text-sm">{goal.title}</div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              <span className="flex items-center gap-1">{goal.currentAmount.toFixed(2)} / {goal.targetAmount.toFixed(2)} <RiyalSymbol size="sm" /></span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-purple-600">
                            {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
                          </div>
                        </div>
                      </div>
                      <Progress 
                        value={(goal.currentAmount / goal.targetAmount) * 100} 
                        className="mt-2 h-2"
                      />
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6">
                    <Gift className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p className="text-sm text-gray-500">ابدأ في وضع أهداف للادخار!</p>
                  </div>
                )}
              </div>
            </CardContent>
          )}
        </Card>

        {/* Achievement Badges - قابل للطي */}
        <Card>
          <CardHeader 
            className="pb-2 cursor-pointer"
            onClick={() => toggleSection('achievements')}
          >
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                شاراتي المكتسبة
              </div>
              <div className="flex items-center">
                {expandedSections.achievements ? 
                  <ChevronUp className="h-4 w-4" /> : 
                  <ChevronDown className="h-4 w-4" />
                }
              </div>
            </CardTitle>
          </CardHeader>
          {expandedSections.achievements && (
            <CardContent className="pt-0">
              <div className="grid grid-cols-2 gap-3">
                {badges.map((badge, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg text-center transition-all ${
                      badge.earned 
                        ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30 scale-105' 
                        : 'bg-gray-100 dark:bg-gray-800 opacity-50'
                    }`}
                  >
                    <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${badge.color} ${badge.earned ? '' : 'grayscale'} mb-2`}>
                      <badge.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className={`text-xs font-medium ${badge.earned ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>
                      {badge.name}
                    </div>
                    {badge.earned && (
                      <Badge className="mt-1 bg-green-500 text-white text-xs">
                        مكتسبة!
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          )}
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button 
            size="sm"
            onClick={() => window.location.href = '/children/piggy-bank'}
            className="h-10 bg-gradient-to-r from-purple-500 to-pink-500 dark:from-purple-600 dark:to-pink-600 hover:from-purple-600 hover:to-pink-600 dark:hover:from-purple-700 dark:hover:to-pink-700 text-white font-bold text-sm transition-all duration-300 ease-in-out transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            <PiggyBank className="h-4 w-4 ml-2 transition-transform duration-300 hover:animate-bounce" />
            أضف لحصالتي
          </Button>
          <Button 
            size="sm"
            onClick={() => window.location.href = '/children/calculator'}
            className="h-10 bg-gradient-to-r from-indigo-500 to-blue-500 dark:from-indigo-600 dark:to-blue-600 hover:from-indigo-600 hover:to-blue-600 dark:hover:from-indigo-700 dark:hover:to-blue-700 text-white font-bold text-sm transition-all duration-300 ease-in-out transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            <Calculator className="h-4 w-4 ml-2 transition-transform duration-300 hover:animate-bounce" />
            حاسبة الادخار
          </Button>
        </div>
      </div>


    </div>
  );
}