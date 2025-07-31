import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator, Wallet, Star, Gift, Heart, Sparkles, Trophy, Coins } from "lucide-react";
import RiyalSymbol from "@/components/RiyalSymbol";
import LanguageToggle from "@/components/LanguageToggle";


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
        emoji = "";
        message = "رائع جداً! هذه خطة ممتازة وسهلة التنفيذ!";
      } else {
        emoji = "";
        message = "خطة جيدة! يمكنك تحقيق هدفك بالصبر!";
      }
    } else {
      emoji = "";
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
    <div className="p-4 space-y-6 min-h-screen childish-card" style={{
      background: '#FFFFFF',
      position: 'relative'
    }}>
      <LanguageToggle />
      {/* Header Card */}
      <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
        background: 'rgba(255, 255, 255, 0.95)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        color: '#1B263B',
        backdropFilter: 'blur(16px)'
      }}>
        <CardContent className="p-4">
          <div className="text-center">
            <Calculator className="h-12 w-12 mx-auto mb-3" style={{ color: '#00B5A5' }} />
            <h1 className="text-lg font-bold mb-2">حاسبة الادخار الذكية</h1>
            <p className="text-sm opacity-90">احسب كم تحتاج لتوفير كل شهر لتحقيق هدفك</p>
          </div>
        </CardContent>
      </Card>

      {/* Calculator Form */}
      <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
        background: 'rgba(255, 255, 255, 0.95)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        color: '#1B263B',
        backdropFilter: 'blur(16px)'
      }}>
        <CardHeader className="bg-blue-50 dark:bg-blue-900/20 border-b border-gray-200 dark:border-gray-700 py-3">
          <CardTitle className="flex items-center gap-2 text-base text-gray-800 dark:text-gray-100">
            <Calculator className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            حاسبة التوفير الشخصية
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          {/* Allowance Input */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-[#009286] dark:text-purple-200 flex items-center gap-2">
              <Coins className="w-4 h-4 text-yellow-500" />
              كم مصروفك الشهري؟
            </Label>
            <div className="relative">
              <Input
                type="number"
                placeholder="مثال: 50"
                value={monthlyAllowance || ""}
                onChange={(e) => setMonthlyAllowance(e.target.value)}
                className="text-base py-2 px-3 pr-12 border-2 border-yellow-300 focus:border-yellow-500 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 text-center"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600 text-sm font-medium flex items-center gap-1">
                <RiyalSymbol size="sm" />
              </span>
            </div>
          </div>

          {/* Toy Price Input */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-[#009286] dark:text-purple-200 flex items-center gap-2">
              <Gift className="w-4 h-4 text-red-500" />
              كم سعر اللعبة اللي تبيها؟
            </Label>
            <div className="relative">
              <Input
                type="number"
                placeholder="مثال: 200"
                value={toyPrice || ""}
                onChange={(e) => setToyPrice(e.target.value)}
                className="text-base py-2 px-3 pr-12 border-2 border-red-300 focus:border-red-500 rounded-lg bg-red-50 dark:bg-red-900/20 text-center"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600 text-sm font-medium flex items-center gap-1">
                <RiyalSymbol size="sm" />
              </span>
            </div>
          </div>

          {/* Duration Input */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-[#009286] dark:text-purple-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-500" />
              في كم شهر تبي تشتريها؟
            </Label>
            <div className="relative">
              <Input
                type="number"
                placeholder="مثال: 4"
                value={savingMonths || ""}
                onChange={(e) => setSavingMonths(e.target.value)}
                className="text-base py-2 px-3 pr-12 border-2 border-blue-300 focus:border-blue-500 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-center"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-600 text-sm font-medium">
                شهر
              </span>
            </div>
          </div>

          {/* Calculate Button */}
          <div className="flex gap-3 pt-4">
            <Button
              onClick={calculateKidsSavings}
              disabled={!monthlyAllowance || !toyPrice || !savingMonths}
              className="flex-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white font-medium py-2 text-sm rounded-lg shadow-md"
            >
              <Calculator className="w-4 h-4 ml-1" />
              احسب الآن
            </Button>
            <Button
              onClick={resetCalculator}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg text-sm"
            >
              من جديد
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {result && (
        <Card className={`border-2 shadow-lg rounded-lg transition-all duration-300 ${
          result.feasible 
            ? 'border-green-400 bg-green-50 dark:bg-green-900/20' 
            : 'border-orange-400 bg-orange-50 dark:bg-orange-900/20'
        }`}>
          <CardHeader className={`text-white py-3 ${
            result.feasible 
              ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
              : 'bg-gradient-to-r from-orange-400 to-yellow-500'
          }`}>
            <CardTitle className="flex items-center gap-2 text-base justify-center">
              <span className="text-lg">{result.emoji}</span>
              {result.feasible ? "نجحت الخطة!" : "خلنا نفكر أكثر!"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            {/* Result Amount */}
            <div className="text-center bg-white dark:bg-gray-800 p-4 rounded-lg border-2 border-purple-300 shadow-sm">
              <div className="text-2xl font-bold text-purple-800 dark:text-purple-200 mb-2 flex items-center justify-center gap-2">
                {result.monthlyAmount.toFixed(0)} <RiyalSymbol size="md" />
              </div>
              <p className="text-sm text-purple-600 dark:text-purple-300 font-medium">
                اللي لازم تدخرها كل شهر
              </p>
            </div>

            {/* Message */}
            <div className={`p-3 rounded-lg border-2 ${
              result.feasible 
                ? 'bg-green-100 dark:bg-green-800/30 border-green-400'
                : 'bg-orange-100 dark:bg-orange-800/30 border-orange-400'
            }`}>
              <p className="text-sm font-medium text-center text-gray-800 dark:text-gray-200">
                {result.message}
              </p>
            </div>

            {/* Tips */}
            <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg border-2 border-purple-300">
              <h3 className="font-medium text-sm text-purple-800 dark:text-purple-200 mb-2 flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500" />
                نصائح للادخار
              </h3>
              <div className="space-y-2 text-purple-700 dark:text-purple-300">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-1"></div>
                  <p className="text-xs">ضع فلوسك في حصالة جميلة كل يوم!</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-1"></div>
                  <p className="text-xs">ارسم صورة اللعبة وعلقها عند الحصالة!</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-1"></div>
                  <p className="text-xs">امدح نفسك كل ما تدخر مبلغ!</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-3">
              <Button 
                onClick={() => window.location.href = '/children/piggy-bank'}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-2 text-sm rounded-lg font-medium"
              >
                <Wallet className="w-4 h-4 ml-1" />
                روح للحصالة
              </Button>
              <Button 
                onClick={resetCalculator}
                className="px-4 py-2 bg-purple-200 hover:bg-purple-300 text-purple-800 font-medium rounded-lg text-sm"
              >
                حاسبة جديدة
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}