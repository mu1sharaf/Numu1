import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";
import { 
  TrendingUp, 
  BarChart3, 
  Trophy, 
  BookOpen,
  ArrowLeft,
  Sparkles
} from "lucide-react";
import alinmaLogo from "@assets/Untitled design (1)_1754045968241.png";

export default function WelcomeScreen() {
  const [, setLocation] = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fade in animation
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const menuItems = [
    {
      icon: TrendingUp,
      title: "أهداف الادخار",
      bgColor: "bg-gradient-to-br from-amber-400 to-yellow-500",
      iconColor: "text-white"
    },
    {
      icon: BarChart3,
      title: "النمو المالي", 
      bgColor: "bg-gradient-to-br from-orange-400 to-red-500",
      iconColor: "text-white"
    },
    {
      icon: Trophy,
      title: "الإنجازات",
      bgColor: "bg-gradient-to-br from-purple-400 to-pink-500", 
      iconColor: "text-white"
    },
    {
      icon: BookOpen,
      title: "التعليم المالي",
      bgColor: "bg-gradient-to-br from-blue-400 to-indigo-500",
      iconColor: "text-white"
    }
  ];

  return (
    <div className={`min-h-screen transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} 
         style={{ 
           background: 'linear-gradient(135deg, #F4F1E8 0%, #E8DCC6 50%, #DDBF94 100%)',
         }}>
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10 w-32 h-32 border-2 border-[#8B4513] rounded-full"></div>
          <div className="absolute bottom-20 left-10 w-20 h-20 border border-[#8B4513] rounded-full"></div>
          <div className="absolute top-1/3 left-1/4 w-16 h-16 border border-[#D4AF37] rounded-full"></div>
        </div>

        <div className="relative z-10 p-8 flex flex-col items-center justify-center min-h-screen text-center text-[#323b48]">
          {/* Logo */}
          <div className="mb-8 transform hover:scale-105 transition-transform duration-300">
            <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center p-4 border-4 border-[#8B4513]/10">
              <img 
                src={alinmaLogo} 
                alt="شعار الإنماء" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Main Title */}
          <div className="mb-6">
            <h1 className="text-5xl font-bold mb-2 text-[#009488]" style={{ 
              color: '#8B4513',
              fontFamily: 'Tajawal, sans-serif',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              نمو
            </h1>
            <p className="text-lg font-medium" style={{ color: '#8B4513' }}>
              من بنك الإنماء
            </p>
          </div>

          {/* Welcome Message */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 leading-relaxed" style={{ 
              fontFamily: 'Tajawal, sans-serif' 
            }}>
              مرحباً بك في رحلة النمو المالي!
            </h2>
            <p className="text-base text-gray-600 leading-relaxed px-4" style={{ 
              fontFamily: 'Tajawal, sans-serif' 
            }}>
              تطبيق نمو من بنك الإنماء يساعد أطفالك على تعلم المال والادخار والاستثمار بطريقة ممتعة وآمنة
            </p>
          </div>

          {/* Feature Menu */}
          <div className="grid grid-cols-2 gap-4 mb-12 w-full max-w-sm">
            {menuItems.map((item, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-lg transition-all duration-300 hover:scale-105 border-0 bg-white/80 backdrop-blur-sm"
                style={{ 
                  animationDelay: `${index * 100}ms`
                }}
              >
                <CardContent className="p-4 text-center">
                  <div className={`w-12 h-12 ${item.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                    <item.icon className={`w-6 h-6 ${item.iconColor}`} />
                  </div>
                  <p className="text-sm font-medium text-gray-800" style={{ 
                    fontFamily: 'Tajawal, sans-serif' 
                  }}>
                    {item.title}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="space-y-4 w-full max-w-sm">
            <Button
              onClick={() => setLocation('/wallet-type')}
              className="w-full py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
                fontFamily: 'Tajawal, sans-serif'
              }}
            >
              <Sparkles className="w-6 h-6 ml-2" />
              ابدأ رحلتك المالية
            </Button>

            <Button
              variant="outline"
              onClick={() => setLocation('/home')}
              className="w-full py-3 text-base font-medium rounded-2xl border-2 transition-all duration-300 hover:bg-[#8B4513]/5"
              style={{
                borderColor: '#8B4513',
                color: '#8B4513',
                fontFamily: 'Tajawal, sans-serif'
              }}
            >
              <ArrowLeft className="w-5 h-5 ml-2" />
              لديك حساب بالفعل؟ ادخل هنا
            </Button>
          </div>

          {/* Footer */}
          <div className="absolute bottom-6 left-0 right-0 text-center">
            <p className="text-xs text-gray-500" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              © 2025 بنك الإنماء - جميع الحقوق محفوظة
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}