import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, TrendingUp, TrendingDown, BarChart3, PieChart, Download, ArrowUp, ArrowDown } from "lucide-react";
import Layout from "@/components/Layout";
import RiyalSymbol from "@/components/RiyalSymbol";
import BackButton from "@/components/BackButton";

interface ReportData {
  period: 'week' | 'month';
  income: number;
  expenses: number;
  savings: number;
  categories: {
    name: string;
    amount: number;
    color: string;
  }[];
  goals: {
    name: string;
    target: number;
    current: number;
    progress: number;
  }[];
}

export default function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month'>('week');
  
  // Mock data - in real implementation, this would come from API
  const reportData: ReportData = {
    period: selectedPeriod,
    income: selectedPeriod === 'week' ? 500 : 2000,
    expenses: selectedPeriod === 'week' ? 350 : 1400,
    savings: selectedPeriod === 'week' ? 150 : 600,
    categories: [
      { name: 'طعام', amount: selectedPeriod === 'week' ? 120 : 480, color: '#ef4444' },
      { name: 'مواصلات', amount: selectedPeriod === 'week' ? 80 : 320, color: '#3b82f6' },
      { name: 'ترفيه', amount: selectedPeriod === 'week' ? 100 : 400, color: '#10b981' },
      { name: 'تسوق', amount: selectedPeriod === 'week' ? 50 : 200, color: '#f59e0b' },
    ],
    goals: [
      { name: 'هاتف جديد', target: 3000, current: 1500, progress: 50 },
      { name: 'رحلة عائلية', target: 5000, current: 2000, progress: 40 },
      { name: 'حساب الطوارئ', target: 10000, current: 3000, progress: 30 },
    ]
  };

  const handleDownloadReport = () => {
    // In real implementation, this would generate and download a PDF report
    alert(`تم تحميل تقرير ${selectedPeriod === 'week' ? 'الأسبوع' : 'الشهر'}`);
  };

  const getSavingsChange = () => {
    // Mock calculation for savings change
    const change = selectedPeriod === 'week' ? 12 : 8;
    return change;
  };

  const getExpensesChange = () => {
    // Mock calculation for expenses change
    const change = selectedPeriod === 'week' ? -5 : -3;
    return change;
  };

  return (
    <Layout>
      <div className="container mx-auto p-6 space-y-6">
        {/* Back Button */}
        <div className="flex justify-start">
          <BackButton to="/home" />
        </div>
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              التقارير المالية
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              تحليل شامل لأدائك المالي
            </p>
          </div>
          
          <div className="flex gap-3">
            <Select value={selectedPeriod} onValueChange={(value: 'week' | 'month') => setSelectedPeriod(value)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">أسبوعي</SelectItem>
                <SelectItem value="month">شهري</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              onClick={handleDownloadReport}
              variant="outline" 
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              تحميل التقرير
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">إجمالي الدخل</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold flex items-center gap-1">
                {reportData.income.toLocaleString()}
                <RiyalSymbol size="sm" />
              </div>
              <p className="text-xs text-muted-foreground">
                {selectedPeriod === 'week' ? 'هذا الأسبوع' : 'هذا الشهر'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">إجمالي المصروفات</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold flex items-center gap-1">
                {reportData.expenses.toLocaleString()}
                <RiyalSymbol size="sm" />
              </div>
              <div className="flex items-center gap-1 text-xs">
                {getExpensesChange() < 0 ? (
                  <ArrowDown className="h-3 w-3 text-green-500" />
                ) : (
                  <ArrowUp className="h-3 w-3 text-red-500" />
                )}
                <span className={getExpensesChange() < 0 ? "text-green-500" : "text-red-500"}>
                  {Math.abs(getExpensesChange())}%
                </span>
                <span className="text-muted-foreground">
                  من {selectedPeriod === 'week' ? 'الأسبوع' : 'الشهر'} الماضي
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">إجمالي الادخار</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold flex items-center gap-1">
                {reportData.savings.toLocaleString()}
                <RiyalSymbol size="sm" />
              </div>
              <div className="flex items-center gap-1 text-xs">
                <ArrowUp className="h-3 w-3 text-green-500" />
                <span className="text-green-500">{getSavingsChange()}%</span>
                <span className="text-muted-foreground">
                  من {selectedPeriod === 'week' ? 'الأسبوع' : 'الشهر'} الماضي
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Spending by Category */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                المصروفات حسب الفئة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportData.categories.map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="text-sm font-medium">{category.name}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm font-bold">
                      {category.amount.toLocaleString()}
                      <RiyalSymbol size="sm" />
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Simple bar chart representation */}
              <div className="mt-6 space-y-3">
                {reportData.categories.map((category, index) => {
                  const percentage = (category.amount / reportData.expenses) * 100;
                  return (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>{category.name}</span>
                        <span>{percentage.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{ 
                            width: `${percentage}%`, 
                            backgroundColor: category.color 
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Savings Goals Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                تقدم أهداف الادخار
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {reportData.goals.map((goal, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-medium">{goal.name}</h4>
                      <span className="text-xs text-muted-foreground">
                        {goal.progress}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] h-2 rounded-full transition-all duration-300"
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>
                    
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        {goal.current.toLocaleString()}
                        <RiyalSymbol size="sm" />
                      </span>
                      <span className="flex items-center gap-1">
                        {goal.target.toLocaleString()}
                        <RiyalSymbol size="sm" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Insights and Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              رؤى وتوصيات مالية
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-green-600">نقاط قوة</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                    <span>تحسن في معدل الادخار بنسبة {getSavingsChange()}%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                    <span>انخفاض المصروفات في فئة المواصلات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                    <span>تقدم جيد في تحقيق أهداف الادخار</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-orange-600">توصيات للتحسين</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2" />
                    <span>قلل من مصروفات الترفيه بنسبة 15%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2" />
                    <span>حدد ميزانية شهرية للطعام</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2" />
                    <span>زيد مبلغ الادخار الشهري بـ200 ريال</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}