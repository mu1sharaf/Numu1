import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, User, Shield, Settings, TrendingUp, BarChart3 } from "lucide-react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import { useLanguage } from "@/components/LanguageProvider";
import LanguageToggle from "@/components/LanguageToggle";
import VoiceAssistantButton from "@/components/VoiceAssistantButton";
import VoiceStopButton from "@/components/VoiceStopButton";
import { voiceExplanations } from "@/data/voiceExplanations";
import { useAutoVoice } from "@/hooks/useAutoVoice";
import newChildrenWalletIcon from "@assets/Copy of Untitled Design (2)_1754070355801.png";
import BackButton from "@/components/BackButton";

export default function WalletType() {
  const [, setLocation] = useLocation();
  const { t, formatCurrency } = useLanguage();

  // Auto-voice welcome message for children
  useAutoVoice({
    message: "مرحباً! أهلاً بك في تطبيق نمو من بنك الإنماء. هل تريد تعلم كيفية توفير النقود وإدارتها بطريقة ذكية؟ اضغط على محفظة الأطفال لتبدأ رحلتك المالية!",
    delay: 3000,
    enabled: true
  });

  const handleAdultWallet = () => {
    setLocation("/registration?type=adult");
  };

  const handleChildWallet = () => {
    setLocation("/registration?type=child");
  };

  return (
    <Layout showNavigation={false}>
      <div className="min-h-screen bg-white dark:bg-slate-900 flex items-center justify-center p-6 relative">
        {/* Language Toggle - positioned prominently */}
        <div className="absolute top-6 right-6 z-50">
          <LanguageToggle />
        </div>
        
        {/* Voice Stop Button */}
        <div className="absolute top-6 right-16 z-50">
          <VoiceStopButton size="sm" />
        </div>
        
        {/* Back Button */}
        <div className="absolute top-6 left-6 z-50">
          <BackButton to="/" />
        </div>
        
        <div className="w-full max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">{t("walletType.title")}</h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">{t("walletType.subtitle")}</p>
          </div>

          <div className="space-y-6">
            {/* محفظة البالغين */}
            <Card className="bg-white dark:bg-slate-800 backdrop-blur-lg shadow-2xl border border-gray-100 dark:border-slate-700 hover:shadow-3xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-700 dark:to-slate-600 rounded-3xl flex items-center justify-center mx-auto shadow-xl border-2 border-slate-100 dark:border-slate-600 group-hover:scale-105 transition-all duration-300">
                    <User className="w-12 h-12 text-slate-600 dark:text-slate-300 drop-shadow-sm" />
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">{t("walletType.adult")}</h2>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      {t("walletType.adultDesc")}
                    </p>
                  </div>

                  <div className="space-y-4 text-sm bg-gradient-to-r from-slate-50/50 to-gray-50/50 dark:from-slate-800/50 dark:to-slate-700/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-600">
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300 py-2">
                      <div className="w-8 h-8 bg-slate-100 dark:bg-slate-600 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                      </div>
                      <span>{t("walletType.adultFeature1")}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300 py-2">
                      <div className="w-8 h-8 bg-slate-100 dark:bg-slate-600 rounded-lg flex items-center justify-center">
                        <Users className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                      </div>
                      <span>{t("walletType.adultFeature2")}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300 py-2">
                      <div className="w-8 h-8 bg-slate-100 dark:bg-slate-600 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                      </div>
                      <span>{t("walletType.adultFeature3")}</span>
                    </div>
                  </div>

                  <Button 
                    onClick={handleAdultWallet}
                    className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold py-4 rounded-2xl text-lg shadow-lg transition-all duration-200 hover:shadow-xl"
                  >
                    {t("walletType.selectAdult")}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* محفظة الأطفال */}
            <Card className="bg-gradient-to-br from-green-50/80 via-emerald-50/60 to-teal-50/40 dark:bg-gradient-to-br dark:from-green-900/20 dark:via-emerald-900/15 dark:to-teal-900/10 backdrop-blur-lg shadow-2xl border border-green-200/50 dark:border-green-700/30 hover:shadow-3xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-green-100/90 via-emerald-100/80 to-green-50/70 dark:from-green-800/40 dark:via-emerald-800/30 dark:to-green-700/20 rounded-3xl flex items-center justify-center mx-auto shadow-lg border-2 border-green-200/60 dark:border-green-600/40 group-hover:scale-105 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent rounded-3xl"></div>
                    <img 
                      src={newChildrenWalletIcon} 
                      alt="محفظة نمو للأطفال" 
                      className="w-16 h-16 object-contain filter drop-shadow-sm relative z-10"
                    />
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">{t("walletType.child")}</h2>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      {t("walletType.childDesc")}
                    </p>
                  </div>

                  <div className="space-y-4 text-sm bg-gradient-to-r from-green-50/60 via-emerald-50/50 to-green-50/40 dark:from-green-900/15 dark:via-emerald-900/10 dark:to-green-900/10 rounded-2xl p-4 border border-green-200/50 dark:border-green-700/30 backdrop-blur-sm">
                    <div className="flex items-center justify-between text-gray-700 dark:text-gray-300 py-2">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-800/60 dark:to-emerald-800/50 rounded-lg flex items-center justify-center shadow-sm border border-green-200/40 dark:border-green-600/30">
                          <Shield className="w-4 h-4 text-green-600 dark:text-green-300" />
                        </div>
                        <span className="flex-1">{t("walletType.childFeature1")}</span>
                      </div>
                      <div className="ml-3">
                        <VoiceAssistantButton 
                          text={voiceExplanations.saving.simple}
                          size="sm"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-gray-700 dark:text-gray-300 py-2">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-800/60 dark:to-emerald-800/50 rounded-lg flex items-center justify-center shadow-sm border border-green-200/40 dark:border-green-600/30">
                          <Settings className="w-4 h-4 text-green-600 dark:text-green-300" />
                        </div>
                        <span className="flex-1">{t("walletType.childFeature2")}</span>
                      </div>
                      <div className="ml-3">
                        <VoiceAssistantButton 
                          text={voiceExplanations.financial_planning.simple}
                          size="sm"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-gray-700 dark:text-gray-300 py-2">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-800/60 dark:to-emerald-800/50 rounded-lg flex items-center justify-center shadow-sm border border-green-200/40 dark:border-green-600/30">
                          <Users className="w-4 h-4 text-green-600 dark:text-green-300" />
                        </div>
                        <span className="flex-1">{t("walletType.childFeature3")}</span>
                      </div>
                      <div className="ml-3">
                        <VoiceAssistantButton 
                          text={voiceExplanations.budget.simple}
                          size="sm"
                        />
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={handleChildWallet}
                    className="w-full bg-gradient-to-r from-green-500 via-emerald-500 to-green-600 hover:from-green-600 hover:via-emerald-600 hover:to-green-700 text-white font-semibold py-4 rounded-2xl text-lg shadow-lg hover:shadow-xl transition-all duration-200 border border-green-400/20"
                  >
                    {t("walletType.selectChild")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              يمكن للوالدين إنشاء محافظ للأطفال من داخل محفظة البالغين في أي وقت
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}