import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, User, Shield, Settings, TrendingUp, BarChart3 } from "lucide-react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";

export default function WalletType() {
  const [, setLocation] = useLocation();

  const handleAdultWallet = () => {
    setLocation("/registration?type=adult");
  };

  const handleChildWallet = () => {
    setLocation("/registration?type=child");
  };

  return (
    <Layout showNavigation={false}>
      <div className="min-h-screen bg-white dark:bg-slate-900 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">اختر نوع المحفظة</h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">اختر النوع المناسب لبدء رحلة النمو المالي</p>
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
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">محفظة البالغين</h2>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      إدارة شاملة للأموال مع إمكانية إنشاء محافظ للأطفال وتقارير مالية ذكية
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                      <TrendingUp className="w-4 h-4" />
                      <span>إدارة كاملة للحسابات</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                      <Users className="w-4 h-4" />
                      <span>إنشاء محافظ للأطفال</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                      <BarChart3 className="w-4 h-4" />
                      <span>تقارير مالية ذكية</span>
                    </div>
                  </div>

                  <Button 
                    onClick={handleAdultWallet}
                    className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold py-4 rounded-2xl text-lg shadow-lg transition-all duration-200 hover:shadow-xl"
                  >
                    اختيار محفظة البالغين
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* محفظة الأطفال */}
            <Card className="bg-white dark:bg-slate-800 backdrop-blur-lg shadow-2xl border border-gray-100 dark:border-slate-700 hover:shadow-3xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-yellow-100 dark:bg-yellow-900/30 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                    <Users className="w-10 h-10 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">محفظة الأطفال</h2>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      بيئة آمنة ومرحة لتعلم إدارة المال مع ألعاب تفاعلية ورقابة أبوية
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                      <Shield className="w-4 h-4" />
                      <span>ألعاب تعليمية ممتعة</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                      <Settings className="w-4 h-4" />
                      <span>حصالة رقمية آمنة</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                      <Users className="w-4 h-4" />
                      <span>رقابة أبوية كاملة</span>
                    </div>
                  </div>

                  <Button 
                    onClick={handleChildWallet}
                    className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold py-4 rounded-2xl text-lg shadow-lg transition-all duration-200 hover:shadow-xl"
                  >
                    اختيار محفظة الأطفال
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