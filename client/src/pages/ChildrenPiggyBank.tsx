import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Wallet, 
  Coins, 
  Plus, 
  Minus,
  Heart,
  Star,
  Gift,
  Sparkles,
  TrendingUp,
  CircleDollarSign
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import RiyalSymbol from "@/components/RiyalSymbol";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import ChildrenTopBar from "@/components/ChildrenTopBar";
import LanguageToggle from "@/components/LanguageToggle";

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
      const response = await fetch('/api/children/add-money', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ amount })
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to add money');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/children/savings"] });
      toast({
        title: "رائع! 🎉",
        description: `تم إضافة ${selectedAmount || amount} للحصالة!`,
      });
      setAmount("");
      setSelectedAmount(null);
    },
    onError: (error: any) => {
      console.error("Add money error:", error);
      toast({
        title: "خطأ في إضافة المال",
        description: error.message || "حدث خطأ غير متوقع",
        variant: "destructive",
      });
    },
  });

  // Spend money mutation
  const spendMoneyMutation = useMutation({
    mutationFn: async (amount: number) => {
      const response = await fetch('/api/children/spend-money', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ amount })
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to spend money');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/children/savings"] });
      toast({
        title: "تم الصرف",
        description: `تم صرف ${selectedAmount || amount} من الحصالة`,
        variant: "destructive",
      });
      setAmount("");
      setSelectedAmount(null);
    },
    onError: (error: any) => {
      console.error("Spend money error:", error);
      toast({
        title: "خطأ في صرف المال",
        description: error.message || "حدث خطأ غير متوقع",
        variant: "destructive",
      });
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
    <div className="min-h-screen transition-all duration-300" style={{
      background: '#FFFFFF',
      fontFamily: 'Tajawal, sans-serif'
    }}>
      <ChildrenTopBar />
      <div className="container mx-auto p-4 space-y-6">
      {/* Header */}
      <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
        background: 'rgba(255, 255, 255, 0.95)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        color: '#1B263B',
        backdropFilter: 'blur(16px)'
      }}>
        <CardContent className="p-3">
          <div className="text-center">
            <CircleDollarSign className="h-12 w-12 mx-auto mb-2" style={{ color: '#00B5A5' }} />
            <h1 className="text-lg font-bold mb-1">حصالتي الذكية</h1>
            <p className="text-sm opacity-90 flex items-center justify-center gap-1">كل <RiyalSymbol size="sm" /> مهم!</p>
          </div>
        </CardContent>
      </Card>

      {/* Children's Bank Card - Standard Size */}
      <div className="relative mx-auto" style={{
        width: '340px', // Standard credit card width (3.37 inches)
        height: '214px', // Standard credit card height (2.125 inches)
      }}>
        <Card className="relative overflow-hidden border-0 shadow-2xl h-full" style={{
          borderRadius: '16px' // Standard credit card corner radius
        }}>
          <div className="absolute inset-0 bg-gradient-to-br from-[#00B5A5] via-[#14B8A6] to-[#0F766E]"></div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-12 translate-x-12"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-8 -translate-x-8"></div>
          
          <CardContent className="relative h-full p-5 text-white flex flex-col justify-between">
            {/* Top Row - Bank Info, Logo and Chip */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg p-1.5 shadow-md">
                  <img 
                    src="/assets/Untitled design (1)_1754045968241.png" 
                    alt="نمو" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">بنك نمو</div>
                  <div className="text-xs opacity-80">NUMU BANK</div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                {/* EMV Chip */}
                <div className="w-14 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center shadow-lg">
                  <div className="w-10 h-7 bg-black/20 rounded-sm grid grid-cols-2 gap-px p-1">
                    <div className="bg-yellow-300 rounded-sm"></div>
                    <div className="bg-yellow-300 rounded-sm"></div>
                    <div className="bg-yellow-300 rounded-sm"></div>
                    <div className="bg-yellow-300 rounded-sm"></div>
                  </div>
                </div>
                {/* Payment Network Logo */}
                <div className="bg-white/20 rounded-lg p-2 backdrop-blur-sm">
                  <div className="w-12 h-8 bg-white rounded-sm flex items-center justify-center">
                    <span className="text-teal-600 text-xs font-bold">مدى</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Middle Section - Balance and Account Type */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-white/80 mb-1">رصيد الحساب</p>
                  <div className="text-2xl font-bold tracking-wider flex items-center gap-2">
                    <RiyalSymbol size="md" color="white" />
                    <span>{savingsData.balance.toFixed(2)}</span>
                  </div>
                </div>
                <div className="text-sm opacity-80 bg-white/10 px-3 py-1 rounded-full">
                  حساب الأطفال
                </div>
              </div>
              
              {/* Card Number */}
              <div className="font-mono text-xl tracking-widest">
                5678 •••• •••• ••••
              </div>
            </div>
            
            {/* Bottom Row - Card Holder and Expiry */}
            <div className="flex justify-between items-end">
              <div>
                <div className="text-xs opacity-70 mb-1">اسم حامل البطاقة</div>
                <div className="text-sm font-semibold">
                  {user?.firstName ? user.firstName.toUpperCase() : 'DEMO CHILD'}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs opacity-70 mb-1">تاريخ الانتهاء</div>
                <div className="text-sm font-mono">12/28</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Streak Display - Outside the card */}
      {savingsData.streak > 0 && (
        <div className="flex items-center justify-center gap-1 mt-4 bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-800 rounded-full py-2 px-4 mx-auto w-fit">
          <Star className="h-4 w-4 text-yellow-500" />
          <span className="text-sm font-medium">{savingsData.streak} يوم متتالي!</span>
          <Star className="h-4 w-4 text-yellow-500" />
        </div>
      )}

      {/* Apple Wallet Button */}
      <Button 
        variant="secondary" 
        className="w-full max-w-sm mx-auto mt-4 bg-black/80 hover:bg-black/90 border-0 text-white flex items-center justify-center gap-2 rounded-2xl py-3 transition-all duration-300 hover:scale-105"
        onClick={() => {
          toast({
            title: "إضافة إلى Apple Wallet",
            description: "سيتم إضافة البطاقة قريباً!",
          });
        }}
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
        </svg>
        إضافة إلى Apple Wallet
      </Button>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <CardContent className="p-2 text-center">
            <TrendingUp className="h-6 w-6 mx-auto mb-1 text-green-600" />
            <div className="text-base font-bold text-green-600">{savingsData.todaySavings}</div>
            <div className="text-xs text-green-700 dark:text-green-300">اليوم</div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-2 text-center">
            <Sparkles className="h-6 w-6 mx-auto mb-1 text-blue-600" />
            <div className="text-base font-bold text-blue-600">{savingsData.weekSavings}</div>
            <div className="text-xs text-blue-700 dark:text-blue-300">الأسبوع</div>
          </CardContent>
        </Card>
      </div>

      {/* Amount Input */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-base">كم تريد أن تضيف أو تصرف؟</CardTitle>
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
                className={`h-8 text-sm font-bold ${
                  selectedAmount === quickAmount 
                    ? 'bg-purple-500 hover:bg-purple-600' 
                    : 'border-purple-300 text-purple-600 hover:bg-purple-50'
                }`}
              >
                <span className="flex items-center gap-1">{quickAmount} <RiyalSymbol size="sm" /></span>
              </Button>
            ))}
          </div>

          {/* Custom Amount Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">أو أدخل مبلغ آخر:</label>
            <Input
              type="number"
              placeholder="أدخل المبلغ..."
              value={amount || ""}
              onChange={(e) => {
                setAmount(e.target.value);
                setSelectedAmount(null);
              }}
              className="text-sm h-8 text-center"
            />
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <Button 
          size="sm" 
          onClick={handleAddMoney}
          disabled={(!amount && !selectedAmount) || addMoneyMutation.isPending}
          className="h-10 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold text-sm"
        >
          <Plus className="h-4 w-4 ml-1" />
          أضف للحصالة
        </Button>
        <Button 
          size="sm" 
          variant="destructive"
          onClick={handleSpendMoney}
          disabled={(!amount && !selectedAmount) || spendMoneyMutation.isPending}
          className="h-10 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold text-sm"
        >
          <Minus className="h-4 w-4 ml-1" />
          اصرف من الحصالة
        </Button>
      </div>

      {/* Motivation Section */}
      <Card className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 border-purple-200 dark:border-purple-800">
        <CardContent className="p-3 text-center bg-[#38c9c947]">
          <Heart className="h-8 w-8 mx-auto mb-2 text-purple-500" />
          <h3 className="text-base font-bold dark:text-purple-300 mb-1 text-[#23252f]">
            أحسنت!
          </h3>
          <p className="dark:text-purple-400 mb-4 text-[#000000]">
            كل ريال تدخره يقربك خطوة من تحقيق أحلامك الكبيرة
          </p>
          
          {/* Progress towards next milestone */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-purple-600 dark:text-purple-400">
              <span className="text-[#23252f]">الهدف التالي: 100 ريال</span>
              <span className="text-[#22242d]">{Math.min(100, savingsData.balance)} / 100</span>
            </div>
            <Progress 
              value={Math.min(100, (savingsData.balance / 100) * 100)} 
              className="h-3"
            />
          </div>

          {savingsData.balance >= 100 && (
            <Badge className="mt-4 bg-[#38c9c9d6] text-white text-lg px-4 py-2">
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
    </div>
  );
}