import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, ArrowUpRight, BookOpen, BarChart3 } from "lucide-react";
import Layout from "@/components/Layout";
import LanguageToggle from "@/components/LanguageToggle";
import alinmaLogo from "@assets/Alinma-Bank-Symbol_1753647507673.png";

export default function Landing() {
  const handleLogin = () => {
    // Direct navigation to login endpoint
    window.location.href = "/api/login";
  };

  return (
    <Layout showNavigation={false}>
      <LanguageToggle />
      <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden" style={{ 
        background: 'linear-gradient(135deg, #F7FAF5 0%, #FDF9F6 50%, #E8F0E3 100%)'
      }}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-40 right-20 w-20 h-20 border border-white/20 rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
        </div>
        
        <Card className="w-full max-w-md backdrop-blur-lg shadow-2xl border-0" style={{ backgroundColor: '#FFFFFF' }}>
          <CardContent className="pt-8 pb-8">
            <div className="text-center space-y-8">
              {/* Alinma Bank Logo */}
              <div className="flex flex-col items-center space-y-4">
                <div className="w-16 h-16 bg-white rounded-2xl p-2 shadow-lg">
                  <img 
                    src={alinmaLogo} 
                    alt="بنك الانماء" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1" style={{ color: '#4B3F2F' }}>
                    نمو
                  </div>
                  <div className="text-sm" style={{ color: '#6B5B4A' }}>
                    من بنك الانماء
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h1 className="text-xl font-bold" style={{ color: '#4B3F2F' }}>
                  مرحباً بك في رحلة النمو المالي!
                </h1>
                <p className="text-sm leading-relaxed" style={{ color: '#6B5B4A' }}>
                  تطبيق نمو من بنك الانماء يساعد أطفالك على تعلم المال والادخار والاستثمار بطريقة ممتعة وآمنة
                </p>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center p-3">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg" style={{ backgroundColor: '#6E8A5F' }}>
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <p className="font-medium" style={{ color: '#4B3F2F' }}>النمو المالي</p>
                  </div>
                  <div className="text-center p-3">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg" style={{ backgroundColor: '#7D9A6E' }}>
                      <ArrowUpRight className="w-6 h-6 text-white" />
                    </div>
                    <p className="font-medium" style={{ color: '#4B3F2F' }}>أهداف الادخار</p>
                  </div>
                  <div className="text-center p-3">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg" style={{ backgroundColor: '#94AD81' }}>
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <p className="font-medium" style={{ color: '#4B3F2F' }}>التعليم المالي</p>
                  </div>
                  <div className="text-center p-3">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg" style={{ backgroundColor: '#B8C7A7' }}>
                      <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    <p className="font-medium" style={{ color: '#4B3F2F' }}>الإنجازات</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button 
                    onClick={handleLogin}
                    className="w-full font-semibold py-4 rounded-2xl text-lg shadow-lg transition-all duration-200 hover:shadow-xl"
                    style={{ backgroundColor: '#6E8A5F', color: '#FFFFFF' }}
                  >
                    ابدأ رحلة النمو
                  </Button>
                  
                  <div className="space-y-2">
                    <p className="text-xs text-center leading-relaxed" style={{ color: '#6B5B4A' }}>
                      بالضغط على "ابدأ رحلة النمو" فإنك توافق على شروط الاستخدام وسياسة الخصوصية الخاصة ببنك الانماء
                    </p>
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                      <p className="text-xs text-blue-700 dark:text-blue-300 text-center">
                        💡 نصيحة: في حالة ظهور رسالة حول التصفح الخاص، اضغط على "Log in" للمتابعة بشكل طبيعي
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
