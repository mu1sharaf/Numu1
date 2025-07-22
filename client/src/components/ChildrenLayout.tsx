import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Home, 
  PiggyBank, 
  BookOpen, 
  Target, 
  Settings,
  Baby,
  User,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Gamepad2
} from "lucide-react";

interface ChildrenLayoutProps {
  children: React.ReactNode;
}

export default function ChildrenLayout({ children }: ChildrenLayoutProps) {
  const [location, setLocation] = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showParentMode, setShowParentMode] = useState(false);

  useEffect(() => {
    // Apply theme
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const childNavItems = [
    { 
      path: "/children", 
      icon: Home, 
      label: "البيت", 
      color: "text-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-900/30"
    },
    { 
      path: "/children/piggy-bank", 
      icon: PiggyBank, 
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
      path: "/children/goals", 
      icon: Target, 
      label: "أهدافي", 
      color: "text-purple-500",
      bgColor: "bg-purple-100 dark:bg-purple-900/30"
    },
    { 
      path: "/children/games", 
      icon: Gamepad2, 
      label: "ألعاب", 
      color: "text-yellow-500",
      bgColor: "bg-yellow-100 dark:bg-yellow-900/30"
    },
    { 
      path: "/children/stories", 
      icon: BookOpen, 
      label: "قصص", 
      color: "text-orange-500",
      bgColor: "bg-orange-100 dark:bg-orange-900/30"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-purple-900 dark:via-blue-900 dark:to-indigo-900">
      {/* Top Header */}
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b">
        <div className="flex items-center justify-between p-4">
          {/* Child Mode Toggle */}
          <div className="flex items-center gap-2">
            <Baby className="h-6 w-6 text-purple-500" />
            <Badge className="bg-purple-500 text-white">وضع الأطفال</Badge>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Sound Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMuted(!isMuted)}
              className="text-gray-600 hover:text-gray-900"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="text-gray-600 hover:text-gray-900"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            {/* Parent Mode */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowParentMode(true)}
              className="border-orange-300 text-orange-600 hover:bg-orange-50"
            >
              <User className="h-4 w-4 ml-1" />
              وضع الوالدين
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="pb-20">
        {children}
      </main>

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
              <div className="text-center space-y-4">
                <Settings className="h-16 w-16 mx-auto text-orange-500" />
                <h2 className="text-xl font-bold">وضع الوالدين</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  هذا الوضع مخصص للوالدين لإدارة إعدادات الطفل
                </p>
                <div className="space-y-2">
                  <Button 
                    onClick={() => setLocation('/')}
                    className="w-full bg-orange-500 hover:bg-orange-600"
                  >
                    الانتقال للوضع العادي
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowParentMode(false)}
                    className="w-full"
                  >
                    البقاء في وضع الأطفال
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}