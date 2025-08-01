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
import childrenWalletIcon from "@assets/family-icon-simple-outline-style-260nw-2385663101_1754065990403.webp";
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
        <div className="absolute top-6 right-24 z-50">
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
                  <div className="w-20 h-20 bg-gray-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                    <User className="w-10 h-10 text-gray-600 dark:text-gray-300" />
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">{t("walletType.adult")}</h2>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      {t("walletType.adultDesc")}
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                      <TrendingUp className="w-4 h-4" />
                      <span>{t("walletType.adultFeature1")}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                      <Users className="w-4 h-4" />
                      <span>{t("walletType.adultFeature2")}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                      <BarChart3 className="w-4 h-4" />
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
            <Card className="bg-white dark:bg-slate-800 backdrop-blur-lg shadow-2xl border border-gray-100 dark:border-slate-700 hover:shadow-3xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 dark:bg-yellow-900/30 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform bg-[#f3f4f6]">
                    <img 
                      src={childrenWalletIcon} 
                      alt="محفظة نمو للأطفال" 
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">{t("walletType.child")}</h2>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      {t("walletType.childDesc")}
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between text-gray-700 dark:text-gray-300">
                      <div className="flex items-center gap-3">
                        <Shield className="w-4 h-4" />
                        <span>{t("walletType.childFeature1")}</span>
                      </div>
                      <VoiceAssistantButton 
                        text={voiceExplanations.saving.simple}
                        size="sm"
                      />
                    </div>
                    <div className="flex items-center justify-between text-gray-700 dark:text-gray-300">
                      <div className="flex items-center gap-3">
                        <Settings className="w-4 h-4" />
                        <span>{t("walletType.childFeature2")}</span>
                      </div>
                      <VoiceAssistantButton 
                        text={voiceExplanations.financial_planning.simple}
                        size="sm"
                      />
                    </div>
                    <div className="flex items-center justify-between text-gray-700 dark:text-gray-300">
                      <div className="flex items-center gap-3">
                        <Users className="w-4 h-4" />
                        <span>{t("walletType.childFeature3")}</span>
                      </div>
                      <VoiceAssistantButton 
                        text={voiceExplanations.budget.simple}
                        size="sm"
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={handleChildWallet}
                    className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold py-4 rounded-2xl text-lg shadow-lg transition-all duration-200 hover:shadow-xl"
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