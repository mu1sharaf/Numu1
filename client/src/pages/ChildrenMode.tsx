import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Layout from "@/components/Layout";
import { useTheme } from "@/components/ThemeProvider";
import { useBalance } from "@/hooks/useBalance";
import { 
  Bell, 
  Moon, 
  Sun, 
  Send, 
  HandCoins, 
  QrCode, 
  Plus,
  Bot,
  Coffee,
  ArrowDown,
  Gamepad2,
  TrendingUp,
  Baby,
  Wallet,
  Target,
  BookOpen,
  Star,
  ArrowUpRight,
  BarChart3,
  PieChart,
  LineChart,
  Award,
  Shield,
  Heart,
  ChevronDown,
  ChevronUp,
  Calculator,
  Users,
  Coins,
  Trophy,
  Gift
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import RiyalSymbol from "@/components/RiyalSymbol";
import alinmaLogo from "@assets/Alinma-Bank-Symbol_1753647507673.png";
import { useLocation } from "wouter";
import CentralChatAssistant from "@/components/CentralChatAssistant";


export default function ChildrenMode() {
  const { theme, toggleTheme } = useTheme();
  const [isEmotionalTipsExpanded, setIsEmotionalTipsExpanded] = useState(false);
  const [isTransactionsExpanded, setIsTransactionsExpanded] = useState(false);
  const [isEducationExpanded, setIsEducationExpanded] = useState(false);
  const [isSavingsExpanded, setIsSavingsExpanded] = useState(false);
  const [, setLocation] = useLocation();
  const { user, balance, isLoading: isBalanceLoading } = useBalance();
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);



  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ["/api/children/dashboard"],
    refetchInterval: 5000,
  });

  const { data: weeklyProgressData } = useQuery({
    queryKey: ["/api/children/weekly-progress"],
    enabled: !!user,
  });

  if (isLoading || isBalanceLoading) {
    return (
      <Layout>
        <div className="p-6 space-y-4">
          <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-3xl animate-pulse" />
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        </div>
      </Layout>
    );
  }

  const childData = dashboardData || {
    balance: 200,
    weeklyAllowance: 50,
    savingsGoals: [],
    achievements: [],
    points: 170,
    streak: 5,
    completedLessons: 0
  };

  const weeklyProgress = weeklyProgressData || {
    spent: 15,
    saved: 25,
    earned: 40,
    allowanceLeft: 35
  };

  const badges = [
    { name: "مدخر مميز", icon: Wallet, color: "bg-blue-500", earned: true },
    { name: "قارئ نشيط", icon: Target, color: "bg-green-500", earned: true },
    { name: "هدف محقق", icon: Target, color: "bg-yellow-500", earned: false },
    { name: "نجمة ذهبية", icon: Star, color: "bg-purple-500", earned: false },
  ];

  return (
    <Layout>
      {/* Header - نفس تصميم البالغين */}
      <header className="gradient-alinma text-white p-6 rounded-b-3xl relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-4 right-4 w-24 h-24 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-8 left-8 w-16 h-16 border border-white/20 rounded-full"></div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="w-12 h-12 bg-white rounded-xl p-1.5 shadow-lg">
                <img 
                  src={alinmaLogo} 
                  alt="بنك الانماء" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm opacity-90">أهلاً وسهلاً،</p>
                <p className="font-bold text-lg">
                  {(user as any)?.firstName || "صغيري العزيز"} 👋
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Button
                variant="ghost"
                size="icon"
                className="w-11 h-11 bg-white/15 backdrop-blur-sm rounded-xl text-white hover:bg-white/25 transition-all duration-200"
              >
                <Bell className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="w-11 h-11 bg-white/15 backdrop-blur-sm rounded-xl text-white hover:bg-white/25 transition-all duration-200"
              >
                {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Balance Display */}
          <div className="grid grid-cols-1 gap-4 mb-4">
            <Card className="bg-white/10 backdrop-blur-sm border-0 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-75 mb-1">رصيد حصالتي</p>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold">{childData.balance.toFixed(2)}</span>
                      <RiyalSymbol size="lg" />
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="w-5 h-5 text-yellow-300" />
                      <span className="text-lg font-bold">{childData.points}</span>
                    </div>
                    <p className="text-xs opacity-75">{childData.streak} يوم متتالي</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="px-6 py-4 space-y-6">
        {/* Quick Actions - نفس تصميم البالغين */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 text-purple-500" />
            الإجراءات السريعة
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <Button
              onClick={() => setLocation('/children/piggy-bank')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-2 hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20"
            >
              <Plus className="w-6 h-6 text-purple-600" />
              <span className="text-sm">شحن</span>
            </Button>
            <Button
              onClick={() => setLocation('/children/goals')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-2 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            >
              <Send className="w-6 h-6 text-blue-600" />
              <span className="text-sm">تحويل</span>
            </Button>
            <Button
              onClick={() => setLocation('/children/calculator')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-2 hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20"
            >
              <Calculator className="w-6 h-6 text-green-600" />
              <span className="text-sm">حاسبة الادخار</span>
            </Button>
          </div>
        </Card>

        {/* Progress This Week */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            تقدمي هذا الأسبوع
            <Badge className="ml-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              +{weeklyProgress.earned} نقطة
            </Badge>
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
              <div className="text-2xl font-bold text-red-600 mb-1">{weeklyProgress.spent}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">صرفت</div>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <div className="text-2xl font-bold text-green-600 mb-1">{weeklyProgress.saved}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">وفرت</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-2">
              <span>باقي من المصروف الأسبوعي</span>
              <span className="flex items-center gap-1">{weeklyProgress.allowanceLeft} <RiyalSymbol size="sm" /></span>
            </div>
            <Progress 
              value={(weeklyProgress.allowanceLeft / childData.weeklyAllowance) * 100} 
              className="h-3"
            />
          </div>
        </Card>

        {/* Savings Goals */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-500" />
            أهدافي للادخار
          </h3>
          <div className="space-y-4">
            {childData.savingsGoals?.length > 0 ? (
              childData.savingsGoals.map((goal: any) => (
                <div 
                  key={goal.id}
                  className="p-4 rounded-xl border-2 border-gray-200 hover:border-blue-300 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{goal.icon || "🎁"}</div>
                      <div>
                        <div className="font-bold">{goal.title}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                          {goal.currentAmount.toFixed(2)} / {goal.targetAmount.toFixed(2)} <RiyalSymbol size="sm" />
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-blue-600">
                        {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
                      </div>
                    </div>
                  </div>
                  <Progress 
                    value={(goal.currentAmount / goal.targetAmount) * 100} 
                    className="h-3"
                  />
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Gift className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <p className="text-lg text-gray-500">ابدأ في وضع أهداف للادخار!</p>
                <Button 
                  onClick={() => setLocation('/children/goals')}
                  className="mt-4 bg-blue-500 hover:bg-blue-600"
                >
                  إضافة هدف جديد
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Achievement Badges */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            شاراتي المكتسبة
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {badges.map((badge, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl text-center transition-all ${
                  badge.earned 
                    ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30' 
                    : 'bg-gray-100 dark:bg-gray-800 opacity-50'
                }`}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${badge.color} ${badge.earned ? '' : 'grayscale'} mb-3`}>
                  <badge.icon className="h-6 w-6 text-white" />
                </div>
                <div className={`text-sm font-medium ${badge.earned ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>
                  {badge.name}
                </div>
                {badge.earned && (
                  <Badge className="mt-2 bg-green-500 text-white text-xs">
                    مكتسبة!
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Chat Assistant - نفس تصميم البالغين */}
      <CentralChatAssistant />
    </Layout>
  );
}

