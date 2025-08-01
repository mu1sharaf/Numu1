import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

import { 
  Sun,
  Moon,
  Home,
  Wallet,
  BookOpen,
  Target,
  User
} from "lucide-react";
import CentralChatAssistant from "@/components/CentralChatAssistant";
import LanguageToggle from "@/components/LanguageToggle";

interface ChildrenLayoutProps {
  children: React.ReactNode;
}

export default function ChildrenLayout({ children }: ChildrenLayoutProps) {
  const [location, setLocation] = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Apply theme
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const childTabItems = [
    { 
      path: "/children", 
      icon: Home, 
      label: "الرئيسية", 
      color: "#3E3E3E",
      bgColor: "linear-gradient(135deg, #F9F6F2 0%, #FFFFFF 100%)",
      activeColor: "#7D5A7C",
      activeBg: "linear-gradient(135deg, #7D5A7C 0%, #8B6A8A 100%)"
    },
    { 
      path: "/children/piggy-bank", 
      icon: Wallet, 
      label: "حصالتي", 
      color: "#3E3E3E",
      bgColor: "linear-gradient(135deg, #F9F6F2 0%, #FFFFFF 100%)",
      activeColor: "#7D5A7C",
      activeBg: "linear-gradient(135deg, #7D5A7C 0%, #8B6A8A 100%)"
    },
    { 
      path: "/children/learn", 
      icon: BookOpen, 
      label: "تعلم", 
      color: "#3E3E3E",
      bgColor: "linear-gradient(135deg, #F9F6F2 0%, #FFFFFF 100%)",
      activeColor: "#7D5A7C",
      activeBg: "linear-gradient(135deg, #7D5A7C 0%, #8B6A8A 100%)"
    },
    { 
      path: "/children/goals", 
      icon: Target, 
      label: "أهدافي", 
      color: "#3E3E3E",
      bgColor: "linear-gradient(135deg, #F9F6F2 0%, #FFFFFF 100%)",
      activeColor: "#7D5A7C",
      activeBg: "linear-gradient(135deg, #7D5A7C 0%, #8B6A8A 100%)"
    },
    { 
      path: "/children/profile", 
      icon: User, 
      label: "الملف", 
      color: "#3E3E3E",
      bgColor: "linear-gradient(135deg, #F9F6F2 0%, #FFFFFF 100%)",
      activeColor: "#7D5A7C",
      activeBg: "linear-gradient(135deg, #7D5A7C 0%, #8B6A8A 100%)"
    },
  ];

  return (
    <div className="min-h-screen transition-all duration-300" style={{ 
      position: 'relative',
      maxWidth: '430px',
      margin: '0 auto',
      background: 'linear-gradient(180deg, #F8F9FA 0%, #FFFFFF 100%)',
      borderRadius: '48px',
      overflow: 'hidden',
      boxShadow: '0 0 50px rgba(0,0,0,0.15)',
      border: '8px solid #1C1C1E'
    }}>
      {/* iPhone 16 Status Bar */}
      <div className="fixed top-0 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-[430px]" style={{
        background: 'transparent',
        paddingTop: '12px'
      }}>
        <div className="flex items-center justify-between px-8 py-2 text-black text-sm font-medium">
          {/* Left side - Time */}
          <div className="font-semibold">
            {new Date().toLocaleTimeString('ar-SA', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: false 
            })}
          </div>
          
          {/* Right side - Battery, WiFi, Signal */}
          <div className="flex items-center gap-1">
            <div className="text-xs">100%</div>
            <div className="w-6 h-3 border border-black rounded-sm relative">
              <div className="w-full h-full bg-green-500 rounded-sm"></div>
              <div className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-1 h-1.5 bg-black rounded-r-sm"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Island */}
      <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 bg-black rounded-full px-6 py-2">
        <div className="w-24 h-6 bg-black rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* App Header */}
      <div className="fixed top-20 left-0 right-0 z-40 backdrop-blur-xl bg-white/80" style={{ 
        maxWidth: '430px',
        margin: '0 auto'
      }}>
        <div className="flex items-center justify-between px-6 py-4">
          {/* Left side - Theme toggle */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full transition-colors bg-gray-100/80 hover:bg-gray-200/80"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5 text-yellow-500" />
              ) : (
                <Moon className="h-5 w-5 text-gray-700" />
              )}
            </Button>
            <LanguageToggle variant="default" size="sm" />
          </div>

          {/* Center - App Title */}
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200" style={{ 
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
            fontFamily: 'Tajawal, sans-serif'
          }}>محفظة أحمد</h1>

          {/* Right side - Parent mode button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation('/home')}
            className="p-2 rounded-full transition-colors hover:bg-olive-100 dark:hover:bg-olive-800"
          >
            <User className="h-5 w-5" style={{ color: isDarkMode ? '#7D9A6E' : '#6E8A5F' }} />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="pt-32 pb-28" style={{ padding: '128px 0 112px 0' }}>
        {children}
      </main>

      {/* AI Assistant - Fixed position optimized for iPhone 16 */}
      <div className="fixed bottom-28 left-1/2 transform -translate-x-1/2 z-30">
        <div className="pb-safe">
          <CentralChatAssistant isChildMode={true} />
        </div>
      </div>

      {/* Bottom Tab Bar for Children - iPhone 16 Style */}
      <div className="fixed bottom-0 left-0 right-0 z-40 backdrop-blur-xl bg-white/90 border-t border-gray-200/50" style={{ 
        maxWidth: '430px',
        margin: '0 auto',
        borderRadius: '0 0 40px 40px',
        paddingBottom: '34px'
      }}>
        <div className="grid grid-cols-5 gap-1 p-3 pt-2">
          {childTabItems.map((item) => {
            const isActive = location === item.path;
            return (
              <button
                key={item.path}
                onClick={() => setLocation(item.path)}
                className="flex flex-col items-center space-y-1 p-2 rounded-2xl transition-all duration-300 relative transform hover:scale-105"
              >
                <div className={`p-2 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-blue-500 shadow-lg' 
                    : 'bg-gray-100 shadow-md'
                }`}>
                  <item.icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <span className={`text-xs font-medium text-center leading-tight px-1 ${
                  isActive ? 'text-blue-500' : 'text-gray-600'
                }`} style={{ 
                  fontFamily: 'SF Pro Display, -apple-system, sans-serif',
                  fontSize: '10px'
                }}>{item.label}</span>
                {isActive && (
                  <div className="absolute -bottom-1 w-4 h-1 bg-blue-500 rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* iPhone 16 Home Indicator */}
      <div className="fixed bottom-2 left-1/2 transform -translate-x-1/2 z-50">
        <div className="w-32 h-1 bg-black rounded-full opacity-30"></div>
      </div>
    </div>
  );
}