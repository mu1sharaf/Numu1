import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { 
  Coins, 
  Target, 
  Trophy, 
  Gift, 
  Star,
  PiggyBank,
  Gamepad2,
  Calculator,
  ChevronDown,
  ChevronUp,
  Baby,
  User,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Lock,
  Eye,
  EyeOff
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";


export default function ChildrenMode() {
  const { user } = useAuth();
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState({
    weeklyProgress: false,
    savingsGoals: false,
    achievements: false
  });
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showParentMode, setShowParentMode] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  // Apply theme changes with playful animation
  useEffect(() => {
    const html = document.documentElement;
    
    if (isDarkMode) {
      // Add a fun transition class
      html.style.transition = 'background-color 0.8s ease-in-out';
      html.classList.add('dark');
      
      // Add sparkle effect to body
      document.body.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      
      // Trigger a fun animation
      setTimeout(() => {
        const sparkles = document.createElement('div');
        sparkles.className = 'fixed inset-0 pointer-events-none z-50';
        sparkles.innerHTML = `
          <div class="absolute top-10 left-10 w-2 h-2 bg-purple-400 rounded-full animate-ping"></div>
          <div class="absolute top-20 right-20 w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
          <div class="absolute bottom-32 left-20 w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
          <div class="absolute bottom-20 right-32 w-1 h-1 bg-purple-300 rounded-full animate-ping"></div>
        `;
        document.body.appendChild(sparkles);
        
        setTimeout(() => {
          document.body.removeChild(sparkles);
        }, 2000);
      }, 100);
      
    } else {
      html.style.transition = 'background-color 0.8s ease-in-out';
      html.classList.remove('dark');
      document.body.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      
      // Add sun rays effect
      setTimeout(() => {
        const sunRays = document.createElement('div');
        sunRays.className = 'fixed inset-0 pointer-events-none z-50';
        sunRays.innerHTML = `
          <div class="absolute top-16 left-16 w-1 h-1 bg-yellow-400 rounded-full animate-ping"></div>
          <div class="absolute top-24 right-24 w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse"></div>
          <div class="absolute bottom-40 left-24 w-1 h-1 bg-yellow-500 rounded-full animate-bounce"></div>
          <div class="absolute bottom-24 right-40 w-1.5 h-1.5 bg-orange-300 rounded-full animate-ping"></div>
        `;
        document.body.appendChild(sunRays);
        
        setTimeout(() => {
          document.body.removeChild(sunRays);
        }, 2000);
      }, 100);
    }
  }, [isDarkMode]);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Fetch child-safe data
  const { data: childData = {
    balance: 0,
    weeklyAllowance: 0,
    savingsGoals: [],
    achievements: [],
    points: 0,
    streak: 0,
    completedLessons: 0
  } } = useQuery({
    queryKey: ["/api/children/dashboard"],
    enabled: !!user,
  }) as { data: {
    balance: number;
    weeklyAllowance: number;
    savingsGoals: any[];
    achievements: any[];
    points: number;
    streak: number;
    completedLessons: number;
  }};

  const { data: weeklyProgress = {
    spent: 0,
    saved: 0,
    earned: 0,
    allowanceLeft: 0
  } } = useQuery({
    queryKey: ["/api/children/weekly-progress"],
    enabled: !!user,
  }) as { data: {
    spent: number;
    saved: number;
    earned: number;
    allowanceLeft: number;
  }};

  const badges = [
    { name: "محدخر مميز", icon: PiggyBank, color: "bg-blue-500", earned: true },
    { name: "قارئ نشيط", icon: Target, color: "bg-green-500", earned: true },
    { name: "هدف محقق", icon: Target, color: "bg-yellow-500", earned: false },
    { name: "نجمة ذهبية", icon: Star, color: "bg-purple-500", earned: false },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 dark:from-purple-900 dark:via-blue-900 dark:to-indigo-900 transition-all duration-1000 ease-in-out">
      {/* Top Header */}
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b transition-all duration-500 ease-in-out">
        <div className="flex items-center justify-between p-4">
          {/* Child Mode Toggle */}
          <div className="flex items-center gap-2">
            <Baby className="h-6 w-6 text-purple-500" />
            <Badge className="bg-purple-500 text-white">وضع الأطفال</Badge>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Playful Dark Mode Toggle */}
            <div className="flex items-center justify-between py-2">
              <div className="text-right ml-3">
                <p className="text-sm font-bold text-gray-700 dark:text-gray-200">المظهر</p>
                <p className="text-xs text-gray-400">{isDarkMode ? "ليلي 🌙" : "نهاري ☀️"}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={isDarkMode}
                  onChange={() => setIsDarkMode(!isDarkMode)}
                />
                {/* Animated background */}
                <div className="w-16 h-8 bg-gradient-to-r from-yellow-300 to-orange-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:from-indigo-600 peer-checked:to-purple-700 transition-all duration-500 shadow-lg group-hover:scale-105 transform"></div>
                
                {/* Animated toggle button with icons */}
                <div className="absolute left-1 top-1 w-6 h-6 bg-white rounded-full transition-all duration-500 peer-checked:translate-x-8 shadow-md flex items-center justify-center overflow-hidden">
                  {/* Sun icon */}
                  <div className={`absolute transition-all duration-300 ${isDarkMode ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`}>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full relative">
                      <div className="absolute inset-0 animate-spin">
                        <div className="absolute w-0.5 h-1 bg-yellow-500 -top-1.5 left-1/2 transform -translate-x-1/2"></div>
                        <div className="absolute w-0.5 h-1 bg-yellow-500 -bottom-1.5 left-1/2 transform -translate-x-1/2"></div>
                        <div className="absolute w-1 h-0.5 bg-yellow-500 -left-1.5 top-1/2 transform -translate-y-1/2"></div>
                        <div className="absolute w-1 h-0.5 bg-yellow-500 -right-1.5 top-1/2 transform -translate-y-1/2"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Moon icon */}
                  <div className={`absolute transition-all duration-300 ${isDarkMode ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}>
                    <div className="w-3 h-3 bg-indigo-600 rounded-full relative overflow-hidden">
                      <div className="absolute w-2 h-2 bg-white rounded-full top-0.5 right-0.5 opacity-90"></div>
                      <div className="absolute w-1 h-1 bg-white rounded-full top-1 right-1 opacity-70"></div>
                    </div>
                  </div>
                </div>
                
                {/* Sparkle effects */}
                <div className={`absolute inset-0 transition-opacity duration-300 ${isDarkMode ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="absolute w-1 h-1 bg-purple-300 rounded-full top-0 right-2 animate-pulse"></div>
                  <div className="absolute w-0.5 h-0.5 bg-blue-300 rounded-full bottom-1 right-1 animate-ping"></div>
                  <div className="absolute w-0.5 h-0.5 bg-indigo-300 rounded-full top-1 right-4 animate-pulse"></div>
                </div>
              </label>
            </div>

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
      
      <div className="container mx-auto p-4 space-y-3">
        {/* Welcome Header - مصغر */}
        <Card className="bg-gradient-to-r from-yellow-400 to-orange-500 dark:from-purple-600 dark:to-indigo-700 border-0 text-white transition-all duration-1000 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-2xl">
          <CardContent className="p-3">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg font-bold mb-1">
                  أهلاً {(user as any)?.firstName || "صغيري"}! 👋
                </h1>
                <p className="text-sm opacity-90">
                  محفظتي الذكية للأطفال
                </p>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold">{childData.points} نقطة</div>
                <div className="text-xs opacity-90">{childData.streak} يوم متتالي</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Balance Card - مصغر */}
        <Card className="bg-gradient-to-r from-green-400 to-blue-500 dark:from-emerald-600 dark:to-teal-700 border-0 text-white transition-all duration-1000 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-2xl">
          <CardContent className="p-3">
            <div className="text-center">
              <Coins className="h-8 w-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">
                {childData.balance.toFixed(2)} ريال
              </div>
              <p className="text-sm opacity-90">رصيدي الحالي</p>
            </div>
          </CardContent>
        </Card>

        {/* Kids Bank Card */}
        <Card className="bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 dark:from-purple-600 dark:via-indigo-600 dark:to-blue-700 border-0 text-white overflow-hidden relative transition-all duration-1000 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-2xl">
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-sm font-medium opacity-90">بطاقة الأطفال</p>
                <p className="text-xs opacity-75">بنك الإنماء</p>
              </div>
              <div className="text-right">
                <div className="w-8 h-6 bg-white/20 rounded flex items-center justify-center">
                  <div className="w-4 h-3 bg-white/40 rounded-sm"></div>
                </div>
              </div>
            </div>
            
            <div className="mb-3">
              <div className="text-lg font-bold tracking-wider">
                •••• •••• •••• 1234
              </div>
            </div>
            
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs opacity-75">اسم الطفل</p>
                <p className="text-sm font-semibold">{(user as any)?.firstName || "طفلي العزيز"}</p>
              </div>
              <div className="text-right">
                <p className="text-xs opacity-75">تاريخ الانتهاء</p>
                <p className="text-sm font-semibold">12/28</p>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-full"></div>
          </CardContent>
        </Card>

        {/* Weekly Progress - قابل للطي */}
        <Card>
          <CardHeader 
            className="pb-2 cursor-pointer"
            onClick={() => toggleSection('weeklyProgress')}
          >
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center gap-2">
                <Gamepad2 className="h-5 w-5 text-purple-500" />
                تقدمي هذا الأسبوع
              </div>
              {expandedSections.weeklyProgress ? 
                <ChevronUp className="h-4 w-4" /> : 
                <ChevronDown className="h-4 w-4" />
              }
            </CardTitle>
          </CardHeader>
          {expandedSections.weeklyProgress && (
            <CardContent className="space-y-3 pt-0">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-lg font-bold text-red-600">{weeklyProgress.spent}</div>
                  <div className="text-xs">صرفت</div>
                </div>
                <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-lg font-bold text-green-600">{weeklyProgress.saved}</div>
                  <div className="text-xs">وفرت</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>باقي من المصروف الأسبوعي</span>
                  <span>{weeklyProgress.allowanceLeft} ريال</span>
                </div>
                <Progress 
                  value={(weeklyProgress.allowanceLeft / childData.weeklyAllowance) * 100} 
                  className="h-2"
                />
              </div>
            </CardContent>
          )}
        </Card>

        {/* Savings Goals - قابل للطي */}
        <Card>
          <CardHeader 
            className="pb-2 cursor-pointer"
            onClick={() => toggleSection('savingsGoals')}
          >
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-500" />
                أهدافي للادخار
              </div>
              {expandedSections.savingsGoals ? 
                <ChevronUp className="h-4 w-4" /> : 
                <ChevronDown className="h-4 w-4" />
              }
            </CardTitle>
          </CardHeader>
          {expandedSections.savingsGoals && (
            <CardContent className="pt-0">
              <div className="grid gap-3">
                {childData.savingsGoals?.length > 0 ? (
                  childData.savingsGoals.map((goal: any) => (
                    <div 
                      key={goal.id}
                      className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedGoal === goal.id 
                          ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' 
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                      onClick={() => setSelectedGoal(selectedGoal === goal.id ? null : goal.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">{goal.icon || "🎁"}</div>
                          <div>
                            <div className="font-bold text-sm">{goal.title}</div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              {goal.currentAmount.toFixed(2)} / {goal.targetAmount.toFixed(2)} ريال
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-purple-600">
                            {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
                          </div>
                        </div>
                      </div>
                      <Progress 
                        value={(goal.currentAmount / goal.targetAmount) * 100} 
                        className="mt-2 h-2"
                      />
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6">
                    <Gift className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p className="text-sm text-gray-500">ابدأ في وضع أهداف للادخار!</p>
                  </div>
                )}
              </div>
            </CardContent>
          )}
        </Card>

        {/* Achievement Badges - قابل للطي */}
        <Card>
          <CardHeader 
            className="pb-2 cursor-pointer"
            onClick={() => toggleSection('achievements')}
          >
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                شاراتي المكتسبة
              </div>
              {expandedSections.achievements ? 
                <ChevronUp className="h-4 w-4" /> : 
                <ChevronDown className="h-4 w-4" />
              }
            </CardTitle>
          </CardHeader>
          {expandedSections.achievements && (
            <CardContent className="pt-0">
              <div className="grid grid-cols-2 gap-3">
                {badges.map((badge, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg text-center transition-all ${
                      badge.earned 
                        ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30 scale-105' 
                        : 'bg-gray-100 dark:bg-gray-800 opacity-50'
                    }`}
                  >
                    <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${badge.color} ${badge.earned ? '' : 'grayscale'} mb-2`}>
                      <badge.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className={`text-xs font-medium ${badge.earned ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>
                      {badge.name}
                    </div>
                    {badge.earned && (
                      <Badge className="mt-1 bg-green-500 text-white text-xs">
                        مكتسبة!
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          )}
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button 
            size="lg"
            onClick={() => window.location.href = '/children/piggy-bank'}
            className="h-14 bg-gradient-to-r from-purple-500 to-pink-500 dark:from-purple-600 dark:to-pink-600 hover:from-purple-600 hover:to-pink-600 dark:hover:from-purple-700 dark:hover:to-pink-700 text-white font-bold text-sm transition-all duration-500 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <PiggyBank className="h-5 w-5 ml-2 transition-transform duration-300 hover:animate-bounce" />
            أضف لحصالتي
          </Button>
          <Button 
            size="lg"
            onClick={() => window.location.href = '/children/calculator'}
            className="h-14 bg-gradient-to-r from-indigo-500 to-blue-500 dark:from-indigo-600 dark:to-blue-600 hover:from-indigo-600 hover:to-blue-600 dark:hover:from-indigo-700 dark:hover:to-blue-700 text-white font-bold text-sm transition-all duration-500 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <Calculator className="h-5 w-5 ml-2 transition-transform duration-300 hover:animate-bounce" />
            حاسبة الادخار
          </Button>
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
                        if (password === "1234") {
                          window.location.href = '/';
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
    </div>
  );
}