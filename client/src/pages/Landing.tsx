import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, ArrowUpRight, BookOpen, BarChart3 } from "lucide-react";
import Layout from "@/components/Layout";
import alinmaLogo from "@assets/Alinma-Bank-Symbol_1753647507673.png";

export default function Landing() {
  const handleLogin = () => {
    // Direct navigation to login endpoint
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
                  <div className="text-3xl font-bold text-[hsl(30,20%,25%)] mb-1">
                    نمو
                  </div>
                  <div className="text-sm text-[hsl(25,40%,40%)] dark:text-[hsl(25,35%,50%)]">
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
                    <div className="w-14 h-14 bg-gradient-to-br from-[hsl(25,40%,40%)] to-[hsl(25,35%,50%)] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-[hsl(30,20%,25%)] dark:text-[hsl(45,30%,92%)] font-medium">النمو المالي</p>
                  </div>
                  <div className="text-center p-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-[hsl(42,55%,65%)] to-[hsl(42,50%,70%)] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <ArrowUpRight className="w-6 h-6 text-black" />
                    </div>
                    <p className="text-[hsl(30,20%,25%)] dark:text-[hsl(45,30%,92%)] font-medium">أهداف الادخار</p>
                  </div>
                  <div className="text-center p-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-[hsl(35,30%,75%)] to-[hsl(35,25%,80%)] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <BookOpen className="w-6 h-6 text-black" />
                    </div>
                    <p className="text-[hsl(30,20%,25%)] dark:text-[hsl(45,30%,92%)] font-medium">التعليم المالي</p>
                  </div>
                  <div className="text-center p-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-[hsl(48,35%,90%)] to-[hsl(45,30%,92%)] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                      <BarChart3 className="w-6 h-6 text-black" />
                    </div>
                    <p className="text-[hsl(30,20%,25%)] dark:text-[hsl(45,30%,92%)] font-medium">الإنجازات</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button 
                    onClick={handleLogin}
                    className="w-full bg-gradient-to-r from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] hover:from-[hsl(30,25%,20%)] hover:to-[hsl(25,45%,35%)] text-[hsl(45,30%,92%)] font-semibold py-4 rounded-2xl text-lg shadow-lg transition-all duration-200 hover:shadow-xl"
                  >
                    ابدأ رحلة النمو
                  </Button>
                  
                  <div className="space-y-2">
                    <p className="text-xs text-[hsl(25,40%,40%)] dark:text-[hsl(25,35%,50%)] text-center leading-relaxed">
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
