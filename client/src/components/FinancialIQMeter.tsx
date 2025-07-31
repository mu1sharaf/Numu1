import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, TrendingUp } from "lucide-react";

interface FinancialData {
  balance: number;
  weeklyAllowance: number;
  savingsGoals: Array<{
    id: string;
    currentAmount: number;
    targetAmount: number;
    completed?: boolean;
  }>;
  weeklyProgress: {
    spent: number;
    saved: number;
    allowanceLeft: number;
  };
  completedChallenges?: number;
}

interface FinancialIQMeterProps {
  data: FinancialData;
}

export default function FinancialIQMeter({ data }: FinancialIQMeterProps) {
  const calculateFinancialIQ = () => {
    let score = 0;
    
    // +30 points if savings are greater than spending
    if (data.weeklyProgress.saved > data.weeklyProgress.spent) {
      score += 30;
    }
    
    // +20 points for each completed savings goal
    const completedGoals = data.savingsGoals?.filter(goal => 
      goal.completed || goal.currentAmount >= goal.targetAmount
    ).length || 0;
    score += completedGoals * 20;
    
    // +10 points for each successful challenge completed
    score += (data.completedChallenges || 0) * 10;
    
    // -15 points if overspending occurs (spending > 80% of allowance)
    const spendingPercentage = (data.weeklyProgress.spent / data.weeklyAllowance) * 100;
    if (spendingPercentage > 80) {
      score -= 15;
    }
    
    // Cap the score between 0 and 100
    return Math.max(0, Math.min(100, score));
  };

  const iqScore = calculateFinancialIQ();
  
  // Determine color based on score
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 dark:text-green-400";
    if (score >= 60) return "text-yellow-600 dark:text-yellow-400";
    if (score >= 40) return "text-orange-600 dark:text-orange-400";
    return "text-red-600 dark:text-red-400";
  };

  const getProgressColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    if (score >= 40) return "bg-orange-500";
    return "bg-red-500";
  };

  return (
    <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
      background: 'rgba(255, 255, 255, 0.95)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: '#1B263B',
      backdropFilter: 'blur(16px)'
    }}>
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          {/* Icon */}
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E8F4F8' }}>
            <Brain className="h-6 w-6" style={{ color: '#00B5A5' }} />
          </div>
          
          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-purple-800 dark:text-purple-200">
                ذكاءك المالي
              </h3>
              <div className="text-lg font-bold dark:text-orange-400 text-[#2a2c37]">
                {iqScore} / 100
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="space-y-1">
              <Progress 
                value={iqScore} 
                className="h-2"
                style={{
                  // Custom color for the progress bar
                  '--progress-background': getProgressColor(iqScore)
                } as React.CSSProperties}
              />
              
              {/* Score interpretation */}
              <div className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-purple-500" />
                <span className="text-xs text-purple-600 dark:text-purple-400">
                  {iqScore >= 80 && "عبقري مالي! 🌟"}
                  {iqScore >= 60 && iqScore < 80 && "ممتاز جداً! 👏"}
                  {iqScore >= 40 && iqScore < 60 && "جيد، واصل! 💪"}
                  {iqScore < 40 && "نحتاج للتحسن! 📈"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}