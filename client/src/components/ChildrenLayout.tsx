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
      color: "text-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-900/30"
    },
    { 
      path: "/children/piggy-bank", 
      icon: Wallet, 
      label: "حصالتي", 
      color: "text-pink-500",
      bgColor: "bg-pink-100 dark:bg-pink-900/30"
    },
    { 
      path: "/children/learn", 
      icon: BookOpen, 
      label: "تعلم", 
      color: "text-green-500",
      bgColor: "bg-green-100 dark:bg-green-900/30"
    },
    { 
      path: "/children/calculator", 
      icon: Calculator, 
      label: "الحاسبة", 
      color: "text-indigo-500",
      bgColor: "bg-indigo-100 dark:bg-indigo-900/30"
    },
    { 
      path: "/children/goals", 
      icon: Target, 
      label: "أهدافي", 
      color: "text-purple-500",
      bgColor: "bg-purple-100 dark:bg-purple-900/30"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-purple-900 dark:via-blue-900 dark:to-indigo-900">
      {/* Top Taskbar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left side - Theme toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5 text-yellow-500" />
            ) : (
              <Moon className="h-5 w-5 text-blue-600" />
            )}
          </Button>

          {/* Center - App Title */}
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">محفظة الأطفال </h1>

          {/* Right side - Parent mode button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation('/home')}
            className="p-2 rounded-full hover:bg-orange-100 dark:hover:bg-orange-900/30"
          >
            <User className="h-5 w-5 text-orange-600" />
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
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-700">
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
                    : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                }`}
              >
                <div className={`p-1.5 rounded-lg transition-all duration-200 ${
                  isActive
                    ? `${item.bgColor} shadow-sm` 
                    : "hover:bg-gray-100 dark:hover:bg-gray-800"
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