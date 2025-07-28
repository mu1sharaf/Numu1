import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import ChildrenLayout from "@/components/ChildrenLayout";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { formatCurrency } from "@/lib/utils";
import { Target, Plus, TrendingUp, Calendar, CheckCircle, Gift, Star, Heart, Baby, User, Sun, Moon, Lock, Eye, EyeOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function ChildrenGoals() {
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false);
  const [goalTitle, setGoalTitle] = useState("");
  const [goalTitleAr, setGoalTitleAr] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [emoji, setEmoji] = useState("🎯");
  const { toast } = useToast();
  const queryClient = useQueryClient();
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

  const { data: savingsGoals = [] } = useQuery({
    queryKey: ["/api/savings-goals"],
    queryFn: () => fetch("/api/savings-goals?walletType=child").then(res => res.json()),
  });

  const createGoalMutation = useMutation({
    mutationFn: async (data: any) => {
      await apiRequest("POST", "/api/savings-goals", { ...data, walletType: "child" });
    },
    onSuccess: () => {
      toast({
        title: "تم إنشاء الهدف! 🎉",
        description: "تم إضافة هدف الادخار الجديد بنجاح",
      });
      setIsAddGoalOpen(false);
      resetForm();
      queryClient.invalidateQueries({ queryKey: ["/api/savings-goals"] });
    },
    onError: (error) => {
      toast({
        title: "حدث خطأ 😞",
        description: "حدث خطأ أثناء إنشاء هدف الادخار",
        variant: "destructive",
      });
    },
  });

  const addToGoalMutation = useMutation({
    mutationFn: async ({ goalId, amount }: { goalId: string; amount: string }) => {
      await apiRequest("PATCH", `/api/savings-goals/${goalId}/add`, { amount });
    },
    onSuccess: () => {
      toast({
        title: "رائع! 🌟",
        description: "تم إضافة المبلغ إلى هدفك بنجاح",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/savings-goals"] });
    },
    onError: (error) => {
      toast({
        title: "حدث خطأ 😞",
        description: "حدث خطأ أثناء إضافة المبلغ",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setGoalTitle("");
    setGoalTitleAr("");
    setTargetAmount("");
    setEmoji("🎯");
  };

  const handleCreateGoal = () => {
    if (!goalTitle || !targetAmount) {
      toast({
        title: "معلومات ناقصة",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive",
      });
      return;
    }

    const amount = parseFloat(targetAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({
        title: "مبلغ غير صحيح",
        description: "يرجى إدخال مبلغ صحيح",
        variant: "destructive",
      });
      return;
    }

    createGoalMutation.mutate({
      title: goalTitle,
      titleAr: goalTitleAr || goalTitle,
      targetAmount,
      emoji,
    });
  };

  const handleAddToGoal = (goalId: string, amount: string) => {
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      toast({
        title: "مبلغ غير صحيح",
        description: "يرجى إدخال مبلغ صحيح",
        variant: "destructive",
      });
      return;
    }

    addToGoalMutation.mutate({ goalId, amount });
  };

  const emojis = ["🎯", "🎮", "🧸", "🚲", "📱", "🎨", "🎸", "⚽", "🍭", "🎂"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-purple-900 dark:via-indigo-900 dark:to-blue-900 transition-all duration-1000 ease-in-out">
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
      
      <div className="container mx-auto p-4 space-y-6 pb-24">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <Target className="w-8 h-8 text-purple-500" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              أهدافي المالية
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            حدد أهدافك وادخر من أجلها! 💪
          </p>
        </div>

        {/* Add New Goal Dialog */}
        <Dialog open={isAddGoalOpen} onOpenChange={setIsAddGoalOpen}>
          <DialogTrigger asChild>
            <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 rounded-2xl h-14 text-lg">
              <Plus className="w-6 h-6 mr-2" />
              إضافة هدف جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md mx-auto rounded-3xl">
            <DialogHeader>
              <DialogTitle className="text-center text-2xl text-purple-600">
                🎯 هدف جديد
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="goalTitle" className="text-lg font-medium">اسم الهدف</Label>
                <Input
                  id="goalTitle"
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  placeholder="مثال: شراء دراجة جديدة"
                  className="rounded-xl border-2 h-12 text-lg"
                />
              </div>

              <div>
                <Label htmlFor="targetAmount" className="text-lg font-medium">المبلغ المطلوب</Label>
                <Input
                  id="targetAmount"
                  type="number"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  placeholder="200"
                  className="rounded-xl border-2 h-12 text-lg"
                />
              </div>

              <div>
                <Label className="text-lg font-medium">اختر رمز تعبيري</Label>
                <div className="grid grid-cols-5 gap-2 mt-2">
                  {emojis.map((em) => (
                    <Button
                      key={em}
                      variant={emoji === em ? "default" : "outline"}
                      className={`h-12 text-2xl rounded-xl ${
                        emoji === em 
                          ? "bg-purple-500 hover:bg-purple-600" 
                          : "hover:bg-purple-100"
                      }`}
                      onClick={() => setEmoji(em)}
                    >
                      {em}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2 pt-4">
                <Button
                  onClick={handleCreateGoal}
                  disabled={createGoalMutation.isPending}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl h-12"
                >
                  {createGoalMutation.isPending ? "جاري الإنشاء..." : "إنشاء الهدف"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsAddGoalOpen(false)}
                  className="flex-1 rounded-xl h-12"
                >
                  إلغاء
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Goals List */}
        {savingsGoals.length === 0 ? (
          <Card className="border-2 border-dashed border-purple-300 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-3xl">
            <CardContent className="p-8 text-center">
              <Target className="w-16 h-16 text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-purple-600 mb-2">
                لا توجد أهداف بعد!
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                أنشئ أول هدف لك وابدأ رحلة الادخار! ✨
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {savingsGoals.map((goal: any) => {
              const progress = (parseFloat(goal.currentAmount) / parseFloat(goal.targetAmount)) * 100;
              const isCompleted = progress >= 100;

              return (
                <Card key={goal.id} className={`rounded-3xl border-2 overflow-hidden ${
                  isCompleted 
                    ? "border-green-300 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30"
                    : "border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30"
                }`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-3 rounded-2xl ${
                          isCompleted ? "bg-green-500" : "bg-purple-500"
                        }`}>
                          <span className="text-2xl">
                            {isCompleted ? "✅" : goal.emoji}
                          </span>
                        </div>
                        <div>
                          <CardTitle className={`text-xl ${
                            isCompleted ? "text-green-700 dark:text-green-300" : "text-purple-700 dark:text-purple-300"
                          }`}>
                            {goal.titleAr || goal.title}
                          </CardTitle>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            الهدف: {formatCurrency(parseFloat(goal.targetAmount))}
                          </p>
                        </div>
                      </div>
                      {isCompleted && (
                        <div className="flex items-center space-x-1 bg-green-500 text-white px-3 py-1 rounded-full">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm font-medium">مكتمل!</span>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {formatCurrency(parseFloat(goal.currentAmount))} / {formatCurrency(parseFloat(goal.targetAmount))}
                        </span>
                        <span className={`text-sm font-bold ${
                          isCompleted ? "text-green-600" : "text-purple-600"
                        }`}>
                          {Math.round(progress)}%
                        </span>
                      </div>
                      <Progress 
                        value={Math.min(progress, 100)} 
                        className={`h-3 rounded-full ${
                          isCompleted ? "bg-green-200" : "bg-purple-200"
                        }`}
                      />
                    </div>

                    {!isCompleted && (
                      <div className="flex space-x-2">
                        <Input
                          type="number"
                          placeholder="مبلغ الإضافة"
                          className="flex-1 rounded-xl border-2 h-10"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              const input = e.target as HTMLInputElement;
                              handleAddToGoal(goal.id, input.value);
                              input.value = '';
                            }
                          }}
                        />
                        <Button
                          onClick={(e) => {
                            const input = (e.target as HTMLElement).parentElement?.querySelector('input') as HTMLInputElement;
                            if (input?.value) {
                              handleAddToGoal(goal.id, input.value);
                              input.value = '';
                            }
                          }}
                          disabled={addToGoalMutation.isPending}
                          className="bg-purple-500 hover:bg-purple-600 text-white rounded-xl px-6"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    )}

                    {isCompleted && (
                      <div className="text-center p-4 bg-green-100 dark:bg-green-900/30 rounded-2xl">
                        <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                        <p className="text-green-700 dark:text-green-300 font-medium">
                          🎉 أحسنت! لقد حققت هدفك! 🎉
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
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