import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  PiggyBank, 
  Coins, 
  Plus, 
  Minus,
  Heart,
  Star,
  Gift,
  Sparkles,
  TrendingUp,
  Baby,
  User,
  Sun,
  Moon,
  Lock,
  Eye,
  EyeOff
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function ChildrenPiggyBank() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [amount, setAmount] = useState("");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showParentMode, setShowParentMode] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  // Apply theme changes with playful animation
  useEffect(() => {
    const html = document.documentElement;
    
    if (isDarkMode) {
      html.style.transition = 'background-color 0.8s ease-in-out';
      html.classList.add('dark');
      document.body.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      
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

  // Fetch balance and savings data
  const { data: savingsData = {
    balance: 0,
    todaySavings: 0,
    weekSavings: 0,
    monthSavings: 0,
    totalSavings: 0,
    streak: 0
  } } = useQuery({
    queryKey: ["/api/children/savings"],
    enabled: !!user,
  }) as { data: {
    balance: number;
    todaySavings: number;
    weekSavings: number;
    monthSavings: number;
    totalSavings: number;
    streak: number;
  }};

  // Add money mutation
  const addMoneyMutation = useMutation({
    mutationFn: async (amount: number) => {
      return apiRequest(`/api/children/add-money`, "POST", { amount });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/children/savings"] });
      toast({
        title: "رائع! 🎉",
        description: `تم إضافة ${selectedAmount || amount} ريال إلى حصالتك!`,
      });
      setAmount("");
      setSelectedAmount(null);
    },
  });

  // Spend money mutation
  const spendMoneyMutation = useMutation({
    mutationFn: async (amount: number) => {
      return apiRequest(`/api/children/spend-money`, "POST", { amount });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/children/savings"] });
      toast({
        title: "تم الصرف",
        description: `تم صرف ${selectedAmount || amount} ريال من حصالتك`,
        variant: "destructive",
      });
      setAmount("");
      setSelectedAmount(null);
    },
  });

  const quickAmounts = [5, 10, 20, 50];

  const handleAddMoney = () => {
    const finalAmount = selectedAmount || parseFloat(amount);
    if (finalAmount && finalAmount > 0) {
      addMoneyMutation.mutate(finalAmount);
    }
  };

  const handleSpendMoney = () => {
    const finalAmount = selectedAmount || parseFloat(amount);
    if (finalAmount && finalAmount > 0 && finalAmount <= savingsData.balance) {
      spendMoneyMutation.mutate(finalAmount);
    } else if (finalAmount > savingsData.balance) {
      toast({
        title: "عذراً!",
        description: "ليس لديك رصيد كافي في حصالتك",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-purple-900 dark:via-blue-900 dark:to-indigo-900 transition-all duration-1000 ease-in-out">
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
                <div className="w-16 h-8 bg-gradient-to-r from-yellow-300 to-orange-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:from-indigo-600 peer-checked:to-purple-700 transition-all duration-500 shadow-lg group-hover:scale-105 transform"></div>
                
                <div className="absolute left-1 top-1 w-6 h-6 bg-white rounded-full transition-all duration-500 peer-checked:translate-x-8 shadow-md flex items-center justify-center overflow-hidden">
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
                  
                  <div className={`absolute transition-all duration-300 ${isDarkMode ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}>
                    <div className="w-3 h-3 bg-indigo-600 rounded-full relative overflow-hidden">
                      <div className="absolute w-2 h-2 bg-white rounded-full top-0.5 right-0.5 opacity-90"></div>
                      <div className="absolute w-1 h-1 bg-white rounded-full top-1 right-1 opacity-70"></div>
                    </div>
                  </div>
                </div>
                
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
      
      <div className="container mx-auto p-4 space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500 dark:from-purple-600 dark:via-indigo-600 dark:to-blue-700 border-0 text-white transition-all duration-1000 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-2xl">
        <CardContent className="p-6">
          <div className="text-center">
            <PiggyBank className="h-20 w-20 mx-auto mb-4 animate-bounce" />
            <h1 className="text-3xl font-bold mb-2">حصالتي الذكية</h1>
            <p className="text-lg opacity-90">كل ريال مهم لتحقيق أحلامك!</p>
          </div>
        </CardContent>
      </Card>

      {/* Balance Display */}
      <Card className="bg-gradient-to-r from-yellow-300 to-orange-400 dark:from-orange-600 dark:to-yellow-700 border-0 text-white transition-all duration-1000 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-2xl">
        <CardContent className="p-8">
          <div className="text-center">
            <Coins className="h-16 w-16 mx-auto mb-4" />
            <div className="text-5xl font-bold mb-2">
              {savingsData.balance.toFixed(2)}
            </div>
            <div className="text-xl opacity-90 mb-4">ريال في حصالتي</div>
            
            {savingsData.streak > 0 && (
              <div className="flex items-center justify-center gap-2">
                <Star className="h-5 w-5 text-yellow-200" />
                <span className="text-lg">{savingsData.streak} يوم توفير متتالي!</span>
                <Star className="h-5 w-5 text-yellow-200" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-bold text-green-600">{savingsData.todaySavings}</div>
            <div className="text-sm text-green-700 dark:text-green-300">وفرت اليوم</div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4 text-center">
            <Sparkles className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-bold text-blue-600">{savingsData.weekSavings}</div>
            <div className="text-sm text-blue-700 dark:text-blue-300">هذا الأسبوع</div>
          </CardContent>
        </Card>
      </div>

      {/* Amount Input */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-xl">كم تريد أن تضيف أو تصرف؟</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Quick Amount Buttons */}
          <div className="grid grid-cols-2 gap-2">
            {quickAmounts.map((quickAmount) => (
              <Button
                key={quickAmount}
                variant={selectedAmount === quickAmount ? "default" : "outline"}
                onClick={() => {
                  setSelectedAmount(quickAmount);
                  setAmount(quickAmount.toString());
                }}
                className={`h-12 text-lg font-bold ${
                  selectedAmount === quickAmount 
                    ? 'bg-purple-500 hover:bg-purple-600' 
                    : 'border-purple-300 text-purple-600 hover:bg-purple-50'
                }`}
              >
                {quickAmount} ريال
              </Button>
            ))}
          </div>

          {/* Custom Amount Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">أو أدخل مبلغ آخر:</label>
            <Input
              type="number"
              placeholder="أدخل المبلغ..."
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setSelectedAmount(null);
              }}
              className="text-lg h-12 text-center"
            />
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <Button 
          size="lg" 
          onClick={handleAddMoney}
          disabled={(!amount && !selectedAmount) || addMoneyMutation.isPending}
          className="h-16 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold text-lg"
        >
          <Plus className="h-6 w-6 ml-2" />
          أضف للحصالة
        </Button>
        <Button 
          size="lg" 
          variant="destructive"
          onClick={handleSpendMoney}
          disabled={(!amount && !selectedAmount) || spendMoneyMutation.isPending}
          className="h-16 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold text-lg"
        >
          <Minus className="h-6 w-6 ml-2" />
          اصرف من الحصالة
        </Button>
      </div>

      {/* Motivation Section */}
      <Card className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 border-purple-200 dark:border-purple-800">
        <CardContent className="p-6 text-center">
          <Heart className="h-12 w-12 mx-auto mb-4 text-purple-500" />
          <h3 className="text-xl font-bold text-purple-700 dark:text-purple-300 mb-2">
            أحسنت!
          </h3>
          <p className="text-purple-600 dark:text-purple-400 mb-4">
            كل ريال تدخره يقربك خطوة من تحقيق أحلامك الكبيرة
          </p>
          
          {/* Progress towards next milestone */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-purple-600 dark:text-purple-400">
              <span>الهدف التالي: 100 ريال</span>
              <span>{Math.min(100, savingsData.balance)} / 100</span>
            </div>
            <Progress 
              value={Math.min(100, (savingsData.balance / 100) * 100)} 
              className="h-3"
            />
          </div>

          {savingsData.balance >= 100 && (
            <Badge className="mt-4 bg-yellow-500 text-white text-lg px-4 py-2">
              <Gift className="h-4 w-4 ml-1" />
              استحققت مكافأة! 🎉
            </Badge>
          )}
        </CardContent>
      </Card>

      {/* Fun Facts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Star className="h-5 w-5 text-yellow-500" />
            هل تعلم؟
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              💡 لو وفرت 10 ريال كل يوم، ستجمع 3650 ريال في السنة!
            </div>
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              🌱 التوفير المبكر يعلمك قيمة المال وأهمية التخطيط
            </div>
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              ✨ كل ريال توفره اليوم يمكن أن يساعدك في شراء شيء مهم غداً
            </div>
          </div>
        </CardContent>
      </Card>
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
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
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