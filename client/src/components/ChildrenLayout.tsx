import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import PasswordProtection from "@/components/PasswordProtection";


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
import VoiceStopButton from "@/components/VoiceStopButton";

interface ChildrenLayoutProps {
  children: React.ReactNode;
}

export default function ChildrenLayout({ children }: ChildrenLayoutProps) {
  const [location, setLocation] = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);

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

          {/* Right side - Voice Stop and Parent mode button */}
          <div className="flex items-center gap-2">
            <VoiceStopButton 
              className="relative"
              size="sm"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowPasswordDialog(true)}
              className="p-2 rounded-full transition-colors hover:bg-olive-100 dark:hover:bg-olive-800"
            >
              <User className="h-5 w-5" style={{ color: isDarkMode ? '#7D9A6E' : '#6E8A5F' }} />
            </Button>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <main className="pt-16 pb-20">
        {children}
      </main>
      {/* AI Assistant - Fixed position optimized for all devices */}
      <div className="fixed bottom-16 left-1/2 transform -translate-x-1/2 z-30">
        <div className="pb-safe">
          <CentralChatAssistant isChildMode={true} />
        </div>
      </div>
      {/* Bottom Tab Bar for Children - Resized to match adult navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/30 backdrop-blur-lg border-t border-white/10 px-6 py-2 z-50 shadow-lg pt-[0px] pb-[0px]">
        <div className="grid grid-cols-5 gap-1">
          {childTabItems.map((item) => {
            const isActive = location === item.path;
            return (
              <button
                key={item.path}
                onClick={() => setLocation(item.path)}
                className={`flex flex-col items-center py-2 transition-colors rounded-lg px-2 ${
                  isActive 
                    ? 'text-white bg-teal-500 shadow-lg' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-teal-500'
                }`}
              >
                <item.icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium" style={{ fontFamily: 'Tajawal, sans-serif' }}>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
      
      {/* Password Protection Dialog */}
      <PasswordProtection
        isOpen={showPasswordDialog}
        onClose={() => setShowPasswordDialog(false)}
        onSuccess={() => setLocation('/home')}
        title="دخول محفظة الوالدين"
        description="يرجى إدخال كلمة المرور للانتقال إلى محفظة الوالدين"
      />
    </div>
  );
}