import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Globe, TrendingUp, TrendingDown, ChevronDown, ChevronUp } from "lucide-react";
import globalAveragesData from "@/data/globalAverages.json";

interface GlobalComparisonWidgetProps {
  childAge?: number;
  childWeeklySavings?: number;
  childWeeklySpending?: number;
}

export default function GlobalComparisonWidget({ 
  childAge = 12, 
  childWeeklySavings = 40, 
  childWeeklySpending = 10 
}: GlobalComparisonWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  // Get the appropriate age group data
  const getAgeGroup = (age: number) => {
    if (age >= 6 && age <= 9) return "6-9";
    if (age >= 10 && age <= 14) return "10-14";
    if (age >= 15 && age <= 18) return "15-18";
    return "10-14"; // Default fallback
  };

  const ageGroup = getAgeGroup(childAge);
  const globalData = globalAveragesData.ageGroups[ageGroup as keyof typeof globalAveragesData.ageGroups];

  // Calculate comparison percentages
  const savingsComparison = ((childWeeklySavings / globalData.weeklySavings) * 100);
  const spendingComparison = ((childWeeklySpending / globalData.weeklySpending) * 100);

  const getSavingsStatus = () => {
    if (savingsComparison >= 120) return { icon: TrendingUp, color: "text-green-600", bg: "bg-green-50", text: "ممتاز! أعلى من المتوسط" };
    if (savingsComparison >= 80) return { icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50", text: "جيد! قريب من المتوسط" };
    return { icon: TrendingDown, color: "text-orange-600", bg: "bg-orange-50", text: "يحتاج تحسين" };
  };

  const getSpendingStatus = () => {
    if (spendingComparison <= 80) return { icon: TrendingUp, color: "text-green-600", bg: "bg-green-50", text: "ممتاز! أقل من المتوسط" };
    if (spendingComparison <= 120) return { icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50", text: "جيد! قريب من المتوسط" };
    return { icon: TrendingDown, color: "text-red-600", bg: "bg-red-50", text: "أعلى من المتوسط" };
  };

  const savingsStatus = getSavingsStatus();
  const spendingStatus = getSpendingStatus();

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
      <CardContent className="p-6">
        <div 
          className="flex items-center gap-3 mb-6 cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg" style={{ backgroundColor: '#22c55e' }}>
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-gray-800 dark:text-white">مقارنة طفلك مع العالم</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">مقارنة مع الأطفال (عمر {ageGroup} سنة)</p>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          )}
        </div>

        {isExpanded && (
          <div className="space-y-6">
            {/* Savings Comparison */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <savingsStatus.icon className={`w-5 h-5 ${savingsStatus.color}`} />
                  <span className="font-medium text-gray-800 dark:text-white">الادخار الأسبوعي</span>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-blue-50 font-medium text-green-600">
                  {savingsStatus.text}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">طفلك: {childWeeklySavings} {globalAveragesData.currency}</span>
                  <span className="text-gray-600 dark:text-gray-400">المتوسط العالمي: {globalData.weeklySavings} {globalAveragesData.currency}</span>
                </div>
                <div className="relative">
                  <Progress 
                    value={Math.min(100, (childWeeklySavings / globalData.weeklySavings) * 50)} 
                    className="h-3 bg-gray-200 dark:bg-gray-700"
                  />
                  <div className="absolute left-1/2 top-0 w-0.5 h-3 bg-gray-400 transform -translate-x-0.5"></div>
                </div>
              </div>
            </div>

            {/* Spending Comparison */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <spendingStatus.icon className={`w-5 h-5 ${spendingStatus.color}`} />
                  <span className="font-medium text-gray-800 dark:text-white">الإنفاق الأسبوعي</span>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full ${spendingStatus.bg} ${spendingStatus.color} font-medium`}>
                  {spendingStatus.text}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">طفلك: {childWeeklySpending} {globalAveragesData.currency}</span>
                  <span className="text-gray-600 dark:text-gray-400">المتوسط العالمي: {globalData.weeklySpending} {globalAveragesData.currency}</span>
                </div>
                <div className="relative">
                  <Progress 
                    value={Math.min(100, (childWeeklySpending / globalData.weeklySpending) * 50)} 
                    className="h-3 bg-gray-200 dark:bg-gray-700"
                  />
                  <div className="absolute left-1/2 top-0 w-0.5 h-3 bg-gray-400 transform -translate-x-0.5"></div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between p-3 bg-white/50 dark:bg-gray-800/50 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">معدل الادخار</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {Math.round((childWeeklySavings / (childWeeklySavings + childWeeklySpending)) * 100)}% 
                    مقابل {globalData.savingsRate}% عالمياً
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-600">
                    {Math.round(savingsComparison)}%
                  </p>
                  <p className="text-xs text-gray-500">من المتوسط</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}