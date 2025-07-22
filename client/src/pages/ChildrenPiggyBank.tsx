import { useState } from "react";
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
  TrendingUp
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
      return apiRequest(`/api/children/add-money`, {
        method: "POST",
        body: JSON.stringify({ amount }),
      });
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
      return apiRequest(`/api/children/spend-money`, {
        method: "POST",
        body: JSON.stringify({ amount }),
      });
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
    <div className="container mx-auto p-4 space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500 border-0 text-white">
        <CardContent className="p-6">
          <div className="text-center">
            <PiggyBank className="h-20 w-20 mx-auto mb-4 animate-bounce" />
            <h1 className="text-3xl font-bold mb-2">حصالتي الذكية</h1>
            <p className="text-lg opacity-90">كل ريال مهم لتحقيق أحلامك!</p>
          </div>
        </CardContent>
      </Card>

      {/* Balance Display */}
      <Card className="bg-gradient-to-r from-yellow-300 to-orange-400 border-0 text-white">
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
  );
}