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
      <div className="min-h-screen gradient-alinma flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-4">اختر نوع المحفظة</h1>
            <p className="text-white/80 text-lg">اختر النوع المناسب لبدء رحلة النمو المالي</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* محفظة البالغين */}
            <Card className="bg-white/95 backdrop-blur-lg shadow-2xl border-0 hover:shadow-3xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                    <User className="w-10 h-10 text-[hsl(45,30%,92%)]" />
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-bold text-[hsl(30,20%,25%)] mb-3">محفظة البالغين</h2>
                    <p className="text-[hsl(25,40%,40%)] leading-relaxed mb-6">
                      إدارة شاملة للأموال مع إمكانية إنشاء محافظ للأطفال وتقارير مالية ذكية
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3 text-[hsl(30,20%,25%)]">
                      <TrendingUp className="w-4 h-4" />
                      <span>إدارة كاملة للحسابات</span>
                    </div>
                    <div className="flex items-center gap-3 text-[hsl(30,20%,25%)]">
                      <Users className="w-4 h-4" />
                      <span>إنشاء محافظ للأطفال</span>
                    </div>
                    <div className="flex items-center gap-3 text-[hsl(30,20%,25%)]">
                      <BarChart3 className="w-4 h-4" />
                      <span>تقارير مالية ذكية</span>
                    </div>
                  </div>

                  <Button 
                    onClick={handleAdultWallet}
                    className="w-full bg-gradient-to-r from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] hover:from-[hsl(30,25%,20%)] hover:to-[hsl(25,45%,35%)] text-[hsl(45,30%,92%)] font-semibold py-4 rounded-2xl text-lg shadow-lg transition-all duration-200 hover:shadow-xl"
                  >
                    اختيار محفظة البالغين
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* محفظة الأطفال */}
            <Card className="bg-white/95 backdrop-blur-lg shadow-2xl border-0 hover:shadow-3xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-[hsl(42,55%,65%)] to-[hsl(48,35%,90%)] rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                    <Users className="w-10 h-10 text-black" />
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-bold text-[hsl(30,20%,25%)] mb-3">محفظة الأطفال</h2>
                    <p className="text-[hsl(25,40%,40%)] leading-relaxed mb-6">
                      بيئة آمنة ومرحة لتعلم إدارة المال مع ألعاب تفاعلية ورقابة أبوية
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3 text-[hsl(30,20%,25%)]">
                      <span className="text-black">🎮</span>
                      <span>ألعاب تعليمية ممتعة</span>
                    </div>
                    <div className="flex items-center gap-3 text-[hsl(30,20%,25%)]">
                      <span className="text-black">🏦</span>
                      <span>حصالة رقمية آمنة</span>
                    </div>
                    <div className="flex items-center gap-3 text-[hsl(30,20%,25%)]">
                      <span className="text-black">👨‍👩‍👧‍👦</span>
                      <span>رقابة أبوية كاملة</span>
                    </div>
                  </div>

                  <Button 
                    onClick={handleChildWallet}
                    className="w-full bg-gradient-to-r from-[hsl(42,55%,65%)] to-[hsl(48,35%,90%)] hover:from-[hsl(42,50%,60%)] hover:to-[hsl(48,30%,85%)] text-[hsl(30,20%,25%)] font-semibold py-4 rounded-2xl text-lg shadow-lg transition-all duration-200 hover:shadow-xl"
                  >
                    اختيار محفظة الأطفال
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <p className="text-white/70 text-sm">
              يمكن للوالدين إنشاء محافظ للأطفال من داخل محفظة البالغين في أي وقت
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}