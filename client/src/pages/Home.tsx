import { useState } from "react";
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
  Users
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import alinmaLogo from "@assets/Alinma-Bank-Symbol_1753647507673.png";
import { useLocation } from "wouter";
import CentralChatAssistant from "@/components/CentralChatAssistant";
import { formatCurrencyWithSymbol } from "@/lib/formatCurrencyWithSymbol";
import RiyalSymbol from "@/components/RiyalSymbol";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [isEmotionalTipsExpanded, setIsEmotionalTipsExpanded] = useState(false);
  const [isTransactionsExpanded, setIsTransactionsExpanded] = useState(false);
  const [isEducationExpanded, setIsEducationExpanded] = useState(false);
  const [isSavingsExpanded, setIsSavingsExpanded] = useState(false);
  const [, setLocation] = useLocation();
  
  const { data: dashboardData, isLoading, refetch: refetchDashboard } = useQuery({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000, // Refetch every 5 seconds to keep balance updated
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

  const user = (dashboardData as any)?.user;
  const recentTransactions = (dashboardData as any)?.recentTransactions || [];
  const savingsGoals = (dashboardData as any)?.savingsGoals || [];
  const categorySpending = (dashboardData as any)?.categorySpending || [];
  const userAchievements = (dashboardData as any)?.userAchievements || [];
  const aiInsights = (insights as any[]) || [];

  return (
    <Layout>
      {/* Header */}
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
                <p className="text-sm opacity-90">مرحباً في نمو،</p>
                <p className="font-bold text-lg">
                  {user?.firstName && user?.lastName 
                    ? `${user.firstName} ${user.lastName}` 
                    : "العضو المميز"
                  }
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
          
          {/* Enhanced Balance Card with Modern Design */}
          <Card className="bg-gradient-to-br from-emerald-400/20 via-blue-500/20 to-purple-600/20 backdrop-blur-lg border-0 mb-6 shadow-2xl rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <CardContent className="p-8 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-2xl">💰</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">رصيد نمو</h3>
                    <p className="text-sm text-white/80">محفظة البالغين</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-emerald-500/30 px-3 py-1.5 rounded-2xl backdrop-blur-sm">
                  <TrendingUp className="w-4 h-4 text-emerald-300" />
                  <span className="text-sm font-medium text-emerald-100">+٢٥٪</span>
                </div>
              </div>
              
              <div className="text-center py-4">
                <div className="text-5xl font-bold text-white mb-2 flex items-center justify-center gap-3">
                  <span>💸</span>
                  {formatCurrencyWithSymbol(parseFloat(user?.balance || "1500"), "xl")}
                </div>
                <p className="text-white/80 text-lg">الرصيد الحالي متاح للاستخدام</p>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                  <div className="text-2xl font-bold text-yellow-300">⭐ {user?.points || 150}</div>
                  <div className="text-sm text-white/80">نقاط الإنجاز</div>
                </div>
                <div className="text-center p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                  <div className="text-2xl font-bold text-blue-300">🎯 {savingsGoals?.filter((g: any) => !g.isCompleted).length || 2}</div>
                  <div className="text-sm text-white/80">أهداف نشطة</div>
                </div>
                <div className="text-center p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                  <div className="text-2xl font-bold text-green-300">📊 {recentTransactions?.length || 0}</div>
                  <div className="text-sm text-white/80">معاملات</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-3 gap-3">
            <Button
              variant="ghost"
              onClick={() => setLocation('/wallet')}
              className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 h-auto flex-col text-white hover:bg-white/25 transition-all duration-200 shadow-lg"
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                <Plus className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">شحن</span>
            </Button>
            <Button
              variant="ghost"
              onClick={() => setLocation('/transfer')}
              className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 h-auto flex-col text-white hover:bg-white/25 transition-all duration-200 shadow-lg"
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                <Send className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">تحويل</span>
            </Button>
            <Button
              variant="ghost"
              onClick={() => setLocation('/calculator')}
              className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 h-auto flex-col text-white hover:bg-white/25 transition-all duration-200 shadow-lg"
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                <Calculator className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">حاسبة الادخار</span>
            </Button>
          </div>
          
          {/* Children's Wallets Section */}
          <div className="mt-6">
            <div className="text-center mb-4">
              <h3 className="text-white text-lg font-semibold mb-2">محافظ الأطفال</h3>
              <p className="text-white/80 text-sm">إدارة محافظ أطفالك بسهولة</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {/* Child Wallet 1 */}
              <Button
                variant="ghost"
                onClick={() => setLocation('/children')}
                className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl p-4 h-auto text-white hover:from-blue-500/30 hover:to-purple-500/30 shadow-lg transition-all duration-200 border border-white/10"
              >
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Baby className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-sm">محفظة سارة</div>
                    <div className="text-xs opacity-80 flex items-center justify-center gap-1">
                      150 <RiyalSymbol size="sm" />
                    </div>
                  </div>
                </div>
              </Button>

              {/* Add New Child Wallet */}
              <Button
                variant="ghost"
                onClick={() => setLocation('/child-linking')}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 h-auto text-white hover:bg-white/20 shadow-lg transition-all duration-200 border-2 border-dashed border-white/30"
              >
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Plus className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-sm">إضافة طفل</div>
                    <div className="text-xs opacity-80">محفظة جديدة</div>
                  </div>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* AI Insights */}
        {aiInsights.length > 0 && (
          <Card className="gradient-growth text-white border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-black/30 rounded-xl flex items-center justify-center ml-3">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">مساعد نمو الذكي</h3>
                    <p className="text-sm opacity-90">نصائح شخصية لك</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white/80 hover:text-white hover:bg-white/20 rounded-xl"
                >
                  عرض الكل
                </Button>
              </div>
              <p className="text-base leading-relaxed">
                {(aiInsights[0] as any)?.messageAr || (aiInsights[0] as any)?.message}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Emotional Control Tips */}
        <Card className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border border-orange-200 dark:border-orange-800 shadow-lg">
          <CardContent className="p-6">
            <Button
              variant="ghost"
              onClick={() => setIsEmotionalTipsExpanded(!isEmotionalTipsExpanded)}
              className="w-full p-0 h-auto hover:bg-transparent"
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-orange-100 dark:bg-orange-800 rounded-xl flex items-center justify-center ml-3">
                    <Heart className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="text-right">
                    <h3 className="font-bold text-lg text-orange-900 dark:text-orange-100">تحكم في مشاعرك المالية</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">نصائح للتحكم في العواطف والتسرع</p>
                  </div>
                </div>
                <div className="text-orange-600 dark:text-orange-400">
                  {isEmotionalTipsExpanded ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </div>
            </Button>
            
            {isEmotionalTipsExpanded && (
              <div className="space-y-4 mt-4 pt-4 border-t border-orange-200 dark:border-orange-700">
                <div className="flex items-start space-x-3 space-x-reverse">
                  <div className="w-6 h-6 bg-orange-200 dark:bg-orange-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-orange-800 dark:text-orange-200">1</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-orange-900 dark:text-orange-100 mb-1">قاعدة الـ 24 ساعة</p>
                    <p className="text-xs text-orange-700 dark:text-orange-300">قبل أي شراء غير ضروري، انتظر يوماً كاملاً للتفكير</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 space-x-reverse">
                  <div className="w-6 h-6 bg-orange-200 dark:bg-orange-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-orange-800 dark:text-orange-200">2</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-orange-900 dark:text-orange-100 mb-1">توقف واسأل نفسك</p>
                    <p className="text-xs text-orange-700 dark:text-orange-300">هل أحتاج هذا حقاً؟ أم أنني أشتري بسبب المشاعر؟</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 space-x-reverse">
                  <div className="w-6 h-6 bg-orange-200 dark:bg-orange-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-orange-800 dark:text-orange-200">3</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-orange-900 dark:text-orange-100 mb-1">تنفس بعمق</p>
                    <p className="text-xs text-orange-700 dark:text-orange-300">عند الرغبة في الشراء، خذ 3 أنفاس عميقة وعد إلى 10</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                onClick={() => setIsTransactionsExpanded(!isTransactionsExpanded)}
                className="flex items-center p-0 h-auto hover:bg-transparent"
              >
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 flex items-center">
                  <Wallet className="w-5 h-5 ml-2 text-black dark:text-white" />
                  المعاملات الأخيرة
                </h3>
                <div className="text-gray-600 dark:text-gray-400 mr-2">
                  {isTransactionsExpanded ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setLocation('/wallet')}
                className="text-primary"
              >
                عرض الكل
              </Button>
            </div>
            
            {isTransactionsExpanded && (
              <div className="space-y-3">
                {recentTransactions.length > 0 ? (
                  recentTransactions.slice(0, 5).map((transaction: any) => (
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
            )}
          </CardContent>
        </Card>

        {/* Educational Progress */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                onClick={() => setIsEducationExpanded(!isEducationExpanded)}
                className="flex items-center p-0 h-auto hover:bg-transparent"
              >
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 flex items-center">
                  <BookOpen className="w-5 h-5 ml-2 text-black dark:text-white" />
                  التقدم التعليمي
                </h3>
                <div className="text-gray-600 dark:text-gray-400 mr-2">
                  {isEducationExpanded ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setLocation('/education')}
                className="text-primary"
              >
                عرض المزيد
              </Button>
            </div>
            
            {isEducationExpanded && (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-medium text-emerald-900 dark:text-emerald-100">أساسيات الادخار</p>
                      <p className="text-sm text-emerald-700 dark:text-emerald-300">مكتمل</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-blue-900 dark:text-blue-100">إدارة الميزانية</p>
                      <p className="text-sm text-blue-700 dark:text-blue-300">75% مكتمل</p>
                    </div>
                  </div>
                  <div className="w-12 h-2 bg-blue-200 dark:bg-blue-800 rounded-full">
                    <div className="w-9 h-2 bg-blue-500 rounded-full"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 dark:text-gray-300">الاستثمار الأساسي</p>
                      <p className="text-sm text-gray-500">غير مبدوء</p>
                    </div>
                  </div>
                  <div className="w-6 h-6 border-2 border-gray-300 dark:border-gray-600 rounded-full"></div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Savings Goals */}
        {savingsGoals.length > 0 && (
          <Card className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  onClick={() => setIsSavingsExpanded(!isSavingsExpanded)}
                  className="flex items-center p-0 h-auto hover:bg-transparent"
                >
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 flex items-center">
                    <TrendingUp className="w-5 h-5 ml-2 text-black dark:text-white" />
                    أهداف الادخار
                  </h3>
                  <div className="text-gray-600 dark:text-gray-400 mr-2">
                    {isSavingsExpanded ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setLocation('/goals')}
                  className="text-primary"
                >
                  + إضافة هدف
                </Button>
              </div>
              
              {isSavingsExpanded && (
                <div className="space-y-4">
                  {savingsGoals.slice(0, 2).map((goal: any) => {
                    const progress = (parseFloat(goal.currentAmount) / parseFloat(goal.targetAmount)) * 100;
                    const remaining = parseFloat(goal.targetAmount) - parseFloat(goal.currentAmount);
                    
                    return (
                      <div key={goal.id} className="border border-gray-100 dark:border-gray-700 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <ArrowUpRight className="w-6 h-6 text-black dark:text-white" />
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
              )}
            </CardContent>
          </Card>
        )}
      </div>


    </Layout>
  );
}
