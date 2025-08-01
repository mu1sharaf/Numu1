import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import ChildrenLayout from "@/components/ChildrenLayout";
import { useLanguage } from "@/components/LanguageProvider";
import { useBalance } from "@/hooks/useBalance";
import VoiceAssistantButton from "@/components/VoiceAssistantButton";
import VoiceStopButton from "@/components/VoiceStopButton";
import { voiceExplanations, getTipOfTheDay } from "@/data/voiceExplanations";
import { useAutoVoice } from "@/hooks/useAutoVoice";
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
  Gamepad2,
  ClipboardCheck
} from "lucide-react";
import RiyalSymbol from "@/components/RiyalSymbol";
import FinancialIQMeter from "@/components/FinancialIQMeter";
import InvestmentSimulator from "@/components/InvestmentSimulator";
import MyInvestments from "@/components/MyInvestments";
import { useLocation } from "wouter";

export default function ChildrenMode() {
  const { t, formatCurrency, formatNumber } = useLanguage();
  const [isEmotionalTipsExpanded, setIsEmotionalTipsExpanded] = useState(false);
  const [isTransactionsExpanded, setIsTransactionsExpanded] = useState(false);
  const [isEducationExpanded, setIsEducationExpanded] = useState(false);
  const [isSavingsExpanded, setIsSavingsExpanded] = useState(false);

  // Auto-voice welcome message for children's dashboard
  useAutoVoice({
    message: "أهلاً وسهلاً! مرحباً بك في محفظتك الخاصة! اليوم لديك فرصة رائعة لتتعلم عن النقود والتوفير. هل تريد أن نبدأ بمراجعة رصيدك؟",
    delay: 2000,
    enabled: true
  });
  const [expandedSections, setExpandedSections] = useState({
    weeklyProgress: false,
    savingsGoals: false,
    achievements: false,
    parentalTasks: false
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

  const { data: parentalTasks = [] } = useQuery<any[]>({
    queryKey: ["/api/parental-tasks/child"],
    enabled: !!user,
  });

  if (isLoading || isBalanceLoading) {
    return (
      <ChildrenLayout>
        <div className="p-3 space-y-3">
          <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
          <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
          <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        </div>
      </ChildrenLayout>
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

        {/* Balance Card - Simple Design */}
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
              <div className="flex items-center justify-center gap-2 mb-2">
                <Coins className="h-6 w-6" />
                <VoiceAssistantButton 
                  text={voiceExplanations.saving.detailed}
                  size="sm"
                />
              </div>
              <div className="text-xl font-bold mb-1 flex items-center justify-center gap-2">
                <RiyalSymbol size="lg" color="dark" />
                {childData.balance.toFixed(2)}
              </div>
              <p className="text-sm opacity-90">رصيدي الحالي</p>
            </div>
          </CardContent>
        </Card>

        {/* Daily Tip Card */}
        <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          border: '1px solid rgba(59, 130, 246, 0.2)',
          fontFamily: 'Tajawal, sans-serif',
          color: '#1B263B',
          backdropFilter: 'blur(16px)'
        }}>
          <CardContent className="p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <h3 className="font-bold text-sm">نصيحة اليوم</h3>
              </div>
              <VoiceAssistantButton 
                text={getTipOfTheDay()}
                size="sm"
              />
            </div>
            <p className="text-sm opacity-90 leading-relaxed">
              {getTipOfTheDay()}
            </p>
          </CardContent>
        </Card>

        {/* Investment Simulator */}
        <InvestmentSimulator />

        {/* My Investments Portfolio */}
        <MyInvestments />

        {/* Weekly Progress - Compact Collapsible */}
        <Card>
          <CardHeader 
            className="pb-2 cursor-pointer"
            onClick={() => toggleSection('weeklyProgress')}
          >
            <CardTitle className="flex items-center justify-between text-base">
              <div className="flex items-center gap-2">
                <Gamepad2 className="h-4 w-4 text-purple-500" />
                تقدمي هذا الأسبوع
                <VoiceAssistantButton 
                  text={voiceExplanations.budget.detailed}
                  size="sm"
                />
              </div>
              <div className="flex items-center">
                {expandedSections.weeklyProgress ? 
                  <ChevronUp className="h-4 w-4" /> : 
                  <ChevronDown className="h-4 w-4" />
                }
              </div>
            </CardTitle>
          </CardHeader>
          {expandedSections.weeklyProgress && (
            <CardContent className="space-y-2 pt-0">
              <div className="grid grid-cols-2 gap-2">
                <div className="text-center p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-base font-bold text-red-600">{weeklyProgress.spent}</div>
                    <VoiceAssistantButton 
                      text={voiceExplanations.spending.simple}
                      size="sm"
                    />
                  </div>
                  <div className="text-xs">صرفت</div>
                </div>
                <div className="text-center p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-base font-bold text-green-600">{weeklyProgress.saved}</div>
                    <VoiceAssistantButton 
                      text={voiceExplanations.saving.simple}
                      size="sm"
                    />
                  </div>
                  <div className="text-xs">وفرت</div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>باقي من المصروف الأسبوعي</span>
                  <span className="flex items-center gap-1">{weeklyProgress.allowanceLeft} <RiyalSymbol size="sm" /></span>
                </div>
                <Progress 
                  value={(weeklyProgress.allowanceLeft / childData.weeklyAllowance) * 100} 
                  className="h-2"
                />
              </div>
            </CardContent>
          )}
        </Card>

        {/* Parental Tasks - Compact Collapsible */}
        <Card>
          <CardHeader 
            className="pb-2 cursor-pointer"
            onClick={() => toggleSection('parentalTasks')}
          >
            <CardTitle className="flex items-center justify-between text-base">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-orange-500" />
                مهامي التحفيزية
                {parentalTasks.length > 0 && (
                  <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 text-xs">
                    {parentalTasks.filter((task: any) => !task.isCompleted).length}
                  </Badge>
                )}
              </div>
              <div className="flex items-center">
                {expandedSections.parentalTasks ? 
                  <ChevronUp className="h-4 w-4" /> : 
                  <ChevronDown className="h-4 w-4" />
                }
              </div>
            </CardTitle>
          </CardHeader>
          {expandedSections.parentalTasks && (
            <CardContent className="space-y-2 pt-0">
              {parentalTasks.length === 0 ? (
                <div className="text-center py-4 text-gray-500 dark:text-gray-400">
                  <ClipboardCheck className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">لا توجد مهام جديدة</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {parentalTasks.slice(0, 3).map((task: any) => (
                    <div key={task.id} className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg">{task.emoji}</span>
                            <h4 className="font-bold text-sm">{task.titleAr}</h4>
                            {task.isCompleted && (
                              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs">
                                مكتملة
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                            {task.descriptionAr}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="text-xs text-orange-600 dark:text-orange-400">
                              المكافأة: {task.rewardAmount} ريال
                            </div>
                            {task.requiredCount > 1 && (
                              <div className="text-xs text-gray-500">
                                {task.currentCount || 0}/{task.requiredCount}
                              </div>
                            )}
                          </div>
                          {task.requiredCount > 1 && (
                            <Progress 
                              value={((task.currentCount || 0) / task.requiredCount) * 100} 
                              className="h-1 mt-1"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {parentalTasks.length > 3 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setLocation('/children-tasks')}
                      className="w-full mt-2 text-xs"
                    >
                      عرض جميع المهام ({parentalTasks.length})
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          )}
        </Card>

        {/* Savings Goals - Compact Collapsible */}
        <Card>
          <CardHeader 
            className="pb-2 cursor-pointer"
            onClick={() => toggleSection('savingsGoals')}
          >
            <CardTitle className="flex items-center justify-between text-base">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-blue-500" />
                أهدافي للادخار
                <VoiceAssistantButton 
                  text={voiceExplanations.goals.detailed}
                  size="sm"
                />
              </div>
              <div className="flex items-center">
                {expandedSections.savingsGoals ? 
                  <ChevronUp className="h-4 w-4" /> : 
                  <ChevronDown className="h-4 w-4" />
                }
              </div>
            </CardTitle>
          </CardHeader>
          {expandedSections.savingsGoals && (
            <CardContent className="pt-0">
              <div className="grid gap-2">
                {childData.savingsGoals?.length > 0 ? (
                  childData.savingsGoals.map((goal: any) => (
                    <div 
                      key={goal.id}
                      className={`p-2 rounded-lg border cursor-pointer transition-all ${
                        selectedGoal === goal.id 
                          ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' 
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                      onClick={() => setSelectedGoal(selectedGoal === goal.id ? null : goal.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <div className="text-sm">{goal.icon || "🎁"}</div>
                          <div>
                            <div className="font-bold text-xs">{goal.title}</div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              <span className="flex items-center gap-1">{parseFloat(goal.currentAmount || 0).toFixed(2)} / {parseFloat(goal.targetAmount || 0).toFixed(2)} <RiyalSymbol size="sm" /></span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-bold text-purple-600">
                            {Math.round((parseFloat(goal.currentAmount || 0) / parseFloat(goal.targetAmount || 1)) * 100)}%
                          </div>
                        </div>
                      </div>
                      <Progress 
                        value={(parseFloat(goal.currentAmount || 0) / parseFloat(goal.targetAmount || 1)) * 100} 
                        className="mt-1 h-1"
                      />
                    </div>
                  ))
                ) : (
                  <div className="text-center py-3">
                    <Gift className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-xs text-gray-500">ابدأ في وضع أهداف للادخار!</p>
                  </div>
                )}
              </div>
            </CardContent>
          )}
        </Card>

        {/* Achievement Badges - Compact Collapsible */}
        <Card>
          <CardHeader 
            className="pb-2 cursor-pointer"
            onClick={() => toggleSection('achievements')}
          >
            <CardTitle className="flex items-center justify-between text-base">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-yellow-500" />
                شاراتي المكتسبة
              </div>
              <div className="flex items-center">
                {expandedSections.achievements ? 
                  <ChevronUp className="h-4 w-4" /> : 
                  <ChevronDown className="h-4 w-4" />
                }
              </div>
            </CardTitle>
          </CardHeader>
          {expandedSections.achievements && (
            <CardContent className="pt-0">
              <div className="grid grid-cols-2 gap-2">
                {badges.map((badge, index) => (
                  <div
                    key={index}
                    className={`p-2 rounded-lg text-center transition-all ${
                      badge.earned 
                        ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30' 
                        : 'bg-gray-100 dark:bg-gray-800 opacity-50'
                    }`}
                  >
                    <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${badge.color} ${badge.earned ? '' : 'grayscale'} mb-1`}>
                      <badge.icon className="h-4 w-4 text-white" />
                    </div>
                    <div className={`text-xs font-medium ${badge.earned ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>
                      {badge.name}
                    </div>
                    {badge.earned && (
                      <Badge className="mt-1 bg-green-500 text-white text-xs py-0 px-1 h-4">
                        مكتسبة!
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          )}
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
  );
}