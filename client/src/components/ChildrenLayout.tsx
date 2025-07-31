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
      path: "/children/calculator", 
      icon: Calculator, 
      label: "الحاسبة", 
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
  ];

  return (
    <div className="min-h-screen" style={{ 
      background: '#F9F6F2',
      position: 'relative'
    }}>
      {/* Top Taskbar - Purple & Beige Theme */}
      <div className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b-4" style={{ 
        background: isDarkMode ? 'linear-gradient(135deg, #5D435C 0%, #6D4A6C 100%)' : 'linear-gradient(135deg, #F9F6F2 0%, #FFFFFF 50%, #D6C4A9 100%)',
        borderBottomColor: isDarkMode ? '#8B6A8A' : '#7D5A7C',
        boxShadow: '0 4px 20px rgba(125, 90, 124, 0.15)'
      }}>
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left side - Theme toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full transition-colors hover:bg-olive-100 dark:hover:bg-olive-800"
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5 text-yellow-500" />
            ) : (
              <Moon className="h-5 w-5" style={{ color: '#7D5A7C' }} />
            )}
          </Button>

          {/* Center - App Title */}
          <h1 className="text-lg font-bold" style={{ 
            color: isDarkMode ? '#F9F6F2' : '#3E3E3E',
            textShadow: '0 2px 4px rgba(125, 90, 124, 0.3)',
            fontFamily: 'Tajawal, sans-serif'
          }}>محفظة الأطفال</h1>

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

      {/* Bottom Tab Bar for Children - Purple & Beige Theme */}
      <div className="fixed bottom-0 left-0 right-0 z-40 backdrop-blur-lg border-t-4" style={{ 
        background: isDarkMode ? 'linear-gradient(135deg, #5D435C 0%, #6D4A6C 100%)' : 'linear-gradient(135deg, #D6C4A9 0%, #F9F6F2 50%, #FFFFFF 100%)',
        borderTopColor: isDarkMode ? '#8B6A8A' : '#7D5A7C',
        boxShadow: '0 -4px 20px rgba(125, 90, 124, 0.15)'
      }}>
        <div className="grid grid-cols-5 gap-1 p-2 max-w-md mx-auto">
          {childTabItems.map((item) => {
            const isActive = location === item.path;
            return (
              <button
                key={item.path}
                onClick={() => setLocation(item.path)}
                className="flex flex-col items-center space-y-1 p-2 rounded-xl transition-all duration-300 relative transform hover:scale-105"
                style={{
                  color: isActive ? '#FFFFFF' : item.color
                }}
              >
                <div className="p-1.5 rounded-lg transition-all duration-300" style={{
                  background: isActive ? item.activeBg : item.bgColor,
                  boxShadow: isActive ? '0 4px 15px rgba(125, 90, 124, 0.3)' : '0 2px 8px rgba(125, 90, 124, 0.1)',
                  border: isActive ? '2px solid #FFFFFF' : '1px solid #D6C4A9'
                }}>
                  <item.icon className="h-5 w-5" style={{ color: isActive ? '#FFFFFF' : '#7D5A7C' }} />
                </div>
                <span className="text-xs font-medium text-center leading-tight px-1" style={{ 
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