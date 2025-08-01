import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Layout from "@/components/Layout";
import { formatCurrencyWithSymbol } from "@/lib/utils";
import { 
  Eye, 
  Target, 
  TrendingUp, 
  Calendar, 
  CheckCircle, 
  AlertCircle,
  Users,
  PieChart,
  BarChart3,
  Activity,
  Shield,
  Wallet
} from "lucide-react";
import RiyalSymbol from "@/components/RiyalSymbol";
import ChildInvestmentOversight from "@/components/ChildInvestmentOversight";
import BackButton from "@/components/BackButton";

export default function ParentalOversight() {
  const [selectedChild, setSelectedChild] = useState<string>("demo-child");

  // Fetch comprehensive child data for parental oversight
  const { data: childProfile } = useQuery({
    queryKey: ["/api/parental/child-profile", selectedChild],
    queryFn: () => fetch(`/api/parental/child-profile/${selectedChild}`).then(res => res.json()),
  });

  // Fetch children's goals for oversight
  const { data: childrenGoals = [] } = useQuery({
    queryKey: ["/api/savings-goals", "child"],
    queryFn: () => fetch("/api/savings-goals?walletType=child").then(res => res.json()),
  });

  // Fetch children's transactions for oversight
  const { data: childrenTransactions = [] } = useQuery({
    queryKey: ["/api/transactions", "child"],
    queryFn: () => fetch("/api/transactions?walletType=child&limit=20").then(res => res.json()),
  });

  // Fetch children's learning progress
  const { data: learningProgress } = useQuery({
    queryKey: ["/api/parental/learning-progress", selectedChild],
    queryFn: () => fetch(`/api/parental/learning-progress/${selectedChild}`).then(res => res.json()),
  });

  // Fetch children's achievements
  const { data: childAchievements = [] } = useQuery({
    queryKey: ["/api/parental/achievements", selectedChild],
    queryFn: () => fetch(`/api/parental/achievements/${selectedChild}`).then(res => res.json()),
  });

  // Child data from profile or fallback
  const totalChildBalance = childProfile?.balance || 200;
  const weeklyAllowance = childProfile?.weeklyAllowance || 50;
  const childName = childProfile?.name || "أحمد";
  const totalSavings = childProfile?.totalSavings || 0;
  const completedLessons = learningProgress?.completedLessons || 8;
  const totalLessons = learningProgress?.totalLessons || 36;

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Back Button */}
        <div className="flex justify-start">
          <BackButton to="/parental" />
        </div>
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center gap-2">
            <Shield className="w-6 h-6 text-[hsl(30,20%,25%)]" />
            الرقابة الأبوية
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            مراقبة أهداف ونشاطات الأطفال المالية دون تدخل مباشر
          </p>
        </div>

        {/* Child Profile Card */}
        <Card className="bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-purple-900/20 dark:to-indigo-800/20 border-0 mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-2xl">
                  👦
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">{childName}</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">محفظة مستقلة • 10 سنوات</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">آخر نشاط</p>
                <p className="text-xs text-gray-500">منذ ساعتين</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-lg font-bold text-purple-700 dark:text-purple-300">{formatCurrencyWithSymbol(totalChildBalance)}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">الرصيد الحالي</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-green-700 dark:text-green-300">{formatCurrencyWithSymbol(totalSavings)}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">إجمالي المدخرات</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-blue-700 dark:text-blue-300">{completedLessons}/{totalLessons}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">الدروس المكتملة</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-orange-700 dark:text-orange-300">{childAchievements.filter((a: any) => a.earned).length}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">الإنجازات</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">رصيد المحفظة</p>
                  <p className="text-2xl font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1">
                    {formatCurrencyWithSymbol(totalChildBalance)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">مستقل بالكامل</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-600 dark:text-green-400 font-medium">أهداف الادخار</p>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                    {childrenGoals.filter((goal: any) => !goal.isCompleted).length}/{childrenGoals.length}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">نشطة/إجمالي</p>
                </div>
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-600 dark:text-orange-400 font-medium">المصروف الأسبوعي</p>
                  <p className="text-2xl font-bold text-orange-700 dark:text-orange-300 flex items-center gap-1">
                    {formatCurrencyWithSymbol(weeklyAllowance)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">مبلغ ثابت</p>
                </div>
                <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="goals" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="goals" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              الأهداف
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              النشاطات
            </TabsTrigger>
            <TabsTrigger value="investments" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              الاستثمارات
            </TabsTrigger>
            <TabsTrigger value="learning" className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              التعلم
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              التحليلات
            </TabsTrigger>
          </TabsList>

          <TabsContent value="goals" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  أهداف الادخار للأطفال
                </CardTitle>
              </CardHeader>
              <CardContent>
                {childrenGoals.length === 0 ? (
                  <div className="text-center py-8">
                    <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">لا توجد أهداف للأطفال حتى الآن</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {childrenGoals.map((goal: any) => {
                      const progress = (parseFloat(goal.currentAmount) / parseFloat(goal.targetAmount)) * 100;
                      return (
                        <div key={goal.id} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{goal.emoji}</span>
                              <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                  {goal.titleAr}
                                </h3>
                                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                  <span>{formatCurrencyWithSymbol(goal.currentAmount)}</span>
                                  <span>من</span>
                                  <span>{formatCurrencyWithSymbol(goal.targetAmount)}</span>
                                </div>
                              </div>
                            </div>
                            {goal.isCompleted && (
                              <CheckCircle className="w-6 h-6 text-green-500" />
                            )}
                          </div>
                          <Progress value={progress} className="h-2" />
                          <p className="text-xs text-gray-500 mt-2">
                            التقدم: {progress.toFixed(1)}%
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  آخر النشاطات المالية
                </CardTitle>
              </CardHeader>
              <CardContent>
                {childrenTransactions.length === 0 ? (
                  <div className="text-center py-8">
                    <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">لا توجد نشاطات مالية للأطفال</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {childrenTransactions.slice(0, 10).map((transaction: any, index: number) => (
                      <div key={transaction.id || index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            transaction.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                          }`}>
                            {transaction.type === 'income' ? '⬆️' : '⬇️'}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {transaction.descriptionAr || transaction.description}
                            </p>
                            <p className="text-sm text-gray-500">
                              {new Date(transaction.createdAt).toLocaleDateString('ar-SA')}
                            </p>
                          </div>
                        </div>
                        <div className={`font-semibold ${
                          transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.type === 'income' ? '+' : '-'}{formatCurrencyWithSymbol(transaction.amount)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="investments" className="space-y-4">
            <ChildInvestmentOversight childId={selectedChild} />
          </TabsContent>

          <TabsContent value="learning" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  تقدم التعلم - {childName}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Learning Overview */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-800/20 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-blue-900 dark:text-blue-100">إجمالي التقدم</h3>
                      <span className="text-sm text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-800/50 px-2 py-1 rounded">
                        {completedLessons}/{totalLessons} درس
                      </span>
                    </div>
                    <Progress value={(completedLessons / totalLessons) * 100} className="h-3 mb-2" />
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      {((completedLessons / totalLessons) * 100).toFixed(1)}% مكتمل
                    </p>
                  </div>

                  {/* Categories Progress */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {learningProgress?.categoriesProgress && Object.entries(learningProgress.categoriesProgress).map(([category, completed]: [string, any]) => {
                      const categoryNames: Record<string, string> = {
                        'financial-basics': 'أساسيات المال',
                        'savings-planning': 'تخطيط الادخار',
                        'smart-spending': 'الإنفاق الذكي',
                        'financial-security': 'الأمان المالي',
                        'interactive-stories': 'القصص التفاعلية',
                        'digital-police-game': 'لعبة الشرطي الرقمي',
                        'interactive-games': 'الألعاب التفاعلية'
                      };
                      
                      const categoryTotals: Record<string, number> = {
                        'financial-basics': 5,
                        'savings-planning': 4,
                        'smart-spending': 4,
                        'financial-security': 4,
                        'interactive-stories': 4,
                        'digital-police-game': 3,
                        'interactive-games': 5
                      };
                      
                      const total = categoryTotals[category] || 1;
                      const progress = (completed / total) * 100;
                      
                      return (
                        <div key={category} className="border rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900 dark:text-white">
                              {categoryNames[category] || category}
                            </h4>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {completed}/{total}
                            </span>
                          </div>
                          <Progress value={progress} className="h-2" />
                          <p className="text-xs text-gray-500 mt-1">
                            {progress.toFixed(0)}% مكتمل
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Recent Completions */}
                  {learningProgress?.recentCompletions && learningProgress.recentCompletions.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-3">آخر الدروس المكتملة</h3>
                      <div className="space-y-2">
                        {learningProgress.recentCompletions.map((completion: any, index: number) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{completion.title}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {new Date(completion.completedAt).toLocaleDateString('ar-SA')}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Achievements */}
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3">الإنجازات المكتسبة</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {childAchievements.map((achievement: any) => (
                        <div
                          key={achievement.id}
                          className={`p-3 rounded-lg border-2 ${
                            achievement.earned
                              ? 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-700'
                              : 'bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700 opacity-60'
                          }`}
                        >
                          <div className="text-center">
                            <div className="text-2xl mb-2">
                              {achievement.earned ? '🏆' : '🔒'}
                            </div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {achievement.name}
                            </p>
                            {achievement.earned && achievement.earnedAt && (
                              <p className="text-xs text-gray-500 mt-1">
                                {new Date(achievement.earnedAt).toLocaleDateString('ar-SA')}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  تحليلات الأداء المالي
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Financial IQ Meter */}
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-800/20 rounded-lg p-4">
                    <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-3">مقياس الذكاء المالي</h3>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <Progress value={75} className="h-4" />
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-purple-700 dark:text-purple-300">75%</span>
                        <p className="text-sm text-purple-600 dark:text-purple-400">ممتاز</p>
                      </div>
                    </div>
                  </div>

                  {/* Savings vs Spending */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-3">توزيع الأموال</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">المدخرات</span>
                          <span className="font-semibold text-green-600">{formatCurrencyWithSymbol(totalSavings)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">الرصيد المتاح</span>
                          <span className="font-semibold text-blue-600">{formatCurrencyWithSymbol(totalChildBalance - totalSavings)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-3">الأداء الأسبوعي</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">مدخر هذا الأسبوع</span>
                          <span className="font-semibold text-green-600">25 ريال</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">منفق هذا الأسبوع</span>
                          <span className="font-semibold text-orange-600">15 ريال</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Weekly Report Summary */}
                  <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">ملخص التقرير الأسبوعي</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div>
                        <span className="text-2xl block mb-1">📈</span>
                        <p className="text-sm text-gray-600 dark:text-gray-400">نمو الادخار</p>
                        <p className="font-semibold text-green-600">+20%</p>
                      </div>
                      <div>
                        <span className="text-2xl block mb-1">🎯</span>
                        <p className="text-sm text-gray-600 dark:text-gray-400">تحقيق الأهداف</p>
                        <p className="font-semibold text-blue-600">هدف واحد</p>
                      </div>
                      <div>
                        <span className="text-2xl block mb-1">📚</span>
                        <p className="text-sm text-gray-600 dark:text-gray-400">دروس مكتملة</p>
                        <p className="font-semibold text-purple-600">2 دروس</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Notice */}
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-1">
                  ملاحظة هامة
                </h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  هذه الصفحة مخصصة للمراقبة والإشراف فقط. المحافظ منفصلة تماماً - الأطفال يديرون أهدافهم بأنفسهم وأنت تراقب تقدمهم لضمان التعلم السليم.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}