import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Layout from "@/components/Layout";
import { useTheme } from "@/components/ThemeProvider";
import { useBalance } from "@/hooks/useBalance";
import { 
  Languages,
  Moon, 
  Sun, 
  Send, 
  HandCoins, 
  QrCode, 
  Plus,
  Bot,
  Coffee,
  ArrowDown,
  Gamepad2,
  TrendingUp,
  Baby,
  Wallet,
  Target,
  BookOpen,
  Star,
  ArrowUpRight,
  BarChart3,
  PieChart,
  LineChart,
  Award,
  Shield,
  Heart,
  ChevronDown,
  ChevronUp,
  Calculator,
  Users
} from "lucide-react";
import { formatCurrency, formatCurrencyWithSymbol } from "@/lib/utils";
import alinmaLogo from "@assets/Alinma-Bank-Symbol_1753647507673.png";
import { useLocation } from "wouter";
import CentralChatAssistant from "@/components/CentralChatAssistant";
import RiyalSymbol from "@/components/RiyalSymbol";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const { isArabic } = useLanguage();
  const [isEmotionalTipsExpanded, setIsEmotionalTipsExpanded] = useState(false);
  const [isTransactionsExpanded, setIsTransactionsExpanded] = useState(false);
  const [isEducationExpanded, setIsEducationExpanded] = useState(false);
  const [isSavingsExpanded, setIsSavingsExpanded] = useState(false);
  const [, setLocation] = useLocation();
  const { user, balance, isLoading: isBalanceLoading, rawDashboardData } = useBalance();

  const dashboardData = rawDashboardData || {};
  const recentTransactions = dashboardData.recentTransactions || [];
  const savingsGoals = dashboardData.savingsGoals || [];
  const achievements = dashboardData.achievements || [];

  const { data: insights, isLoading: isInsightsLoading } = useQuery({
    queryKey: ["/api/insights"],
    enabled: !!user && !isBalanceLoading
  });

  const quickStats = [
    { title: "المصروفات الشهرية", value: "1,250", change: "+5%", icon: TrendingUp, color: "from-red-500 to-red-600" },
    { title: "الادخار", value: "250", change: "+15%", icon: Wallet, color: "from-green-500 to-green-600" },
    { title: "الدخل", value: "2,800", change: "+12%", icon: ArrowUpRight, color: "from-blue-500 to-blue-600" }
  ];

  if (isBalanceLoading) {
    return (
      <Layout 
        showTopBar={true} 
        topBarTitle={isArabic ? "الرئيسية" : "Home"} 
        topBarVariant="gradient"
      >
        <div className="p-6 space-y-6">
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
            <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout 
      showTopBar={true} 
      topBarTitle={isArabic ? "الرئيسية" : "Home"} 
      topBarVariant="gradient"
    >
      <div style={{ background: '#FFFFFF', minHeight: '100vh' }}>
        {/* Header - Clean Professional Dark Cyan */}
        <div className="relative bg-gradient-to-br from-cyan-600 via-slate-700 to-gray-800 text-white px-6 py-8 rounded-b-[2rem]">
          <div className="relative z-10">
            {/* Welcome Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-xl font-bold mb-1">
                  مرحباً، {(user as any)?.firstName || "مستخدم نمو"}
                </h1>
                <p className="text-white/80 text-sm">منصة التعليم المالي من بنك الإنماء</p>
              </div>
              <img 
                src={alinmaLogo} 
                alt="Alinma Bank" 
                className="w-12 h-12 object-contain"
              />
            </div>

            {/* Balance Card */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20">
              <div className="text-center">
                <p className="text-white/70 text-sm mb-2">محفظة البالغين</p>
                <div className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
                  {formatCurrencyWithSymbol(parseFloat(balance || "1500"), "lg")}
                </div>
                <div className="flex items-center justify-center text-sm">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span className="text-sm opacity-90">+٢٥٪ نمو هذا الشهر</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              <Button
                variant="ghost"
                onClick={() => setLocation('/wallet')}
                className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 h-auto flex-col text-white hover:bg-white/25 transition-all duration-200 shadow-lg"
              >
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                  <Plus className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium">شحن</span>
              </Button>
              <Button
                variant="ghost"
                onClick={() => setLocation('/transfer')}
                className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 h-auto flex-col text-white hover:bg-white/25 transition-all duration-200 shadow-lg"
              >
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                  <Send className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium">تحويل</span>
              </Button>
              <Button
                variant="ghost"
                onClick={() => setLocation('/calculator')}
                className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 h-auto flex-col text-white hover:bg-white/25 transition-all duration-200 shadow-lg"
              >
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                  <Calculator className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium">حاسبة الادخار</span>
              </Button>
            </div>
            
            {/* Children's Wallets Section */}
            <div className="mt-6">
              <div className="text-center mb-4">
                <h3 className="text-white text-lg font-semibold mb-2">محافظ الأطفال</h3>
                <p className="text-white/80 text-sm">إدارة محفظة الأطفال المشتركة</p>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mb-4">
                {/* Child Wallet 1 */}
                <Button
                  variant="ghost"
                  onClick={() => setLocation('/children')}
                  className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl p-4 h-auto text-white hover:from-blue-500/30 hover:to-purple-500/30 shadow-lg transition-all duration-200 border border-white/10"
                >
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Baby className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-sm">محفظة سارة</div>
                      <div className="text-xs opacity-80 flex items-center justify-center gap-1">
                        150 <RiyalSymbol size="sm" />
                      </div>
                    </div>
                  </div>
                </Button>

                {/* Add New Child Wallet */}
                <Button
                  variant="ghost"
                  onClick={() => setLocation('/child-linking')}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 h-auto text-white hover:bg-white/20 shadow-lg transition-all duration-200 border-2 border-dashed border-white/30"
                >
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Plus className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-sm">إضافة طفل</div>
                      <div className="text-xs opacity-80">محفظة جديدة</div>
                    </div>
                  </div>
                </Button>
              </div>
              
              {/* Parental Oversight Button */}
              <Button
                variant="ghost"
                onClick={() => setLocation('/parental-oversight')}
                className="w-full bg-white/10 backdrop-blur-sm rounded-2xl p-3 text-white hover:bg-white/20 shadow-lg transition-all duration-200 border border-white/20"
              >
                <div className="flex items-center justify-center space-x-2 space-x-reverse">
                  <Shield className="w-5 h-5" />
                  <span className="font-medium text-sm">الإشراف الأبوي والتقارير</span>
                </div>
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="px-6 py-6 -mt-6 relative z-10">
          <div className="grid grid-cols-3 gap-4">
            {quickStats.map((stat, index) => (
              <Card key={index} className="bg-white/60 backdrop-blur-lg border-0 shadow-lg">
                <CardContent className="p-4 text-center">
                  <div className={`w-8 h-8 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                    <stat.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-lg font-bold text-gray-800 flex items-center justify-center gap-1">
                    {stat.value} <RiyalSymbol size="sm" />
                  </div>
                  <div className="text-xs text-gray-600">{stat.title}</div>
                  <div className="text-xs text-green-600 font-medium">{stat.change}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Assistant positioned in bottom-right corner */}
        <CentralChatAssistant />
      </div>
    </Layout>
  );
}