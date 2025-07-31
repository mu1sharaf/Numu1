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
      color: "text-olive-600 dark:text-olive-400",
      bgColor: "bg-olive-100 dark:bg-olive-800/50"
    },
    { 
      path: "/children/piggy-bank", 
      icon: Wallet, 
      label: "حصالتي", 
      color: "text-olive-700 dark:text-olive-300",
      bgColor: "bg-olive-200 dark:bg-olive-700/50"
    },
    { 
      path: "/children/learn", 
      icon: BookOpen, 
      label: "تعلم", 
      color: "text-brown-600 dark:text-brown-300",
      bgColor: "bg-brown-100 dark:bg-brown-800/50"
    },
    { 
      path: "/children/calculator", 
      icon: Calculator, 
      label: "الحاسبة", 
      color: "text-olive-600 dark:text-olive-400",
      bgColor: "bg-olive-100 dark:bg-olive-800/50"
    },
    { 
      path: "/children/goals", 
      icon: Target, 
      label: "أهدافي", 
      color: "text-brown-600 dark:text-brown-300",
      bgColor: "bg-brown-100 dark:bg-brown-800/50"
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FDF9F6' }}>
      {/* Top Taskbar */}
      <div className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b" style={{ 
        backgroundColor: isDarkMode ? '#3A2F21' : '#FDF9F6', 
        borderBottomColor: isDarkMode ? '#5F7A50' : '#E5E0D8' 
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
              <Moon className="h-5 w-5" style={{ color: '#6E8A5F' }} />
            )}
          </Button>

          {/* Center - App Title */}
          <h1 className="text-lg font-bold" style={{ color: isDarkMode ? '#F5F1EB' : '#4B3F2F' }}>محفظة الأطفال </h1>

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

      {/* Bottom Tab Bar for Children */}
      <div className="fixed bottom-0 left-0 right-0 z-40 backdrop-blur-lg border-t" style={{ 
        backgroundColor: isDarkMode ? '#3A2F21' : '#FDF9F6', 
        borderTopColor: isDarkMode ? '#5F7A50' : '#E5E0D8' 
      }}>
        <div className="grid grid-cols-5 gap-1 p-2 max-w-md mx-auto">
          {childTabItems.map((item) => {
            const isActive = location === item.path;
            return (
              <button
                key={item.path}
                onClick={() => setLocation(item.path)}
                className={`flex flex-col items-center space-y-1 p-2 rounded-xl transition-all duration-200 relative ${
                  isActive
                    ? `${item.color}` 
                    : "text-brown-400 hover:text-olive-600 dark:hover:text-olive-300"
                }`}
              >
                <div className={`p-1.5 rounded-lg transition-all duration-200 ${
                  isActive
                    ? `${item.bgColor} shadow-sm` 
                    : "hover:bg-olive-50 dark:hover:bg-olive-900"
                }`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-center leading-tight px-1">{item.label}</span>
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