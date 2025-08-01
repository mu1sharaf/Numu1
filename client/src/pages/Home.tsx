import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Layout from "@/components/Layout";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageProvider";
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
import alinmaLogo from "@assets/Untitled design (1)_1754045968241.png";
import { useLocation } from "wouter";
import CentralChatAssistant from "@/components/CentralChatAssistant";
import RiyalSymbol from "@/components/RiyalSymbol";
import LanguageToggle from "@/components/LanguageToggle";
import GlobalComparisonWidget from "@/components/GlobalComparisonWidget";



export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const { t, formatCurrency, formatNumber } = useLanguage();
  const [isEmotionalTipsExpanded, setIsEmotionalTipsExpanded] = useState(false);
  const [isTransactionsExpanded, setIsTransactionsExpanded] = useState(false);
  const [isEducationExpanded, setIsEducationExpanded] = useState(false);
  const [isSavingsExpanded, setIsSavingsExpanded] = useState(false);
  const [, setLocation] = useLocation();
  const { user, balance, isLoading: isBalanceLoading, rawDashboardData } = useBalance();
  
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000, // Refetch every 5 seconds to keep balance updated
  });

  const { data: insights } = useQuery({
    queryKey: ["/api/insights"],
  });

  const { data: childWeeklyProgress } = useQuery({
    queryKey: ["/api/children/weekly-progress"],
  });

  if (isLoading || isBalanceLoading) {
    return (
      <Layout>
        <div className="p-6 space-y-4" style={{ backgroundColor: '#FFFFFF' }}>
          <div className="h-48 rounded-3xl animate-pulse" style={{ backgroundColor: '#E5E0D8' }} />
          <div className="h-32 rounded-2xl animate-pulse" style={{ backgroundColor: '#E5E0D8' }} />
          <div className="h-32 rounded-2xl animate-pulse" style={{ backgroundColor: '#E5E0D8' }} />
        </div>
      </Layout>
    );
  }

  const dashboardUser = (dashboardData as any)?.user || user;
  const recentTransactions = (dashboardData as any)?.recentTransactions || [];
  const savingsGoals = (dashboardData as any)?.savingsGoals || [];
  const categorySpending = (dashboardData as any)?.categorySpending || [];
  const userAchievements = (dashboardData as any)?.userAchievements || [];
  const aiInsights = (insights as any[]) || [];

  return (
    <Layout>
      <LanguageToggle />
      <div style={{ background: '#FFFFFF', minHeight: '100vh' }}>
      {/* Header - Clean Professional Dark Cyan */}
      <header className="text-white p-6 rounded-b-3xl relative overflow-hidden" style={{
        background: '#00B5A5',
        boxShadow: '0 4px 20px rgba(0, 181, 165, 0.2)'
      }}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5 bg-[#CBBD93] text-[#FFF5B8]">
          <div className="absolute top-4 right-4 w-24 h-24 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-8 left-8 w-16 h-16 border border-white/20 rounded-full"></div>
        </div>
        
        <div className="relative z-10 text-white">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="w-12 h-12 bg-white rounded-xl p-1.5 shadow-lg">
                <img 
                  src={alinmaLogo} 
                  alt="بنك الانماء" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm opacity-90">{t("home.title")},</p>
                <p className="font-bold text-lg">
                  {dashboardUser?.firstName && dashboardUser?.lastName 
                    ? `${dashboardUser.firstName} ${dashboardUser.lastName}` 
                    : t("common.demo")
                  }
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <LanguageToggle />
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="w-11 h-11 bg-white/15 backdrop-blur-sm rounded-xl text-white hover:bg-white/25 transition-all duration-200"
              >
                {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </Button>
            </div>
          </div>
          
          {/* Professional Adult Credit Card */}
          <div className="relative mx-auto mb-6" style={{
            width: '340px', // 3.37 inch converted to pixels
            height: '214px', // 2.125 inch converted to pixels
            perspective: '1000px'
          }}>
            <div className="relative w-full h-full transition-transform duration-700 transform-style-preserve-3d hover:rotateY-180 cursor-pointer group">
              {/* Front of Card */}
              <div className="absolute inset-0 w-full h-full backface-hidden" style={{
                background: 'linear-gradient(135deg, #00B5A5 0%, #14B8A6 50%, #0F766E 100%)',
                borderRadius: '16px', // Standard credit card corner radius
                boxShadow: '0 8px 32px rgba(0, 181, 165, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)',
                border: '2px solid rgba(255, 255, 255, 0.15)'
              }}>
                <div className="absolute inset-0 p-6 text-white flex flex-col justify-between">
                  {/* Top Row - Bank Name and Payment Network */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg p-1.5 shadow-md">
                        <img 
                          src={alinmaLogo} 
                          alt="نمو" 
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">بنك نمو</div>
                        <div className="text-xs opacity-80">NUMU BANK</div>
                      </div>
                    </div>
                    <div className="bg-white/20 rounded-lg p-2 backdrop-blur-sm">
                      <div className="w-12 h-8 bg-white rounded-sm flex items-center justify-center">
                        <span className="text-teal-600 text-xs font-bold">مدى</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle - Chip and Account Type */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-14 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center shadow-lg">
                        <div className="w-10 h-7 bg-black/20 rounded-sm grid grid-cols-2 gap-px p-1">
                          <div className="bg-yellow-300 rounded-sm"></div>
                          <div className="bg-yellow-300 rounded-sm"></div>
                          <div className="bg-yellow-300 rounded-sm"></div>
                          <div className="bg-yellow-300 rounded-sm"></div>
                        </div>
                      </div>
                      <div className="text-sm opacity-80 bg-white/10 px-3 py-1 rounded-full">
                        حساب جاري
                      </div>
                    </div>
                    
                    {/* Card Number */}
                    <div className="font-mono text-xl tracking-widest">
                      4521 **** **** 1234
                    </div>
                  </div>

                  {/* Bottom Row - Cardholder and Expiry */}
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-xs opacity-70 mb-1">اسم حامل البطاقة</div>
                      <div className="text-sm font-semibold">
                        {dashboardUser?.firstName && dashboardUser?.lastName 
                          ? `${dashboardUser.firstName} ${dashboardUser.lastName}`.toUpperCase()
                          : 'عميل تجريبي'
                        }
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs opacity-70 mb-1">تاريخ الانتهاء</div>
                      <div className="text-sm font-mono">12/28</div>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-12 translate-x-12"></div>
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-6 -translate-x-6"></div>
              </div>

              {/* Back of Card */}
              <div className="absolute inset-0 w-full h-full backface-hidden" style={{
                background: 'linear-gradient(135deg, #0F766E 0%, #134E4A 50%, #064E3B 100%)',
                borderRadius: '16px',
                boxShadow: '0 8px 32px rgba(0, 181, 165, 0.4)',
                transform: 'rotateY(180deg)'
              }}>
                <div className="absolute inset-0 p-6 text-white flex flex-col justify-between">
                  {/* Magnetic Strip */}
                  <div className="bg-black h-12 w-full rounded-lg mt-6"></div>

                  {/* Balance and Account Info */}
                  <div className="space-y-4">
                    <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                      <div className="text-xs opacity-80 mb-2">الرصيد المتاح</div>
                      <div className="flex items-center gap-2 text-3xl font-bold">
                        <RiyalSymbol size="xl" color="white" className="opacity-90" />
                        <span>{parseFloat(balance || "1500").toLocaleString('en-US')}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-white/10 p-3 rounded-lg text-center">
                        <div className="opacity-80">نوع الحساب</div>
                        <div className="font-bold text-sm">{t("walletType.adult")}</div>
                      </div>
                      <div className="bg-white/10 p-3 rounded-lg text-center">
                        <div className="opacity-80">رقم العضوية</div>
                        <div className="font-bold text-sm">45210001</div>
                      </div>
                    </div>
                  </div>

                  {/* Support and Security */}
                  <div className="text-xs text-center opacity-70 space-y-1">
                    <div>للدعم الفني: 8001160000</div>
                    <div>www.numubank.com | نمو للخدمات المصرفية</div>
                    <div className="text-xs opacity-50">معتمد من البنك المركزي السعودي</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-3 gap-3">
            <Button
              variant="ghost"
              onClick={() => setLocation('/wallet')}
              className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 h-auto flex-col text-white hover:bg-white/25 transition-all duration-200 shadow-lg"
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                <Plus className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">{t("home.topUp")}</span>
            </Button>
            <Button
              variant="ghost"
              onClick={() => setLocation('/transfer')}
              className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 h-auto flex-col text-white hover:bg-white/25 transition-all duration-200 shadow-lg"
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                <Send className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">{t("home.transfer")}</span>
            </Button>
            <Button
              variant="ghost"
              onClick={() => setLocation('/calculator')}
              className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 h-auto flex-col text-white hover:bg-white/25 transition-all duration-200 shadow-lg"
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                <Calculator className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">{t("home.savingsCalculator")}</span>
            </Button>
          </div>
          
          {/* Children's Wallets Section */}
          <div className="mt-6">
            <div className="text-center mb-4">
              <h3 className="text-white text-lg font-semibold mb-2">{t("home.childrenWallets")}</h3>
              <p className="text-white/80 text-sm">{t("home.parentalOversight")}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              {/* Child Access */}
              <Button
                variant="ghost"
                onClick={() => setLocation('/children')}
                className="bg-gradient-to-br from-green-400/20 to-emerald-500/20 backdrop-blur-sm rounded-2xl p-5 h-auto text-white hover:from-green-400/30 hover:to-emerald-500/30 shadow-lg transition-all duration-200 border border-white/10"
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-xl">
                    <Baby className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-sm mb-2">وضع الأطفال</div>
                    <div className="text-xs opacity-80">محفظة أحمد المستقلة</div>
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
                    <div className="font-medium text-sm">{t("home.addChild")}</div>
                    <div className="text-xs opacity-80">{t("home.newWallet")}</div>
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
                <span className="font-medium text-sm">{t("home.parentalOversight")} - {t("home.viewReports")}</span>
              </div>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content with Clean White Background */}
      <div className="p-6 space-y-6" style={{ background: '#FFFFFF' }}>
        {/* Global Comparison Widget */}
        <GlobalComparisonWidget 
          childAge={12}
          childWeeklySavings={(childWeeklyProgress as any)?.saved || 25}
          childWeeklySpending={(childWeeklyProgress as any)?.spent || 15}
        />

        {/* AI Insights with Modern Card Design */}
        {aiInsights.length > 0 && (
          <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 border-0 shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-800 dark:text-white">مساعد نمو الذكي</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">نصائح شخصية لك</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 rounded-2xl backdrop-blur-sm"
                >
                  عرض الكل
                </Button>
              </div>
              <div className="bg-white/50 dark:bg-gray-800/50 rounded-2xl p-4 backdrop-blur-sm">
                <p className="text-base leading-relaxed text-gray-700 dark:text-gray-200">
                  {(aiInsights[0] as any)?.messageAr || (aiInsights[0] as any)?.message}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Emotional Control Tips */}
        <Card className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border border-orange-200 dark:border-orange-800 shadow-lg">
          <CardContent className="p-6 bg-[#0000000a]">
            <Button
              variant="ghost"
              onClick={() => setIsEmotionalTipsExpanded(!isEmotionalTipsExpanded)}
              className="w-full p-0 h-auto hover:bg-transparent"
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-orange-100 dark:bg-orange-800 rounded-xl flex items-center justify-center ml-3">
                    <Heart className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="text-right">
                    <h3 className="font-bold text-lg dark:text-orange-100 text-[#000000]">تحكم في مشاعرك المالية</h3>
                    <p className="text-sm dark:text-orange-300 text-[#595959]">نصائح للتحكم في العواطف والتسرع</p>
                  </div>
                </div>
                <div className="text-orange-600 dark:text-orange-400">
                  {isEmotionalTipsExpanded ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </div>
            </Button>
            
            {isEmotionalTipsExpanded && (
              <div className="space-y-4 mt-4 pt-4 border-t border-orange-200 dark:border-orange-700">
                <div className="flex items-start space-x-3 space-x-reverse">
                  <div className="w-6 h-6 bg-orange-200 dark:bg-orange-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-orange-800 dark:text-orange-200">1</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-orange-900 dark:text-orange-100 mb-1">قاعدة الـ 24 ساعة</p>
                    <p className="text-xs text-orange-700 dark:text-orange-300">قبل أي شراء غير ضروري، انتظر يوماً كاملاً للتفكير</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 space-x-reverse">
                  <div className="w-6 h-6 bg-orange-200 dark:bg-orange-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-orange-800 dark:text-orange-200">2</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-orange-900 dark:text-orange-100 mb-1">توقف واسأل نفسك</p>
                    <p className="text-xs text-orange-700 dark:text-orange-300">هل أحتاج هذا حقاً؟ أم أنني أشتري بسبب المشاعر؟</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 space-x-reverse">
                  <div className="w-6 h-6 bg-orange-200 dark:bg-orange-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-orange-800 dark:text-orange-200">3</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-orange-900 dark:text-orange-100 mb-1">تنفس بعمق</p>
                    <p className="text-xs text-orange-700 dark:text-orange-300">عند الرغبة في الشراء، خذ 3 أنفاس عميقة وعد إلى 10</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                onClick={() => setIsTransactionsExpanded(!isTransactionsExpanded)}
                className="flex items-center p-0 h-auto hover:bg-transparent"
              >
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 flex items-center">
                  <Wallet className="w-5 h-5 ml-2 text-black dark:text-white" />
                  المعاملات الأخيرة
                </h3>
                <div className="text-gray-600 dark:text-gray-400 mr-2">
                  {isTransactionsExpanded ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setLocation('/wallet')}
                className="text-primary"
              >
                عرض الكل
              </Button>
            </div>
            
            {isTransactionsExpanded && (
              <div className="space-y-3">
                {recentTransactions.length > 0 ? (
                  recentTransactions.slice(0, 5).map((transaction: any) => (
                    <div key={transaction.id} className="flex items-center justify-between py-2">
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          transaction.type === 'expense' 
                            ? 'bg-red-100 dark:bg-red-900/20' 
                            : 'bg-emerald-100 dark:bg-emerald-900/20'
                        }`}>
                          {transaction.type === 'expense' ? (
                            <Coffee className="w-5 h-5 text-red-600 dark:text-red-400" />
                          ) : (
                            <ArrowDown className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800 dark:text-gray-200">
                            {transaction.merchantAr || transaction.merchant || transaction.descriptionAr || transaction.description}
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(transaction.createdAt).toLocaleDateString('ar-SA')}
                          </p>
                        </div>
                      </div>
                      <p className={`font-semibold ${
                        transaction.type === 'expense' 
                          ? 'text-red-600 dark:text-red-400' 
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}>
                        {transaction.type === 'expense' ? '-' : '+'}
                        {formatCurrency(parseFloat(transaction.amount))}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    <p>لا توجد معاملات حديثة</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Educational Progress */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                onClick={() => setIsEducationExpanded(!isEducationExpanded)}
                className="flex items-center p-0 h-auto hover:bg-transparent"
              >
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 flex items-center">
                  <BookOpen className="w-5 h-5 ml-2 text-black dark:text-white" />
                  التقدم التعليمي
                </h3>
                <div className="text-gray-600 dark:text-gray-400 mr-2">
                  {isEducationExpanded ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setLocation('/education')}
                className="text-primary"
              >
                عرض المزيد
              </Button>
            </div>
            
            {isEducationExpanded && (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-medium text-emerald-900 dark:text-emerald-100">أساسيات الادخار</p>
                      <p className="text-sm text-emerald-700 dark:text-emerald-300">مكتمل</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-blue-900 dark:text-blue-100">إدارة الميزانية</p>
                      <p className="text-sm text-blue-700 dark:text-blue-300">75% مكتمل</p>
                    </div>
                  </div>
                  <div className="w-12 h-2 bg-blue-200 dark:bg-blue-800 rounded-full">
                    <div className="w-9 h-2 bg-blue-500 rounded-full"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 dark:text-gray-300">الاستثمار الأساسي</p>
                      <p className="text-sm text-gray-500">غير مبدوء</p>
                    </div>
                  </div>
                  <div className="w-6 h-6 border-2 border-gray-300 dark:border-gray-600 rounded-full"></div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Savings Goals */}
        {savingsGoals.length > 0 && (
          <Card className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  onClick={() => setIsSavingsExpanded(!isSavingsExpanded)}
                  className="flex items-center p-0 h-auto hover:bg-transparent"
                >
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 flex items-center">
                    <TrendingUp className="w-5 h-5 ml-2 text-black dark:text-white" />
                    أهداف الادخار
                  </h3>
                  <div className="text-gray-600 dark:text-gray-400 mr-2">
                    {isSavingsExpanded ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setLocation('/goals')}
                  className="text-primary"
                >
                  + إضافة هدف
                </Button>
              </div>
              
              {isSavingsExpanded && (
                <div className="space-y-4">
                  {savingsGoals.slice(0, 2).map((goal: any) => {
                    const progress = (parseFloat(goal.currentAmount) / parseFloat(goal.targetAmount)) * 100;
                    const remaining = parseFloat(goal.targetAmount) - parseFloat(goal.currentAmount);
                    
                    return (
                      <div key={goal.id} className="border border-gray-100 dark:border-gray-700 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <ArrowUpRight className="w-6 h-6 text-black dark:text-white" />
                            <p className="font-medium text-gray-800 dark:text-gray-200">
                              {goal.titleAr || goal.title}
                            </p>
                          </div>
                          <p className="text-sm text-gray-500">{Math.round(progress)}٪</p>
                        </div>
                        <Progress value={progress} className="mb-2" />
                        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                          <span>
                            {formatCurrency(parseFloat(goal.currentAmount))} من {formatCurrency(parseFloat(goal.targetAmount))}
                          </span>
                          <span>متبقي {formatCurrency(remaining)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
      </div>
    </Layout>
  );
}
