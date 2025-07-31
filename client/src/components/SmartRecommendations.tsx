import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, TrendingUp, AlertTriangle, Target, Star } from "lucide-react";

interface ChildSpendingData {
  weeklyAllowance: number;
  weeklySpent: number;
  weeklySaved: number;
  completedGoals: number;
  totalGoals: number;
  spendingCategories?: {
    entertainment: number;
    food: number;
    toys: number;
    other: number;
  };
}

interface SmartRecommendationsProps {
  childData: ChildSpendingData;
  childName?: string;
}

export default function SmartRecommendations({ childData, childName = "طفلك" }: SmartRecommendationsProps) {
  const generateRecommendations = () => {
    const recommendations: Array<{
      type: 'success' | 'warning' | 'info' | 'achievement';
      icon: any;
      title: string;
      message: string;
      bgColor: string;
      borderColor: string;
      iconColor: string;
    }> = [];

    const spendingPercentage = (childData.weeklySpent / childData.weeklyAllowance) * 100;
    const savingPercentage = (childData.weeklySaved / childData.weeklyAllowance) * 100;
    const goalCompletionRate = childData.totalGoals > 0 ? (childData.completedGoals / childData.totalGoals) * 100 : 0;

    // High spending alert (>80% of allowance)
    if (spendingPercentage > 80) {
      const primaryCategory = childData.spendingCategories ? 
        Object.entries(childData.spendingCategories).reduce((a, b) => a[1] > b[1] ? a : b)[0] : 'الترفيه';
      
      recommendations.push({
        type: 'warning',
        icon: AlertTriangle,
        title: 'تنبيه: إنفاق مرتفع',
        message: `لقد أنفق ${childName} أكثر من 80% من مصروفه الأسبوعي على ${getCategoryName(primaryCategory)}. يُنصح بتحديد حد أقصى للإنفاق اليومي.`,
        bgColor: 'bg-red-50 dark:bg-red-900/20',
        borderColor: 'border-red-200 dark:border-red-700',
        iconColor: 'text-red-600 dark:text-red-400'
      });
    }

    // Excellent saving habits (≥50% savings)
    if (savingPercentage >= 50) {
      recommendations.push({
        type: 'success',
        icon: TrendingUp,
        title: 'عادات ادخار ممتازة!',
        message: `رائع! ${childName} يوفر ${savingPercentage.toFixed(0)}% من مصروفه الأسبوعي. فكر في زيادة هدف الادخار أو مكافأة هذا السلوك الإيجابي.`,
        bgColor: 'bg-green-50 dark:bg-green-900/20',
        borderColor: 'border-green-200 dark:border-green-700',
        iconColor: 'text-green-600 dark:text-green-400'
      });
    }

    // Goal completion achievements
    if (goalCompletionRate >= 75) {
      recommendations.push({
        type: 'achievement',
        icon: Star,
        title: 'إنجاز رائع في الأهداف!',
        message: `${childName} أكمل ${childData.completedGoals} من أصل ${childData.totalGoals} أهداف. هذا يدل على التزام ممتاز. حان الوقت لوضع أهداف أطول مدى.`,
        bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
        borderColor: 'border-yellow-200 dark:border-yellow-700',
        iconColor: 'text-yellow-600 dark:text-yellow-400'
      });
    }

    // Balanced spending recommendation
    if (spendingPercentage >= 40 && spendingPercentage <= 60 && savingPercentage >= 30) {
      recommendations.push({
        type: 'info',
        icon: Target,
        title: 'توازن مالي جيد',
        message: `${childName} يحافظ على توازن صحي بين الإنفاق والادخار. شجعه على الاستمرار بهذا النمط الإيجابي.`,
        bgColor: 'bg-blue-50 dark:bg-blue-900/20',
        borderColor: 'border-blue-200 dark:border-blue-700',
        iconColor: 'text-blue-600 dark:text-blue-400'
      });
    }

    // Low engagement warning
    if (spendingPercentage < 20 && savingPercentage < 20) {
      recommendations.push({
        type: 'info',
        icon: Lightbulb,
        title: 'تشجيع المشاركة المالية',
        message: `${childName} لا يستخدم مصروفه بشكل فعال. فكر في وضع أنشطة أو تحديات مالية لتشجيع المشاركة الأكثر.`,
        bgColor: 'bg-purple-50 dark:bg-purple-900/20',
        borderColor: 'border-purple-200 dark:border-purple-700',
        iconColor: 'text-purple-600 dark:text-purple-400'
      });
    }

    return recommendations.slice(0, 2); // Show max 2 recommendations
  };

  const getCategoryName = (category: string) => {
    const categoryNames: Record<string, string> = {
      'entertainment': 'الترفيه',
      'food': 'الطعام',
      'toys': 'الألعاب',
      'other': 'أخرى'
    };
    return categoryNames[category] || 'الترفيه';
  };

  const recommendations = generateRecommendations();

  if (recommendations.length === 0) {
    return null; // Don't show anything if no recommendations
  }

  return (
    <div className="space-y-3">
      {recommendations.map((rec, index) => (
        <Card 
          key={index}
          className={`${rec.bgColor} ${rec.borderColor} border-2 transition-all duration-200 hover:shadow-md`}
        >
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div className={`p-2 rounded-full bg-white/50 dark:bg-black/20`}>
                <rec.icon className={`h-5 w-5 ${rec.iconColor}`} />
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0">
                <h4 className={`font-semibold text-sm mb-1 ${rec.iconColor}`}>
                  💡 {rec.title}
                </h4>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {rec.message}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}