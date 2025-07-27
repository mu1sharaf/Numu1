import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator, PiggyBank, Star, Gift, Heart, Sparkles, Trophy, Coins } from "lucide-react";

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
    <div className="p-4 space-y-6 bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 dark:from-pink-900/20 dark:via-purple-900/20 dark:to-blue-900/20 min-h-screen">
      {/* Cute Header */}
      <div className="text-center mb-6">
        <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center animate-bounce">
          <Calculator className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-purple-800 dark:text-purple-200 mb-2">
          🧮 حاسبة الادخار السحرية 
        </h1>
        <p className="text-purple-600 dark:text-purple-300 text-lg">
          احسب كم تحتاج لشراء لعبتك المفضلة! 🎁
        </p>
      </div>

      {/* Fun Calculator Form */}
      <Card className="border-4 border-pink-300 bg-white/90 dark:bg-gray-800/90 shadow-2xl rounded-3xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 text-white">
          <CardTitle className="flex items-center gap-3 text-xl justify-center">
            <PiggyBank className="w-8 h-8" />
            دعنا نحسب معاً! 
            <Star className="w-8 h-8" />
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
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
  );
}