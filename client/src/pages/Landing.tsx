import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <Layout showNavigation={false}>
      <div className="min-h-screen bg-gradient-to-br from-primary to-purple-600 dark:from-primary-700 dark:to-purple-800 flex items-center justify-center p-6">
        <Card className="w-full max-w-sm bg-white/95 dark:bg-gray-900/95 backdrop-blur">
          <CardContent className="pt-6">
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center mx-auto">
                <span className="text-3xl">💰</span>
              </div>
              
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  مرحباً بك في SmartFi!
                </h1>
                <p className="text-gray-600 dark:text-gray-300">
                  محفظتك الذكية لتعلم إدارة المال بطريقة ممتعة وآمنة
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-xl">📊</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">تحليل ذكي</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-xl">🎯</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">أهداف الادخار</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-xl">🎓</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">تعليم مالي</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-xl">🏆</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">الإنجازات</p>
                  </div>
                </div>

                <Button 
                  onClick={handleLogin}
                  className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary-600 hover:to-purple-700 text-white font-semibold py-3 rounded-xl"
                >
                  ابدأ الرحلة
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
