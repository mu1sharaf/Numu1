import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Coins, 
  Target, 
  Trophy, 
  BookOpen, 
  Gift, 
  Star,
  PiggyBank,
  Gamepad2,
  Heart,
  Calculator
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function ChildrenMode() {
  const { user } = useAuth();
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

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
    { name: "قارئ نشيط", icon: BookOpen, color: "bg-green-500", earned: true },
    { name: "هدف محقق", icon: Target, color: "bg-yellow-500", earned: false },
    { name: "نجمة ذهبية", icon: Star, color: "bg-purple-500", earned: false },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 dark:from-purple-900 dark:via-blue-900 dark:to-indigo-900">
      <div className="container mx-auto p-4 space-y-6">
        {/* Welcome Header */}
        <Card className="bg-gradient-to-r from-yellow-400 to-orange-500 border-0 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">
                  أهلاً {user?.firstName || "صغيري"}! 👋
                </h1>
                <p className="text-lg opacity-90">
                  محفظتي الذكية للأطفال
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">{childData.points} نقطة</div>
                <div className="text-sm opacity-90">{childData.streak} يوم متتالي</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Balance Card - Child Friendly */}
        <Card className="bg-gradient-to-r from-green-400 to-blue-500 border-0 text-white">
          <CardContent className="p-6">
            <div className="text-center">
              <Coins className="h-16 w-16 mx-auto mb-4" />
              <div className="text-4xl font-bold mb-2">
                {childData.balance.toFixed(2)} ريال
              </div>
              <p className="text-lg opacity-90">رصيدي الحالي</p>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Gamepad2 className="h-6 w-6 text-purple-500" />
              تقدمي هذا الأسبوع
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{weeklyProgress.spent}</div>
                <div className="text-sm">صرفت</div>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{weeklyProgress.saved}</div>
                <div className="text-sm">وفرت</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>باقي من المصروف الأسبوعي</span>
                <span>{weeklyProgress.allowanceLeft} ريال</span>
              </div>
              <Progress 
                value={(weeklyProgress.allowanceLeft / childData.weeklyAllowance) * 100} 
                className="h-3"
              />
            </div>
          </CardContent>
        </Card>

        {/* Savings Goals - Child Friendly */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Target className="h-6 w-6 text-blue-500" />
              أهدافي للادخار
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {childData.savingsGoals?.length > 0 ? (
                childData.savingsGoals.map((goal: any) => (
                  <div 
                    key={goal.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedGoal === goal.id 
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' 
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                    onClick={() => setSelectedGoal(selectedGoal === goal.id ? null : goal.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{goal.icon || "🎁"}</div>
                        <div>
                          <h3 className="font-semibold text-lg">{goal.title}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {goal.currentAmount} / {goal.targetAmount} ريال
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-purple-600 font-semibold">
                          {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
                        </div>
                      </div>
                    </div>
                    <Progress 
                      value={(goal.currentAmount / goal.targetAmount) * 100} 
                      className="mt-3 h-3"
                    />
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Gift className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-500">ابدأ في وضع أهداف للادخار!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Achievement Badges */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Trophy className="h-6 w-6 text-yellow-500" />
              شاراتي المكتسبة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {badges.map((badge, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg text-center transition-all ${
                    badge.earned 
                      ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30 scale-105' 
                      : 'bg-gray-100 dark:bg-gray-800 opacity-50'
                  }`}
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${badge.color} ${badge.earned ? '' : 'grayscale'} mb-2`}>
                    <badge.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className={`text-sm font-medium ${badge.earned ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>
                    {badge.name}
                  </div>
                  {badge.earned && (
                    <Badge className="mt-1 bg-green-500 text-white">
                      مكتسبة!
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Learning Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <BookOpen className="h-6 w-6 text-green-500" />
              تعلمي المالي
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>الدروس المكتملة</span>
                <Badge className="bg-green-500 text-white">
                  {childData.completedLessons} دروس
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6].map((lesson) => (
                  <div
                    key={lesson}
                    className={`p-3 rounded-lg text-center text-sm font-medium ${
                      lesson <= childData.completedLessons
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
                    }`}
                  >
                    درس {lesson}
                    {lesson <= childData.completedLessons && (
                      <Star className="h-3 w-3 mx-auto mt-1 text-yellow-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <Button 
            size="lg"
            onClick={() => window.location.href = '/children/piggy-bank'}
            className="h-16 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-lg"
          >
            <PiggyBank className="h-6 w-6 ml-2" />
            أضف لحصالتي
          </Button>
          <Button 
            size="lg"
            onClick={() => window.location.href = '/children/calculator'}
            className="h-16 bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white font-bold text-lg"
          >
            <Calculator className="h-6 w-6 ml-2" />
            🧮 الحاسبة السحرية
          </Button>
        </div>
        
        {/* Second row of action buttons */}
        <div className="grid grid-cols-2 gap-4">
          <Button 
            size="lg"
            onClick={() => window.location.href = '/children/learn'}
            variant="outline"
            className="h-16 border-2 border-green-300 text-green-700 hover:bg-green-50 font-bold text-lg"
          >
            <BookOpen className="h-6 w-6 ml-2" />
            📚 تعلم معي
          </Button>
          <Button 
            size="lg"
            onClick={() => window.location.href = '/children/games'}
            variant="outline"
            className="h-16 border-2 border-yellow-300 text-yellow-700 hover:bg-yellow-50 font-bold text-lg"
          >
            <Gamepad2 className="h-6 w-6 ml-2" />
            🎮 ألعاب مرحة
          </Button>
        </div>

        {/* Fun Footer */}
        <div className="text-center py-8">
          <div className="flex items-center justify-center gap-2 text-2xl mb-2">
            <Heart className="h-6 w-6 text-red-500" />
            <span className="text-purple-600 font-bold">استمر في التوفير!</span>
            <Heart className="h-6 w-6 text-red-500" />
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            كل ريال تدخره يقربك من تحقيق أحلامك
          </p>
        </div>
      </div>
    </div>
  );
}