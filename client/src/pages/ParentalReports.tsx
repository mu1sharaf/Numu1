import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  PiggyBank, 
  Target, 
  Award,
  ArrowLeft,
  BarChart3,
  PieChart,
  Download,
  RefreshCw,
  Users,
  Eye
} from "lucide-react";
import Layout from "@/components/Layout";
import RiyalSymbol from "@/components/RiyalSymbol";
import BackButton from "@/components/BackButton";


interface Child {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  balance: string;
  points: number;
  createdAt: string;
}

interface WeeklyReport {
  period: string;
  totalIncome: number;
  totalExpenses: number;
  totalSavings: number;
  savingsRate: number;
  goalsAchieved: number;
  spendingByCategory: Array<{
    category: string;
    amount: number;
    percentage: number;
  }>;
  transactionCount: number;
}

interface MonthlyReport {
  period: string;
  totalIncome: number;
  totalExpenses: number;
  totalSavings: number;
  savingsRate: number;
  goalsCompleted: number;
  achievementsUnlocked: number;
  spendingByCategory: Array<{
    category: string;
    amount: number;
    percentage: number;
  }>;
  transactionCount: number;
}

export default function ParentalReports() {
  const [selectedChild, setSelectedChild] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly'>('weekly');

  const { data: children = [], isLoading: childrenLoading } = useQuery<Child[]>({
    queryKey: ["/api/parental/children"],
  });

  const { data: weeklyReport, isLoading: weeklyLoading, refetch: refetchWeekly } = useQuery<WeeklyReport>({
    queryKey: ["/api/parental/weekly-report", selectedChild],
    enabled: !!selectedChild,
  });

  const { data: monthlyReport, isLoading: monthlyLoading, refetch: refetchMonthly } = useQuery<MonthlyReport>({
    queryKey: ["/api/parental/monthly-report", selectedChild],
    enabled: !!selectedChild,
  });

  if (childrenLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[hsl(30,20%,25%)] mx-auto mb-4"></div>
            <p className="text-[hsl(25,40%,40%)]">جاري التحميل...</p>
          </div>
        </div>
      </Layout>
    );
  }

  const selectedChildData = children.find((child: Child) => child.id === selectedChild);

  const renderWeeklyReport = () => {
    if (weeklyLoading) {
      return (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[hsl(30,20%,25%)] mx-auto mb-4"></div>
          <p className="text-[hsl(25,40%,40%)]">جاري إنشاء التقرير الأسبوعي...</p>
        </div>
      );
    }

    if (!weeklyReport) {
      return (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-[hsl(30,20%,25%)] rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-[hsl(45,30%,92%)]" />
          </div>
          <h3 className="text-xl font-semibold text-[hsl(30,20%,25%)] mb-2">لا توجد بيانات كافية</h3>
          <p className="text-[hsl(25,40%,40%)]">يحتاج طفلك لبعض النشاط المالي لإنشاء التقارير</p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-[hsl(45,25%,85%)]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[hsl(25,40%,40%)]">إجمالي الدخل</p>
                  <p className="text-2xl font-bold text-green-600 flex items-center gap-1">
                    {weeklyReport.totalIncome} <RiyalSymbol size="sm" />
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-[hsl(45,25%,85%)]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[hsl(25,40%,40%)]">إجمالي المصروفات</p>
                  <p className="text-2xl font-bold text-red-600 flex items-center gap-1">
                    {weeklyReport.totalExpenses} <RiyalSymbol size="sm" />
                  </p>
                </div>
                <TrendingDown className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-[hsl(45,25%,85%)]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[hsl(25,40%,40%)]">المدخرات</p>
                  <p className="text-2xl font-bold text-blue-600 flex items-center gap-1">
                    {weeklyReport.totalSavings} <RiyalSymbol size="sm" />
                  </p>
                </div>
                <PiggyBank className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-[hsl(45,25%,85%)]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[hsl(25,40%,40%)]">معدل الادخار</p>
                  <p className="text-2xl font-bold text-[hsl(30,20%,25%)]">
                    {weeklyReport.savingsRate.toFixed(1)}%
                  </p>
                </div>
                <Target className="w-8 h-8 text-[hsl(30,20%,25%)]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Spending by Category */}
        <Card className="border-[hsl(45,25%,85%)]">
          <CardHeader>
            <CardTitle className="text-[hsl(30,20%,25%)] flex items-center">
              <PieChart className="w-5 h-5 ml-2" />
              الإنفاق حسب الفئة
            </CardTitle>
          </CardHeader>
          <CardContent>
            {weeklyReport.spendingByCategory.length > 0 ? (
              <div className="space-y-3">
                {weeklyReport.spendingByCategory.map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-[hsl(30,20%,25%)]">{category.category}</span>
                        <span className="text-sm text-[hsl(25,40%,40%)] flex items-center gap-1">
                          {category.amount} <RiyalSymbol size="sm" />
                        </span>
                      </div>
                      <Progress value={category.percentage} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-[hsl(25,40%,40%)] py-4">لا توجد مصروفات هذا الأسبوع</p>
            )}
          </CardContent>
        </Card>

        {/* Goals and Statistics */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="border-[hsl(45,25%,85%)]">
            <CardHeader>
              <CardTitle className="text-[hsl(30,20%,25%)] flex items-center">
                <Target className="w-5 h-5 ml-2" />
                الأهداف المحققة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">{weeklyReport.goalsAchieved}</div>
                <p className="text-sm text-[hsl(25,40%,40%)]">هدف محقق هذا الأسبوع</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[hsl(45,25%,85%)]">
            <CardHeader>
              <CardTitle className="text-[hsl(30,20%,25%)] flex items-center">
                <BarChart3 className="w-5 h-5 ml-2" />
                نشاط المعاملات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-[hsl(30,20%,25%)] mb-2">{weeklyReport.transactionCount}</div>
                <p className="text-sm text-[hsl(25,40%,40%)]">معاملة هذا الأسبوع</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  const renderMonthlyReport = () => {
    if (monthlyLoading) {
      return (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[hsl(30,20%,25%)] mx-auto mb-4"></div>
          <p className="text-[hsl(25,40%,40%)]">جاري إنشاء التقرير الشهري...</p>
        </div>
      );
    }

    if (!monthlyReport) {
      return (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-[hsl(30,20%,25%)] rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-[hsl(45,30%,92%)]" />
          </div>
          <h3 className="text-xl font-semibold text-[hsl(30,20%,25%)] mb-2">لا توجد بيانات كافية</h3>
          <p className="text-[hsl(25,40%,40%)]">يحتاج طفلك لبعض النشاط المالي لإنشاء التقارير</p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-[hsl(45,25%,85%)]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[hsl(25,40%,40%)]">إجمالي الدخل</p>
                  <p className="text-2xl font-bold text-green-600 flex items-center gap-1">
                    {monthlyReport.totalIncome} <RiyalSymbol size="sm" />
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-[hsl(45,25%,85%)]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[hsl(25,40%,40%)]">إجمالي المصروفات</p>
                  <p className="text-2xl font-bold text-red-600 flex items-center gap-1">
                    {monthlyReport.totalExpenses} <RiyalSymbol size="sm" />
                  </p>
                </div>
                <TrendingDown className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-[hsl(45,25%,85%)]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[hsl(25,40%,40%)]">المدخرات</p>
                  <p className="text-2xl font-bold text-blue-600 flex items-center gap-1">
                    {monthlyReport.totalSavings} <RiyalSymbol size="sm" />
                  </p>
                </div>
                <PiggyBank className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-[hsl(45,25%,85%)]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[hsl(25,40%,40%)]">معدل الادخار</p>
                  <p className="text-2xl font-bold text-[hsl(30,20%,25%)]">
                    {monthlyReport.savingsRate.toFixed(1)}%
                  </p>
                </div>
                <Target className="w-8 h-8 text-[hsl(30,20%,25%)]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Achievements and Goals */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="border-[hsl(45,25%,85%)]">
            <CardHeader>
              <CardTitle className="text-[hsl(30,20%,25%)] flex items-center">
                <Target className="w-5 h-5 ml-2" />
                الأهداف المكتملة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">{monthlyReport.goalsCompleted}</div>
                <p className="text-sm text-[hsl(25,40%,40%)]">هدف مكتمل هذا الشهر</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[hsl(45,25%,85%)]">
            <CardHeader>
              <CardTitle className="text-[hsl(30,20%,25%)] flex items-center">
                <Award className="w-5 h-5 ml-2" />
                الإنجازات المفتوحة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600 mb-2">{monthlyReport.achievementsUnlocked}</div>
                <p className="text-sm text-[hsl(25,40%,40%)]">إنجاز جديد هذا الشهر</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[hsl(45,25%,85%)]">
            <CardHeader>
              <CardTitle className="text-[hsl(30,20%,25%)] flex items-center">
                <BarChart3 className="w-5 h-5 ml-2" />
                نشاط المعاملات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-[hsl(30,20%,25%)] mb-2">{monthlyReport.transactionCount}</div>
                <p className="text-sm text-[hsl(25,40%,40%)]">معاملة هذا الشهر</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Spending by Category */}
        <Card className="border-[hsl(45,25%,85%)]">
          <CardHeader>
            <CardTitle className="text-[hsl(30,20%,25%)] flex items-center">
              <PieChart className="w-5 h-5 ml-2" />
              الإنفاق حسب الفئة ({monthlyReport.period})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {monthlyReport.spendingByCategory.length > 0 ? (
              <div className="space-y-3">
                {monthlyReport.spendingByCategory.map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-[hsl(30,20%,25%)]">{category.category}</span>
                        <span className="text-sm text-[hsl(25,40%,40%)] flex items-center gap-1">
                          {category.amount} <RiyalSymbol size="sm" />
                        </span>
                      </div>
                      <Progress value={category.percentage} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-[hsl(25,40%,40%)] py-4">لا توجد مصروفات هذا الشهر</p>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <Layout>
      <div className="container mx-auto p-6 space-y-6">
        {/* Back Button */}
        <div className="flex justify-start">
          <BackButton to="/parental" />
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[hsl(30,20%,25%)] mb-2">تقارير محافظ الأطفال</h1>
            <p className="text-[hsl(25,40%,40%)]">تقارير أسبوعية وشهرية مفصلة لتتبع النشاط المالي لأطفالك</p>
          </div>
          {selectedChild && (
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => activeTab === 'weekly' ? refetchWeekly() : refetchMonthly()}
                className="border-[hsl(25,40%,40%)] text-[hsl(30,20%,25%)] hover:bg-[hsl(45,25%,85%)]"
              >
                <RefreshCw className="w-4 h-4 ml-2" />
                تحديث التقرير
              </Button>
            </div>
          )}
        </div>

        {/* Child Selection */}
        {children.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-16 h-16 bg-[hsl(30,20%,25%)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[hsl(45,30%,92%)]" />
              </div>
              <h3 className="text-xl font-semibold text-[hsl(30,20%,25%)] mb-2">لا يوجد أطفال مسجلين</h3>
              <p className="text-[hsl(25,40%,40%)]">ابدأ بإنشاء محفظة لطفلك من لوحة الرقابة الأبوية</p>
            </CardContent>
          </Card>
        ) : !selectedChild ? (
          <Card>
            <CardHeader>
              <CardTitle className="text-[hsl(30,20%,25%)]">اختر طفلاً لعرض تقاريره</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {children.map((child: Child) => (
                  <Card 
                    key={child.id} 
                    className="cursor-pointer hover:shadow-lg transition-shadow border-[hsl(45,25%,85%)] hover:border-[hsl(30,20%,25%)]"
                    onClick={() => setSelectedChild(child.id)}
                  >
                    <CardContent className="p-4 text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-[hsl(30,20%,25%)] mb-2">
                        {child.firstName} {child.lastName}
                      </h3>
                      <p className="text-sm text-[hsl(25,40%,40%)] mb-2 flex items-center justify-center gap-1">
                        الرصيد: {child.balance} <RiyalSymbol size="sm" />
                      </p>
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] text-[hsl(45,30%,92%)]"
                      >
                        <Eye className="w-4 h-4 ml-2" />
                        عرض التقارير
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Selected Child Header */}
            <Card className="border-[hsl(45,25%,85%)]">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-[hsl(30,20%,25%)]">
                        {selectedChildData?.firstName} {selectedChildData?.lastName}
                      </h2>
                      <p className="text-sm text-[hsl(25,40%,40%)] flex items-center gap-1">
                        الرصيد الحالي: {selectedChildData?.balance} <RiyalSymbol size="sm" />
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedChild(null)}
                    className="border-[hsl(25,40%,40%)] text-[hsl(30,20%,25%)] hover:bg-[hsl(45,25%,85%)]"
                  >
                    <ArrowLeft className="w-4 h-4 ml-2" />
                    العودة
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Reports Tabs */}
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'weekly' | 'monthly')} className="space-y-6">
              <TabsList className="grid w-full grid-cols-2 bg-[hsl(45,25%,85%)]">
                <TabsTrigger value="weekly" className="data-[state=active]:bg-[hsl(30,20%,25%)] data-[state=active]:text-[hsl(45,30%,92%)]">
                  <Calendar className="w-4 h-4 ml-2" />
                  التقرير الأسبوعي
                </TabsTrigger>
                <TabsTrigger value="monthly" className="data-[state=active]:bg-[hsl(30,20%,25%)] data-[state=active]:text-[hsl(45,30%,92%)]">
                  <BarChart3 className="w-4 h-4 ml-2" />
                  التقرير الشهري
                </TabsTrigger>
              </TabsList>

              <TabsContent value="weekly">
                {renderWeeklyReport()}
              </TabsContent>

              <TabsContent value="monthly">
                {renderMonthlyReport()}
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </Layout>
  );
}