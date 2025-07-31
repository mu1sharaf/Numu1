import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Layout from "@/components/Layout";
import { useBalance } from "@/hooks/useBalance";
import { 
  Send, 
  Plus,
  TrendingUp,
  Wallet,
  Target,
  Star,
  Calculator,
  Coins,
  Trophy,
  Gift,
  ChevronDown,
  ChevronUp,
  Gamepad2
} from "lucide-react";
import RiyalSymbol from "@/components/RiyalSymbol";
import FinancialIQMeter from "@/components/FinancialIQMeter";
import { useLocation } from "wouter";

export default function ChildrenMode() {
  const [isEmotionalTipsExpanded, setIsEmotionalTipsExpanded] = useState(false);
  const [isTransactionsExpanded, setIsTransactionsExpanded] = useState(false);
  const [isEducationExpanded, setIsEducationExpanded] = useState(false);
  const [isSavingsExpanded, setIsSavingsExpanded] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    weeklyProgress: false,
    savingsGoals: false,
    achievements: false
  });
  const [, setLocation] = useLocation();
  const { user, isLoading: isBalanceLoading } = useBalance();
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ["/api/children/dashboard"],
    refetchInterval: 5000,
  });

  const { data: weeklyProgressData } = useQuery({
    queryKey: ["/api/children/weekly-progress"],
    enabled: !!user,
  });

  if (isLoading || isBalanceLoading) {
    return (
      <Layout 
        showTopBar={true} 
        topBarTitle="محفظة الأطفال" 
        topBarVariant="transparent"
      >
        <div className="p-3 space-y-3">
          <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
          <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
          <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        </div>
      </Layout>
    );
  }

  const childData: any = dashboardData || {
    balance: 200,
    weeklyAllowance: 50,
    savingsGoals: [],
    achievements: [],
    points: 170,
    streak: 5,
    completedLessons: 0,
    completedChallenges: 2
  };

  const weeklyProgress: any = weeklyProgressData || {
    spent: 15,
    saved: 25,
    earned: 40,
    allowanceLeft: 35
  };

  // Prepare data for Financial IQ Meter
  const financialIQData = {
    balance: childData.balance || 200,
    weeklyAllowance: childData.weeklyAllowance || 50,
    savingsGoals: childData.savingsGoals || [],
    weeklyProgress: {
      spent: weeklyProgress.spent || 15,
      saved: weeklyProgress.saved || 25,
      allowanceLeft: weeklyProgress.allowanceLeft || 35
    },
    completedChallenges: childData.completedChallenges || 2
  };

  const badges = [
    { name: "مدخر مميز", icon: Wallet, color: "bg-blue-500", earned: true },
    { name: "قارئ نشيط", icon: Target, color: "bg-green-500", earned: true },
    { name: "هدف محقق", icon: Target, color: "bg-yellow-500", earned: false },
    { name: "نجمة ذهبية", icon: Star, color: "bg-purple-500", earned: false },
  ];

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev]
    }));
  };

  return (
    <Layout 
      showTopBar={true} 
      topBarTitle="محفظة الأطفال" 
      topBarVariant="transparent"
    >
      <div className="min-h-screen transition-all duration-300" style={{
        background: '#FFFFFF',
        position: 'relative',
        fontFamily: 'Tajawal, sans-serif'
      }}>
        <div className="container mx-auto px-3 py-2 space-y-3 max-w-md">
        
          {/* Welcome Header - Floating Glass Effect */}
          <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            fontFamily: 'Tajawal, sans-serif',
            color: '#1B263B',
            backdropFilter: 'blur(16px)'
          }}>
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-base font-bold mb-1">
                    أهلاً {(user as any)?.firstName || "صغيري"}! 👋
                  </h1>
                  <p className="text-sm opacity-90">
                    محفظتي الذكية للأطفال
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-base font-bold">{childData.points} نقطة</div>
                  <div className="text-sm opacity-90">{childData.streak} يوم متتالي</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Financial IQ Meter - Near Top of Dashboard */}
          <FinancialIQMeter data={financialIQData} />

          {/* Balance Card - Floating Glass Effect */}
          <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            fontFamily: 'Tajawal, sans-serif',
            color: '#1B263B',
            backdropFilter: 'blur(16px)'
          }}>
            <CardContent className="p-3">
              <div className="text-center">
                <Coins className="h-6 w-6 mx-auto mb-2" />
                <div className="text-xl font-bold mb-1 flex items-center justify-center gap-1">
                  {childData.balance.toFixed(2)} <RiyalSymbol size="md" />
                </div>
                <p className="text-sm opacity-90">رصيدي الحالي</p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons - Compact */}
          <div className="grid grid-cols-2 gap-2">
            <Button 
              size="sm"
              onClick={() => setLocation('/children/piggy-bank')}
              className="h-10 bg-gradient-to-r from-purple-500 to-pink-500 dark:from-purple-600 dark:to-pink-600 hover:from-purple-600 hover:to-pink-600 dark:hover:from-purple-700 dark:hover:to-pink-700 text-white font-bold text-sm"
            >
              <Wallet className="h-4 w-4 ml-1" />
              أضف لحصالتي
            </Button>
            <Button 
              size="sm"
              onClick={() => setLocation('/children/calculator')}
              className="h-10 bg-gradient-to-r from-indigo-500 to-blue-500 dark:from-indigo-600 dark:to-blue-600 hover:from-indigo-600 hover:to-blue-600 dark:hover:from-indigo-700 dark:hover:to-blue-700 text-white font-bold text-sm"
            >
              <Calculator className="h-4 w-4 ml-1" />
              حاسبة الادخار
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}