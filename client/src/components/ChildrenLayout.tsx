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
  Calculator,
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
    <div className="max-w-md mx-auto bg-white dark:bg-gray-900 min-h-screen shadow-lg">
      {/* Top Taskbar - Dark Mode Support */}
      <div className="fixed top-0 left-1/2 transform -translate-x-1/2 w-full max-w-md z-50 backdrop-blur-lg border-b bg-white/30 dark:bg-slate-900/30 border-white/10 dark:border-slate-700/30" style={{ 
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
      }}>
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left side - Theme toggle and Language toggle */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full transition-colors bg-white/90 hover:bg-white shadow-md"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5 text-yellow-500" />
              ) : (
                <Moon className="h-5 w-5" style={{ color: '#7D5A7C' }} />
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
      <main className="pt-16 pb-20">
        {children}
      </main>
      {/* AI Assistant - Fixed position optimized for all devices */}
      <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-30">
        <div className="pb-safe">
          <CentralChatAssistant isChildMode={true} />
        </div>
      </div>
      {/* Bottom Tab Bar for Children - Dark Mode Support */}
      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md z-40 backdrop-blur-lg border-t bg-white/30 dark:bg-slate-900/30 border-white/10 dark:border-slate-700/30 shadow-lg"
        style={{ 
          boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.1)'
        }}>
        <div className="grid grid-cols-5 gap-1 p-2 pl-[24px] pr-[24px] pt-[8px] pb-[8px]">
          {childTabItems.map((item) => {
            const isActive = location === item.path;
            return (
              <button
                key={item.path}
                onClick={() => setLocation(item.path)}
                className="flex flex-col items-center space-y-1 p-2 rounded-xl transition-all duration-300 relative transform hover:scale-105"
              >
                <div className={`p-1.5 rounded-lg transition-all duration-300 backdrop-blur-lg ${
                  isActive 
                    ? 'bg-teal-500 shadow-lg border-2 border-white' 
                    : 'bg-white/90 dark:bg-slate-800/90 shadow-md border border-white/20 dark:border-slate-600/30'
                }`}>
                  <item.icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-gray-600 dark:text-gray-300'}`} />
                </div>
                <span className={`text-xs font-medium text-center leading-tight px-1 ${
                  isActive ? 'text-white' : 'text-gray-600 dark:text-gray-300'
                }`} style={{ 
                  fontFamily: 'Tajawal, sans-serif',
                  textShadow: isActive ? '0 1px 2px rgba(0,0,0,0.3)' : 'none'
                }}>{item.label}</span>
                {isActive && (
                  <div className="absolute -bottom-0.5 w-6 h-0.5 bg-current rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}