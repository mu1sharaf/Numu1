import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import alinmaLogo from "@assets/Alinma-Bank-Symbol_1753647507673.png";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <Layout showNavigation={false}>
      <div className="min-h-screen gradient-alinma flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-40 right-20 w-20 h-20 border border-white/20 rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
        </div>
        
        <Card className="w-full max-w-md bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg shadow-2xl border-0">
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
                  <div className="text-3xl font-bold text-[hsl(210,100%,25%)] mb-1">
                    نمو
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    من بنك الانماء
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  مرحباً بك في رحلة النمو المالي!
                </h1>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  تطبيق نمو من بنك الانماء يساعد أطفالك على تعلم المال والادخار والاستثمار بطريقة ممتعة وآمنة
                </p>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center p-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-[hsl(142,76%,36%)] to-[hsl(142,76%,46%)] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <span className="text-xl">🌱</span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">النمو المالي</p>
                  </div>
                  <div className="text-center p-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-[hsl(220,100%,60%)] to-[hsl(220,100%,70%)] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <span className="text-xl">🎯</span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">أهداف الادخار</p>
                  </div>
                  <div className="text-center p-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-[hsl(25,95%,53%)] to-[hsl(25,95%,63%)] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <span className="text-xl">📚</span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">التعليم المالي</p>
                  </div>
                  <div className="text-center p-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-[hsl(45,100%,50%)] to-[hsl(45,100%,60%)] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <span className="text-xl">🏆</span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">الإنجازات</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button 
                    onClick={handleLogin}
                    className="w-full bg-gradient-to-r from-[hsl(210,100%,25%)] to-[hsl(142,76%,36%)] hover:from-[hsl(210,100%,20%)] hover:to-[hsl(142,76%,30%)] text-white font-semibold py-4 rounded-2xl text-lg shadow-lg transition-all duration-200 hover:shadow-xl"
                  >
                    ابدأ رحلة النمو
                  </Button>
                  
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center leading-relaxed">
                    بالضغط على "ابدأ رحلة النمو" فإنك توافق على شروط الاستخدام وسياسة الخصوصية الخاصة ببنك الانماء
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
