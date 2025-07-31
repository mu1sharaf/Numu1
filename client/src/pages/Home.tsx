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
  TrendingDown,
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



          </div>
        </div>

        {/* Financial Stats - Matching the design */}
        <div className="px-6 py-6 -mt-6 relative z-10">
          <div className="grid grid-cols-3 gap-4">
            {/* الدخل */}
            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <ArrowUpRight className="w-6 h-6 text-white" />
                </div>
                <div className="text-lg font-bold text-gray-800 flex items-center justify-center gap-1 mb-1">
                  2,800 <RiyalSymbol size="sm" />
                </div>
                <div className="text-xs text-gray-600 mb-1">الدخل</div>
                <div className="text-xs text-green-600 font-medium">12%+</div>
              </CardContent>
            </Card>

            {/* الادخار */}
            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Wallet className="w-6 h-6 text-white" />
                </div>
                <div className="text-lg font-bold text-gray-800 flex items-center justify-center gap-1 mb-1">
                  250 <RiyalSymbol size="sm" />
                </div>
                <div className="text-xs text-gray-600 mb-1">الادخار</div>
                <div className="text-xs text-green-600 font-medium">15%+</div>
              </CardContent>
            </Card>

            {/* المصروفات */}
            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <TrendingDown className="w-6 h-6 text-white" />
                </div>
                <div className="text-lg font-bold text-gray-800 flex items-center justify-center gap-1 mb-1">
                  1,250 <RiyalSymbol size="sm" />
                </div>
                <div className="text-xs text-gray-600 mb-1">المصروفات</div>
                <div className="text-xs text-gray-600 mb-1">الشهرية</div>
                <div className="text-xs text-red-600 font-medium">5%+</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI Assistant Buttons - Golden Design */}
        <div className="px-6 pb-6">
          <div className="space-y-3">
            <Button 
              onClick={() => setLocation('/ai-assistant')}
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-bold py-4 rounded-2xl shadow-lg transition-all duration-200"
            >
              <Bot className="w-5 h-5 mr-2" />
              المساعد المالي
            </Button>
            <Button 
              onClick={() => setLocation('/smart-assistant')}
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-bold py-4 rounded-2xl shadow-lg transition-all duration-200"
            >
              <Users className="w-5 h-5 mr-2" />
              المساعد الذكي
            </Button>
          </div>
        </div>

        {/* AI Assistant positioned in bottom-right corner */}
        <CentralChatAssistant />
      </div>
    </Layout>
  );
}