import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator, PiggyBank, Star, Gift, Heart, Sparkles, Trophy, Coins, Baby, User, Sun, Moon, Lock, Eye, EyeOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function ChildrenSavingsCalculator() {
  const [monthlyAllowance, setMonthlyAllowance] = useState("");
  const [toyPrice, setToyPrice] = useState("");
  const [savingMonths, setSavingMonths] = useState("");
  const [result, setResult] = useState<{
    monthlyAmount: number;
    feasible: boolean;
    emoji: string;
    message: string;
  } | null>(null);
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

  const calculateKidsSavings = () => {
    const allowance = parseFloat(monthlyAllowance);
    const price = parseFloat(toyPrice);
    const months = parseFloat(savingMonths);

    if (!allowance || !price || !months || allowance <= 0 || price <= 0 || months <= 0) {
      return;
    }

    const monthlyAmount = price / months;
    const feasible = monthlyAmount <= (allowance * 0.7); // Kids should save max 70% of allowance

    let emoji = "";
    let message = "";

    if (feasible) {
      if (monthlyAmount <= (allowance * 0.3)) {
        emoji = "🌟";
        message = "رائع جداً! هذه خطة ممتازة وسهلة التنفيذ!";
      } else {
        emoji = "👍";
        message = "خطة جيدة! يمكنك تحقيق هدفك بالصبر!";
      }
    } else {
      emoji = "🤔";
      message = "هممم... قد نحتاج لخطة أفضل أو وقت أطول!";
    }

    setResult({
      monthlyAmount,
      feasible,
      emoji,
      message
    });
  };

  const resetCalculator = () => {
    setMonthlyAllowance("");
    setToyPrice("");
    setSavingMonths("");
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-indigo-900 dark:via-purple-900 dark:to-blue-900 transition-all duration-1000 ease-in-out">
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
      
      <div className="p-4 space-y-6">
      {/* Simple Header */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center transform hover:scale-110 transition-all duration-300 shadow-lg">
          <Calculator className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-bounce" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
          حاسبة الادخار الذكية
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-base">
          احسب كم تحتاج لتوفير كل شهر لتحقيق هدفك
        </p>
      </div>

      {/* Calculator Form */}
      <Card className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg rounded-lg transition-all duration-1000 ease-in-out transform hover:scale-105 hover:shadow-2xl">
        <CardHeader className="bg-blue-50 dark:bg-blue-900/20 border-b border-gray-200 dark:border-gray-700">
          <CardTitle className="flex items-center gap-2 text-lg text-gray-800 dark:text-gray-100">
            <PiggyBank className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            حاسبة التوفير الشخصية
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Allowance Input */}
          <div className="space-y-4">
            <Label className="text-2xl font-bold text-purple-800 dark:text-purple-200 flex items-center gap-3">
              <Coins className="w-8 h-8 text-yellow-500" />
              كم مصروفك الشهري؟ 💰
            </Label>
            <div className="relative">
              <Input
                type="number"
                placeholder="مثال: 50"
                value={monthlyAllowance}
                onChange={(e) => setMonthlyAllowance(e.target.value)}
                className="text-2xl p-6 pr-16 border-4 border-yellow-300 focus:border-yellow-500 rounded-2xl bg-yellow-50 dark:bg-yellow-900/20 font-bold text-center"
              />
              <span className="absolute left-6 top-1/2 transform -translate-y-1/2 text-yellow-600 font-bold text-xl">
                ريال 🪙
              </span>
            </div>
          </div>

          {/* Toy Price Input */}
          <div className="space-y-4">
            <Label className="text-2xl font-bold text-purple-800 dark:text-purple-200 flex items-center gap-3">
              <Gift className="w-8 h-8 text-red-500" />
              كم سعر اللعبة اللي تبيها؟ 🎁
            </Label>
            <div className="relative">
              <Input
                type="number"
                placeholder="مثال: 200"
                value={toyPrice}
                onChange={(e) => setToyPrice(e.target.value)}
                className="text-2xl p-6 pr-16 border-4 border-red-300 focus:border-red-500 rounded-2xl bg-red-50 dark:bg-red-900/20 font-bold text-center"
              />
              <span className="absolute left-6 top-1/2 transform -translate-y-1/2 text-red-600 font-bold text-xl">
                ريال 🎁
              </span>
            </div>
          </div>

          {/* Duration Input */}
          <div className="space-y-4">
            <Label className="text-2xl font-bold text-purple-800 dark:text-purple-200 flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-blue-500" />
              في كم شهر تبي تشتريها؟ ⏰
            </Label>
            <div className="relative">
              <Input
                type="number"
                placeholder="مثال: 4"
                value={savingMonths}
                onChange={(e) => setSavingMonths(e.target.value)}
                className="text-2xl p-6 pr-16 border-4 border-blue-300 focus:border-blue-500 rounded-2xl bg-blue-50 dark:bg-blue-900/20 font-bold text-center"
              />
              <span className="absolute left-6 top-1/2 transform -translate-y-1/2 text-blue-600 font-bold text-xl">
                شهر 📅
              </span>
            </div>
          </div>

          {/* Fun Calculate Button */}
          <div className="flex gap-4 pt-6">
            <Button
              onClick={calculateKidsSavings}
              disabled={!monthlyAllowance || !toyPrice || !savingMonths}
              className="flex-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white font-bold py-6 text-xl rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <Calculator className="w-6 h-6 ml-2" />
              🎯 احسب الآن!
            </Button>
            <Button
              onClick={resetCalculator}
              className="px-8 py-6 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-2xl"
            >
              🔄 من جديد
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Magical Results */}
      {result && (
        <Card className={`border-4 shadow-2xl rounded-3xl overflow-hidden transform scale-105 transition-all duration-500 ${
          result.feasible 
            ? 'border-green-400 bg-green-100 dark:bg-green-900/30' 
            : 'border-orange-400 bg-orange-100 dark:bg-orange-900/30'
        }`}>
          <CardHeader className={`text-white ${
            result.feasible 
              ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
              : 'bg-gradient-to-r from-orange-400 to-yellow-500'
          }`}>
            <CardTitle className="flex items-center gap-4 text-2xl justify-center">
              <span className="text-4xl">{result.emoji}</span>
              {result.feasible ? "يالله! نجحت الخطة!" : "خلنا نفكر أكثر!"}
              <span className="text-4xl">{result.emoji}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            {/* Big Result */}
            <div className="text-center bg-white dark:bg-gray-800 p-8 rounded-3xl border-4 border-purple-300 shadow-inner">
              <div className="text-6xl font-bold text-purple-800 dark:text-purple-200 mb-4 animate-pulse">
                {result.monthlyAmount.toFixed(0)} ريال
              </div>
              <p className="text-xl text-purple-600 dark:text-purple-300 font-bold">
                🏦 اللي لازم تدخرها كل شهر
              </p>
            </div>

            {/* Fun Message */}
            <div className={`p-6 rounded-3xl border-4 ${
              result.feasible 
                ? 'bg-green-200 dark:bg-green-800/50 border-green-400'
                : 'bg-orange-200 dark:bg-orange-800/50 border-orange-400'
            }`}>
              <p className="text-xl font-bold text-center text-gray-800 dark:text-gray-200">
                {result.message}
              </p>
            </div>

            {/* Fun Tips */}
            <div className="bg-purple-100 dark:bg-purple-900/30 p-6 rounded-3xl border-4 border-purple-300">
              <h3 className="font-bold text-xl text-purple-800 dark:text-purple-200 mb-4 flex items-center gap-2">
                <Heart className="w-6 h-6 text-red-500" />
                نصائح سحرية للادخار! ✨
              </h3>
              <div className="space-y-3 text-purple-700 dark:text-purple-300">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🌟</span>
                  <p className="font-medium">ضع فلوسك في حصالة جميلة كل يوم!</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🎯</span>
                  <p className="font-medium">ارسم صورة اللعبة وعلقها عند الحصالة!</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🏆</span>
                  <p className="font-medium">امدح نفسك كل ما تدخر مبلغ!</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Button 
                onClick={() => window.location.href = '/children/piggy-bank'}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-4 text-lg rounded-2xl font-bold"
              >
                <Trophy className="w-5 h-5 ml-2" />
                🏦 روح للحصالة!
              </Button>
              <Button 
                onClick={resetCalculator}
                className="px-8 py-4 bg-purple-200 hover:bg-purple-300 text-purple-800 font-bold rounded-2xl"
              >
                🎮 حاسبة جديدة
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Fun Decoration */}
      <div className="fixed top-4 right-4 text-4xl animate-spin">🌟</div>
      <div className="fixed top-20 left-4 text-3xl animate-bounce">🎁</div>
      <div className="fixed bottom-20 right-8 text-3xl animate-pulse">💖</div>
      <div className="fixed bottom-4 left-8 text-4xl animate-spin">⭐</div>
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