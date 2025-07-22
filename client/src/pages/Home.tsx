import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Layout from "@/components/Layout";
import { useTheme } from "@/components/ThemeProvider";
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
  Baby
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ["/api/dashboard"],
  });

  const { data: insights } = useQuery({
    queryKey: ["/api/insights"],
  });

  if (isLoading) {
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

  const user = dashboardData?.user;
  const recentTransactions = dashboardData?.recentTransactions || [];
  const savingsGoals = dashboardData?.savingsGoals || [];
  const categorySpending = dashboardData?.categorySpending || [];
  const userAchievements = dashboardData?.userAchievements || [];
  const aiInsights = insights || [];

  return (
    <Layout>
      {/* Header */}
      <header className="bg-gradient-to-br from-primary to-purple-600 dark:from-primary-700 dark:to-purple-800 text-white p-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-lg">👤</span>
            </div>
            <div>
              <p className="text-sm opacity-90">مرحباً،</p>
              <p className="font-semibold">
                {user?.firstName && user?.lastName 
                  ? `${user.firstName} ${user.lastName}` 
                  : "المستخدم"
                }
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse">
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 bg-white/20 rounded-full text-white hover:bg-white/30"
            >
              <Bell className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="w-10 h-10 bg-white/20 rounded-full text-white hover:bg-white/30"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </Button>
          </div>
        </div>
        
        {/* Balance Card */}
        <Card className="bg-white/10 backdrop-blur-sm border-0 mb-4">
          <CardContent className="p-4">
            <p className="text-sm opacity-90 mb-1">رصيدك الحالي</p>
            <p className="text-3xl font-bold">
              {formatCurrency(parseFloat(user?.balance || "0"))}
            </p>
            <div className="flex items-center mt-2">
              <TrendingUp className="w-4 h-4 text-emerald-400 ml-1" />
              <span className="text-sm opacity-90">نمو هذا الشهر</span>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-3">
          <Button
            variant="ghost"
            className="bg-white/20 backdrop-blur-sm rounded-xl p-3 h-auto flex-col text-white hover:bg-white/30"
          >
            <Send className="w-6 h-6 mb-2" />
            <span className="text-xs">تحويل</span>
          </Button>
          <Button
            variant="ghost"
            className="bg-white/20 backdrop-blur-sm rounded-xl p-3 h-auto flex-col text-white hover:bg-white/30"
          >
            <HandCoins className="w-6 h-6 mb-2" />
            <span className="text-xs">طلب</span>
          </Button>
          <Button
            variant="ghost"
            className="bg-white/20 backdrop-blur-sm rounded-xl p-3 h-auto flex-col text-white hover:bg-white/30"
          >
            <QrCode className="w-6 h-6 mb-2" />
            <span className="text-xs">دفع</span>
          </Button>
          <Button
            variant="ghost"
            className="bg-white/20 backdrop-blur-sm rounded-xl p-3 h-auto flex-col text-white hover:bg-white/30"
          >
            <Plus className="w-6 h-6 mb-2" />
            <span className="text-xs">شحن</span>
          </Button>
        </div>
        
        {/* Children's Mode Button */}
        <div className="mt-4">
          <Button
            variant="ghost"
            onClick={() => window.location.href = "/children"}
            className="w-full bg-gradient-to-r from-pink-400 to-purple-500 backdrop-blur-sm rounded-xl p-4 h-auto text-white hover:from-pink-500 hover:to-purple-600"
          >
            <Baby className="w-8 h-8 mb-2" />
            <div className="text-center">
              <div className="font-semibold">وضع الأطفال</div>
              <div className="text-xs opacity-90">واجهة آمنة ومصممة للصغار</div>
            </div>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* AI Insights */}
        {aiInsights.length > 0 && (
          <Card className="bg-gradient-to-r from-purple-500 to-primary text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">💡 نصائح ذكية</h3>
                <Bot className="w-6 h-6" />
              </div>
              <p className="text-sm opacity-90 mb-3">
                {aiInsights[0]?.messageAr || aiInsights[0]?.message}
              </p>
              <Button
                variant="ghost"
                className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-sm font-medium text-white hover:bg-white/30"
              >
                عرض المزيد
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Savings Goals */}
        {savingsGoals.length > 0 && (
          <Card className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">🎯 أهداف الادخار</h3>
                <Button variant="ghost" size="sm" className="text-primary">
                  + إضافة هدف
                </Button>
              </div>
              
              <div className="space-y-4">
                {savingsGoals.slice(0, 2).map((goal) => {
                  const progress = (parseFloat(goal.currentAmount) / parseFloat(goal.targetAmount)) * 100;
                  const remaining = parseFloat(goal.targetAmount) - parseFloat(goal.currentAmount);
                  
                  return (
                    <div key={goal.id} className="border border-gray-100 dark:border-gray-700 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <span className="text-2xl">{goal.emoji}</span>
                          <p className="font-medium text-gray-800 dark:text-gray-200">
                            {goal.titleAr || goal.title}
                          </p>
                        </div>
                        <p className="text-sm text-gray-500">{Math.round(progress)}٪</p>
                      </div>
                      <Progress value={progress} className="mb-2" />
                      <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                        <span>
                          {formatCurrency(parseFloat(goal.currentAmount))} من {formatCurrency(parseFloat(goal.targetAmount))}
                        </span>
                        <span>متبقي {formatCurrency(remaining)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Achievements */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200">🏆 الإنجازات</h3>
              <div className="flex items-center space-x-1 space-x-reverse">
                <span className="text-amber-500 text-lg">⭐</span>
                <span className="font-bold text-gray-800 dark:text-gray-200">
                  {user?.points || 0}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {[
                { emoji: "🎯", title: "موفر ماهر", unlocked: true },
                { emoji: "📊", title: "محلل مالي", unlocked: true },
                { emoji: "🎓", title: "طالب نشط", unlocked: true },
                { emoji: "💪", title: "التحدي اليومي", unlocked: false },
                { emoji: "🔒", title: "حارس الأمان", unlocked: false },
                { emoji: "❓", title: "قريباً", unlocked: false },
              ].map((achievement, index) => (
                <div
                  key={index}
                  className={`text-center p-3 rounded-xl ${
                    achievement.unlocked
                      ? "bg-amber-50 dark:bg-amber-900/20"
                      : "bg-gray-100 dark:bg-gray-800 opacity-50"
                  }`}
                >
                  <div className="text-2xl mb-1">{achievement.emoji}</div>
                  <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    {achievement.title}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200">💳 المعاملات الأخيرة</h3>
              <Button variant="ghost" size="sm" className="text-primary">
                عرض الكل
              </Button>
            </div>
            
            <div className="space-y-3">
              {recentTransactions.length > 0 ? (
                recentTransactions.slice(0, 5).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'expense' 
                          ? 'bg-red-100 dark:bg-red-900/20' 
                          : 'bg-emerald-100 dark:bg-emerald-900/20'
                      }`}>
                        {transaction.type === 'expense' ? (
                          <Coffee className="w-5 h-5 text-red-600 dark:text-red-400" />
                        ) : (
                          <ArrowDown className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800 dark:text-gray-200">
                          {transaction.merchantAr || transaction.merchant || transaction.descriptionAr || transaction.description}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(transaction.createdAt).toLocaleDateString('ar-SA')}
                        </p>
                      </div>
                    </div>
                    <p className={`font-semibold ${
                      transaction.type === 'expense' 
                        ? 'text-red-600 dark:text-red-400' 
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}>
                      {transaction.type === 'expense' ? '-' : '+'}
                      {formatCurrency(parseFloat(transaction.amount))}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <p>لا توجد معاملات حديثة</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
