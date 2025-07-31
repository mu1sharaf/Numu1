import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

import { 
  Home, 
  Wallet, 
  BookOpen, 
  Target, 
  Settings,
  Baby,
  User,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Gamepad2,
  Lock,
  Eye,
  EyeOff,
  Calculator,
  ChevronDown,
  ChevronUp,
  Bot,
  Shield
} from "lucide-react";
import CentralChatAssistant from "@/components/CentralChatAssistant";

interface ChildrenLayoutProps {
  children: React.ReactNode;
}

export default function ChildrenLayout({ children }: ChildrenLayoutProps) {
  const [location, setLocation] = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showParentMode, setShowParentMode] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    // Apply theme
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleNavClick = (item: any) => {
    if (item.expandKey) {
      setExpandedSection(expandedSection === item.expandKey ? null : item.expandKey);
    } else {
      setLocation(item.path);
      setExpandedSection(null);
    }
  };

  const childNavItems = [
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
      path: "/children/goals", 
      icon: Target, 
      label: "أهدافي", 
      color: "text-purple-500",
      bgColor: "bg-purple-100 dark:bg-purple-900/30"
    },
  ];

  const mainNavItems = [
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
      bgColor: "bg-green-100 dark:bg-green-900/30",
      expandKey: "learn"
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
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            محفظة الأطفال 🎈
          </h1>

          {/* Right side - Parent mode button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowParentMode(true)}
            className="p-2 rounded-full hover:bg-orange-100 dark:hover:bg-orange-900/30"
          >
            <User className="h-5 w-5 text-orange-600" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="pt-16 pb-32">
        {children}
      </main>

      {/* AI Assistant - Fixed position optimized for all devices */}
      <div className="fixed bottom-24 md:bottom-32 left-1/2 transform -translate-x-1/2 z-30">
        <div className="pb-safe">
          <CentralChatAssistant isChildMode={true} />
        </div>
      </div>

      {/* Bottom Navigation - Child Friendly */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-gray-900 border-t shadow-lg">
        <div className="grid grid-cols-4 gap-1 p-2">
          {childNavItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Button
                key={item.path}
                variant="ghost"
                size="sm"
                onClick={() => setLocation(item.path)}
                className={`flex flex-col items-center gap-1 p-3 h-16 rounded-xl transition-all ${
                  isActive 
                    ? `${item.bgColor} ${item.color} scale-110` 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <item.icon className={`h-6 w-6 ${isActive ? 'animate-bounce' : ''}`} />
                <span className="text-xs font-medium">{item.label}</span>
                {isActive && (
                  <div className="w-1 h-1 bg-current rounded-full"></div>
                )}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Parent Mode Modal */}
      {showParentMode && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-6">
              <div className="text-center space-y-6">
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                    <Lock className="h-8 w-8 text-orange-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">وضع الوالدين</h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    أدخل كلمة المرور للانتقال إلى وضع البالغين
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="كلمة المرور"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setPasswordError("");
                      }}
                      className="w-full pr-12 text-center"
                      dir="ltr"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  {passwordError && (
                    <p className="text-red-500 text-sm">{passwordError}</p>
                  )}

                  <div className="space-y-2">
                    <Button 
                      onClick={() => {
                        if (password === "1234") { // كلمة المرور الافتراضية
                          setLocation('/home');
                          setShowParentMode(false);
                          setPassword("");
                          setPasswordError("");
                        } else {
                          setPasswordError("كلمة المرور غير صحيحة");
                        }
                      }}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                      disabled={!password}
                    >
                      الانتقال للوضع العادي
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setShowParentMode(false);
                        setPassword("");
                        setPasswordError("");
                        setShowPassword(false);
                      }}
                      className="w-full"
                    >
                      إلغاء
                    </Button>
                  </div>
                </div>

                <div className="text-xs text-gray-500 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                  <p>كلمة المرور الافتراضية: 1234</p>
                  <p>يمكن تغييرها من إعدادات الحساب</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        {/* Expanded Learn Section */}
        {expandedSection === 'learn' && (
          <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border border-gray-200 dark:border-gray-700 rounded-t-3xl shadow-2xl p-4 mb-2 mx-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200 flex items-center">
                <BookOpen className="w-5 h-5 ml-2 text-green-500" />
                التعليم والمرح
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setExpandedSection(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <ChevronDown className="w-5 h-5" />
              </Button>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => { setLocation('/children/learn'); setExpandedSection(null); }}
                className="w-full flex items-center p-3 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-2xl border border-green-200 dark:border-green-800 hover:shadow-lg transition-all"
              >
                <BookOpen className="w-6 h-6 text-green-600 dark:text-green-400 ml-3" />
                <span className="text-sm font-medium text-green-800 dark:text-green-200">الدروس التعليمية</span>
              </button>
              <button
                onClick={() => { setLocation('/children/games'); setExpandedSection(null); }}
                className="w-full flex items-center p-3 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-2xl border border-purple-200 dark:border-purple-800 hover:shadow-lg transition-all"
              >
                <Gamepad2 className="w-6 h-6 text-purple-600 dark:text-purple-400 ml-3" />
                <span className="text-sm font-medium text-purple-800 dark:text-purple-200">الألعاب المالية</span>
              </button>
              <button
                onClick={() => { setLocation('/children/stories'); setExpandedSection(null); }}
                className="w-full flex items-center p-3 bg-gradient-to-br from-orange-100 to-yellow-100 dark:from-orange-900/30 dark:to-yellow-900/30 rounded-2xl border border-orange-200 dark:border-orange-800 hover:shadow-lg transition-all"
              >
                <BookOpen className="w-6 h-6 text-orange-600 dark:text-orange-400 ml-3" />
                <span className="text-sm font-medium text-orange-800 dark:text-orange-200">القصص التفاعلية</span>
              </button>
              
              <button
                onClick={() => { setLocation('/children/security-game'); setExpandedSection(null); }}
                className="w-full flex items-center p-3 bg-gradient-to-br from-red-100 to-pink-100 dark:from-red-900/30 dark:to-pink-900/30 rounded-2xl border border-red-200 dark:border-red-800 hover:shadow-lg transition-all"
              >
                <Shield className="w-6 h-6 text-red-600 dark:text-red-400 ml-3" />
                <span className="text-sm font-medium text-red-800 dark:text-red-200">الشرطي الرقمي</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Navigation Bar */}
        <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-700 pb-safe">
          <div className="grid grid-cols-5 gap-1 p-2 max-w-md mx-auto">
            {mainNavItems.map((item) => {
              const isActive = location === item.path;
              const isExpanded = expandedSection === item.expandKey;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item)}
                  className={`flex flex-col items-center space-y-1 p-2 rounded-xl transition-all duration-200 relative ${
                    isActive || isExpanded
                      ? `${item.color}` 
                      : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  }`}
                >
                  <div className={`p-1.5 rounded-lg transition-all duration-200 ${
                    isActive || isExpanded
                      ? `${item.bgColor} shadow-sm` 
                      : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-center leading-tight px-1">{item.label}</span>
                  {(isActive || isExpanded) && (
                    <div className="absolute -bottom-0.5 w-6 h-0.5 bg-current rounded-full"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>


    </div>
  );
}