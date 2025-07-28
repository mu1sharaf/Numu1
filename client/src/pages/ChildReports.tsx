import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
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
  Download
} from "lucide-react";
import { formatCurrencyWithSymbol } from "@/lib/utils";

interface WeeklyReport {
  week: string;
  income: number;
  expenses: number;
  savings: number;
  goalsAchieved: number;
  totalGoals: number;
  topCategories: Array<{
    name: string;
    amount: number;
    percentage: number;
  }>;
}

interface MonthlyReport {
  month: string;
  totalIncome: number;
  totalExpenses: number;
  totalSavings: number;
  savingsRate: number;
  goalsCompleted: number;
  achievements: Array<{
    name: string;
    date: string;
    points: number;
  }>;
  spendingByCategory: Array<{
    category: string;
    amount: number;
    percentage: number;
  }>;
}

export default function ChildReports() {
  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly'>('weekly');
  const [selectedWeek, setSelectedWeek] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState(0);

  // Fetch child's financial data
  const { data: weeklyReports = [] } = useQuery<WeeklyReport[]>({
    queryKey: ["/api/children/weekly-reports"],
  });

  const { data: monthlyReports = [] } = useQuery<MonthlyReport[]>({
    queryKey: ["/api/children/monthly-reports"],
  });

  // Mock data for demonstration
  const mockWeeklyReports: WeeklyReport[] = [
    {
      week: "الأسبوع الأول - يناير 2025",
      income: 100,
      expenses: 45,
      savings: 55,
      goalsAchieved: 2,
      totalGoals: 3,
      topCategories: [
        { name: "ألعاب", amount: 20, percentage: 44 },
        { name: "حلويات", amount: 15, percentage: 33 },
        { name: "كتب", amount: 10, percentage: 23 }
      ]
    },
    {
      week: "الأسبوع الثاني - يناير 2025",
      income: 100,
      expenses: 30,
      savings: 70,
      goalsAchieved: 3,
      totalGoals: 3,
      topCategories: [
        { name: "كتب", amount: 15, percentage: 50 },
        { name: "ألعاب", amount: 10, percentage: 33 },
        { name: "حلويات", amount: 5, percentage: 17 }
      ]
    }
  ];

  const mockMonthlyReports: MonthlyReport[] = [
    {
      month: "يناير 2025",
      totalIncome: 400,
      totalExpenses: 150,
      totalSavings: 250,
      savingsRate: 62.5,
      goalsCompleted: 5,
      achievements: [
        { name: "مدخر ماهر", date: "2025-01-15", points: 50 },
        { name: "هدف محقق", date: "2025-01-20", points: 30 },
        { name: "إنفاق ذكي", date: "2025-01-25", points: 40 }
      ],
      spendingByCategory: [
        { category: "ألعاب", amount: 60, percentage: 40 },
        { category: "كتب", amount: 45, percentage: 30 },
        { category: "حلويات", amount: 30, percentage: 20 },
        { category: "متنوع", amount: 15, percentage: 10 }
      ]
    },
    {
      month: "ديسمبر 2024",
      totalIncome: 400,
      totalExpenses: 180,
      totalSavings: 220,
      savingsRate: 55,
      goalsCompleted: 3,
      achievements: [
        { name: "مدخر مبتدئ", date: "2024-12-10", points: 30 },
        { name: "هدف محقق", date: "2024-12-20", points: 30 }
      ],
      spendingByCategory: [
        { category: "ألعاب", amount: 80, percentage: 44 },
        { category: "حلويات", amount: 50, percentage: 28 },
        { category: "كتب", amount: 35, percentage: 19 },
        { category: "متنوع", amount: 15, percentage: 9 }
      ]
    }
  ];

  const currentWeeklyReports = weeklyReports.length > 0 ? weeklyReports : mockWeeklyReports;
  const currentMonthlyReports = monthlyReports.length > 0 ? monthlyReports : mockMonthlyReports;

  const renderWeeklyReport = () => {
    const report = currentWeeklyReports[selectedWeek];
    if (!report) return null;

    return (
      <div className="space-y-6">
        {/* Week Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedWeek(Math.max(0, selectedWeek - 1))}
            disabled={selectedWeek === 0}
          >
            <ArrowLeft className="w-4 h-4 ml-2" />
            الأسبوع السابق
          </Button>
          <h3 className="font-semibold text-lg">{report.week}</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedWeek(Math.min(currentWeeklyReports.length - 1, selectedWeek + 1))}
            disabled={selectedWeek === currentWeeklyReports.length - 1}
          >
            الأسبوع التالي
            <ArrowLeft className="w-4 h-4 mr-2 rotate-180" />
          </Button>
        </div>

        {/* Financial Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-600 font-medium">إجمالي الدخل</p>
                  <p className="text-2xl font-bold text-green-800">
                    {formatCurrencyWithSymbol(report.income, "md")}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-red-50 to-pink-50 border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-red-600 font-medium">إجمالي المصروفات</p>
                  <p className="text-2xl font-bold text-red-800">
                    {formatCurrencyWithSymbol(report.expenses, "md")}
                  </p>
                </div>
                <TrendingDown className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 font-medium">إجمالي الادخار</p>
                  <p className="text-2xl font-bold text-blue-800">
                    {formatCurrencyWithSymbol(report.savings, "md")}
                  </p>
                </div>
                <PiggyBank className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Goals Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-orange-500" />
              تقدم الأهداف
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">الأهداف المحققة</span>
                <Badge className="bg-green-100 text-green-800">
                  {report.goalsAchieved} من {report.totalGoals}
                </Badge>
              </div>
              <Progress 
                value={(report.goalsAchieved / report.totalGoals) * 100} 
                className="h-3"
              />
              <p className="text-xs text-gray-600 text-center">
                {Math.round((report.goalsAchieved / report.totalGoals) * 100)}% من الأهداف محققة
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Top Spending Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-purple-500" />
              أكثر فئات الإنفاق
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {report.topCategories.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{category.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">{category.percentage}%</span>
                      <span className="text-sm font-bold">
                        {formatCurrencyWithSymbol(category.amount, "sm")}
                      </span>
                    </div>
                  </div>
                  <Progress value={category.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderMonthlyReport = () => {
    const report = currentMonthlyReports[selectedMonth];
    if (!report) return null;

    return (
      <div className="space-y-6">
        {/* Month Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedMonth(Math.max(0, selectedMonth - 1))}
            disabled={selectedMonth === 0}
          >
            <ArrowLeft className="w-4 h-4 ml-2" />
            الشهر السابق
          </Button>
          <h3 className="font-semibold text-lg">{report.month}</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedMonth(Math.min(currentMonthlyReports.length - 1, selectedMonth + 1))}
            disabled={selectedMonth === currentMonthlyReports.length - 1}
          >
            الشهر التالي
            <ArrowLeft className="w-4 h-4 mr-2 rotate-180" />
          </Button>
        </div>

        {/* Monthly Financial Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-3">
              <div className="text-center">
                <TrendingUp className="w-6 h-6 mx-auto mb-1 text-green-500" />
                <p className="text-xs text-green-600 font-medium">إجمالي الدخل</p>
                <p className="text-lg font-bold text-green-800">
                  {formatCurrencyWithSymbol(report.totalIncome, "sm")}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-red-50 to-pink-50 border-red-200">
            <CardContent className="p-3">
              <div className="text-center">
                <TrendingDown className="w-6 h-6 mx-auto mb-1 text-red-500" />
                <p className="text-xs text-red-600 font-medium">إجمالي المصروفات</p>
                <p className="text-lg font-bold text-red-800">
                  {formatCurrencyWithSymbol(report.totalExpenses, "sm")}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
            <CardContent className="p-3">
              <div className="text-center">
                <PiggyBank className="w-6 h-6 mx-auto mb-1 text-blue-500" />
                <p className="text-xs text-blue-600 font-medium">إجمالي الادخار</p>
                <p className="text-lg font-bold text-blue-800">
                  {formatCurrencyWithSymbol(report.totalSavings, "sm")}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
            <CardContent className="p-3">
              <div className="text-center">
                <BarChart3 className="w-6 h-6 mx-auto mb-1 text-purple-500" />
                <p className="text-xs text-purple-600 font-medium">معدل الادخار</p>
                <p className="text-lg font-bold text-purple-800">
                  {report.savingsRate}%
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-500" />
              الإنجازات المحققة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {report.achievements.map((achievement, index) => (
                <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <div className="text-center">
                    <Award className="w-6 h-6 mx-auto mb-1 text-yellow-600" />
                    <p className="text-sm font-semibold text-yellow-800">{achievement.name}</p>
                    <p className="text-xs text-yellow-600">{achievement.date}</p>
                    <Badge className="mt-1 bg-yellow-500 text-white text-xs">
                      +{achievement.points} نقطة
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Spending by Category */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-indigo-500" />
              الإنفاق حسب الفئة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {report.spendingByCategory.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{category.category}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">{category.percentage}%</span>
                      <span className="text-sm font-bold">
                        {formatCurrencyWithSymbol(category.amount, "sm")}
                      </span>
                    </div>
                  </div>
                  <Progress value={category.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            📊 تقارير محفظة الطفل
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            متابعة دقيقة لنشاط الطفل المالي
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-center">
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-1 flex">
            <Button
              variant={activeTab === 'weekly' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('weekly')}
              className={`${
                activeTab === 'weekly' 
                  ? 'bg-white dark:bg-gray-700 shadow-sm' 
                  : 'hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <Calendar className="w-4 h-4 ml-2" />
              التقارير الأسبوعية
            </Button>
            <Button
              variant={activeTab === 'monthly' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('monthly')}
              className={`${
                activeTab === 'monthly' 
                  ? 'bg-white dark:bg-gray-700 shadow-sm' 
                  : 'hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <BarChart3 className="w-4 h-4 ml-2" />
              التقارير الشهرية
            </Button>
          </div>
        </div>

        {/* Export Button */}
        <div className="flex justify-end">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 ml-2" />
            تصدير التقرير
          </Button>
        </div>

        {/* Report Content */}
        {activeTab === 'weekly' ? renderWeeklyReport() : renderMonthlyReport()}
      </div>
    </Layout>
  );
}