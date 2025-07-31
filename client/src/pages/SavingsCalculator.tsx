import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { Calculator, PiggyBank, TrendingUp, Target, ArrowRight, Sparkles } from "lucide-react";
import RiyalSymbol from "@/components/RiyalSymbol";

export default function SavingsCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [targetMonths, setTargetMonths] = useState("");
  const [result, setResult] = useState<{
    monthlyAmount: number;
    percentage: number;
    feasible: boolean;
  } | null>(null);

  const calculateSavings = () => {
    const income = parseFloat(monthlyIncome);
    const amount = parseFloat(targetAmount);
    const months = parseFloat(targetMonths);

    if (!income || !amount || !months || income <= 0 || amount <= 0 || months <= 0) {
      return;
    }

    const monthlyAmount = amount / months;
    const percentage = (monthlyAmount / income) * 100;
    const feasible = percentage <= 50; // Consider feasible if less than 50% of income

    setResult({
      monthlyAmount,
      percentage,
      feasible
    });
  };

  const resetCalculator = () => {
    setMonthlyIncome("");
    setTargetAmount("");
    setTargetMonths("");
    setResult(null);
  };

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 from-[hsl(48,35%,90%)] to-[hsl(30,45%,85%)] rounded-2xl flex items-center justify-center bg-[#fcffff00]">
            <Calculator className="w-10 h-10 text-[hsl(30,20%,25%)]" />
          </div>
          <h1 className="text-3xl font-bold mb-2 text-[#000000]">حاسبة الادخار الذكية</h1>
          <p className="text-lg text-[#050505]">خطط لمشترياتك بذكاء واحسب المبلغ المطلوب شهرياً</p>
        </div>

        {/* Calculator Form */}
        <Card className="border-2 border-[hsl(25,40%,80%)] shadow-xl">
          <CardHeader className="flex flex-col space-y-1.5 p-6 from-[hsl(48,35%,95%)] to-[hsl(30,45%,90%)] rounded-t-lg bg-[#f5e9e903] text-[#ffffff]">
            <CardTitle className="text-2xl leading-none tracking-tight flex items-center gap-3 text-[#000000] font-bold pl-[33px] pr-[33px]">
              <PiggyBank className="w-6 h-6" />
              احسب خطة الادخار
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {/* Income Input */}
            <div className="space-y-2">
              <Label htmlFor="income" className="text-lg font-semibold flex items-center gap-2 sweezy-custom-cursor-default-hover text-[#009286]">
                <TrendingUp className="w-5 h-5 text-[hsl(25,95%,53%)]" />
                كم دخلك الشهري؟
              </Label>
              <div className="relative">
                <Input
                  id="income"
                  type="number"
                  placeholder="مثال: 5000"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(e.target.value)}
                  className="text-lg p-4 pr-12 border-2 border-[hsl(25,40%,80%)] focus:border-[hsl(25,95%,53%)] rounded-xl"
                />
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[hsl(25,40%,40%)] font-medium flex items-center gap-1">
                  <RiyalSymbol size="sm" />
                </span>
              </div>
            </div>

            {/* Target Amount Input */}
            <div className="space-y-2">
              <Label htmlFor="target" className="text-lg font-semibold flex items-center gap-2 sweezy-custom-cursor-default-hover text-[#009286]">
                <Target className="w-5 h-5 text-[hsl(25,95%,53%)]" />
                كم قيمة المنتج المراد شراؤه؟
              </Label>
              <div className="relative">
                <Input
                  id="target"
                  type="number"
                  placeholder="مثال: 1000"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  className="text-lg p-4 pr-12 border-2 border-[hsl(25,40%,80%)] focus:border-[hsl(25,95%,53%)] rounded-xl"
                />
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[hsl(25,40%,40%)] font-medium flex items-center gap-1">
                  <RiyalSymbol size="sm" />
                </span>
              </div>
            </div>

            {/* Duration Input */}
            <div className="space-y-2">
              <Label htmlFor="duration" className="text-lg font-semibold flex items-center gap-2 sweezy-custom-cursor-default-hover text-[#009286]">
                <Sparkles className="w-5 h-5 text-[hsl(25,95%,53%)]" />
                كم مدة الادخار المرادة؟
              </Label>
              <div className="relative">
                <Input
                  id="duration"
                  type="number"
                  placeholder="مثال: 4"
                  value={targetMonths}
                  onChange={(e) => setTargetMonths(e.target.value)}
                  className="text-lg p-4 pr-12 border-2 border-[hsl(25,40%,80%)] focus:border-[hsl(25,95%,53%)] rounded-xl"
                />
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[hsl(25,40%,40%)] font-medium">
                  شهر
                </span>
              </div>
            </div>

            {/* Calculate Button */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={calculateSavings}
                disabled={!monthlyIncome || !targetAmount || !targetMonths}
                className="flex-1 bg-gradient-to-r from-[hsl(25,95%,53%)] to-[hsl(45,100%,50%)] hover:from-[hsl(25,95%,48%)] hover:to-[hsl(45,100%,45%)] text-white font-bold py-4 text-lg rounded-xl shadow-lg transition-all duration-200"
              >
                <Calculator className="w-5 h-5 ml-2" />
                احسب الآن
              </Button>
              <Button
                onClick={resetCalculator}
                variant="outline"
                className="px-6 py-4 border-2 border-[hsl(25,40%,80%)] text-[hsl(30,20%,25%)] hover:bg-[hsl(48,35%,95%)] rounded-xl"
              >
                إعادة تعيين
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {result && (
          <Card className={`border-2 shadow-xl ${
            result.feasible 
              ? 'border-green-300 bg-green-50 dark:bg-green-900/20' 
              : 'border-red-300 bg-red-50 dark:bg-red-900/20'
          }`}>
            <CardHeader>
              <CardTitle className={`flex items-center gap-3 ${
                result.feasible ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'
              }`}>
                {result.feasible ? (
                  <>
                    <Target className="w-6 h-6" />
                    خطة ادخار ممتازة! 
                  </>
                ) : (
                  <>
                    <Target className="w-6 h-6" />
                    خطة تحتاج إعادة نظر
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Monthly Amount */}
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-[hsl(25,40%,80%)]">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[hsl(30,20%,25%)] dark:text-white mb-2 flex items-center justify-center gap-2">
                    {result.monthlyAmount.toFixed(2)} <RiyalSymbol size="md" />
                  </div>
                  <p className="text-[hsl(25,40%,40%)] dark:text-gray-400 font-medium">
                    المبلغ المطلوب ادخاره شهرياً
                  </p>
                </div>
              </div>

              {/* Percentage */}
              <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-[hsl(25,40%,80%)]">
                <div className="flex items-center justify-between">
                  <span className="text-[hsl(25,40%,40%)] dark:text-gray-400">نسبة الادخار من الدخل:</span>
                  <span className={`font-bold text-lg ${
                    result.feasible ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {result.percentage.toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Advice */}
              <div className={`p-4 rounded-xl ${
                result.feasible 
                  ? 'bg-green-100 dark:bg-green-900/30 border border-green-300'
                  : 'bg-red-100 dark:bg-red-900/30 border border-red-300'
              }`}>
                <p className={`text-sm font-medium ${
                  result.feasible ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'
                }`}>
                  {result.feasible ? (
                    <>
                      هذه خطة ادخار ممتازة! يمكنك تحقيق هدفك بسهولة دون الضغط على ميزانيتك.
                    </>
                  ) : (
                    <>
                      هذه الخطة قد تكون صعبة التنفيذ. ننصح بزيادة مدة الادخار أو تقليل قيمة الهدف.
                    </>
                  )}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Button 
                  onClick={() => window.location.href = '/goals'}
                  className="flex-1 bg-[hsl(30,20%,25%)] hover:bg-[hsl(30,20%,20%)] text-white py-3 rounded-xl"
                >
                  <ArrowRight className="w-4 h-4 ml-2" />
                  إنشاء هدف ادخار
                </Button>
                <Button 
                  onClick={resetCalculator}
                  variant="outline"
                  className="px-6 py-3 border-2 border-[hsl(25,40%,80%)] text-[hsl(30,20%,25%)] hover:bg-[hsl(48,35%,95%)] rounded-xl"
                >
                  حساب جديد
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tips Card */}
        <Card className="border border-[hsl(25,40%,80%)] bg-gradient-to-r from-[hsl(48,35%,98%)] to-[hsl(30,45%,95%)]">
          <CardContent className="p-6 bg-[#e6f7e663]">
            <h3 className="font-bold text-lg text-[hsl(30,20%,25%)] mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[hsl(25,95%,53%)]" />
              نصائح للادخار الذكي
            </h3>
            <div className="space-y-3 text-[hsl(25,40%,40%)]">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[hsl(25,95%,53%)] rounded-full mt-2"></div>
                <p>يُنصح بعدم تجاوز 30% من الدخل للادخار للحفاظ على جودة المعيشة</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[hsl(25,95%,53%)] rounded-full mt-2"></div>
                <p>ابدأ بمبلغ صغير وزِد تدريجياً لتكوين عادة الادخار</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[hsl(25,95%,53%)] rounded-full mt-2"></div>
                <p>ضع خطة احتياطية في حالة تغير الظروف المالية</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}