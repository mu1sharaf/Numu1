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

export default function ParentalOversight() {
  const [selectedChild, setSelectedChild] = useState<string>("demo-child");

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

  // Fetch children's dashboard data
  const { data: childrenDashboard } = useQuery({
    queryKey: ["/api/children/dashboard"],
  });

  const totalChildBalance = (childrenDashboard as any)?.balance || 0;
  const weeklyAllowance = (childrenDashboard as any)?.weeklyAllowance || 0;

  return (
    <Layout>
      <div className="p-6 space-y-6">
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

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">رصيد الأطفال</p>
                  <p className="text-2xl font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1">
                    {formatCurrencyWithSymbol(totalChildBalance)}
                  </p>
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
                  <p className="text-sm text-green-600 dark:text-green-400 font-medium">أهداف نشطة</p>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                    {childrenGoals.filter((goal: any) => !goal.isCompleted).length}
                  </p>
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
                </div>
                <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="goals" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="goals" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              الأهداف
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              النشاطات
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
                          {transaction.type === 'income' ? '+' : '-'}
                          {formatCurrencyWithSymbol(transaction.amount)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  تحليلات الإنفاق والادخار
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium text-gray-900 dark:text-white">ملخص الأهداف</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">إجمالي الأهداف:</span>
                        <span className="font-medium">{childrenGoals.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">الأهداف المكتملة:</span>
                        <span className="font-medium text-green-600">
                          {childrenGoals.filter((g: any) => g.isCompleted).length}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">الأهداف النشطة:</span>
                        <span className="font-medium text-blue-600">
                          {childrenGoals.filter((g: any) => !g.isCompleted).length}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium text-gray-900 dark:text-white">إحصائيات الأسبوع</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">عدد المعاملات:</span>
                        <span className="font-medium">{childrenTransactions.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">إجمالي الإيرادات:</span>
                        <span className="font-medium text-green-600">
                          {formatCurrencyWithSymbol(
                            childrenTransactions
                              .filter((t: any) => t.type === 'income')
                              .reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0)
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">إجمالي المصروفات:</span>
                        <span className="font-medium text-red-600">
                          {formatCurrencyWithSymbol(
                            childrenTransactions
                              .filter((t: any) => t.type === 'expense')
                              .reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0)
                          )}
                        </span>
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