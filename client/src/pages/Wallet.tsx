import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";
import { useBalance } from "@/hooks/useBalance";
import { apiRequest } from "@/lib/queryClient";
import { formatCurrency, formatCurrencyWithSymbol } from "@/lib/utils";
import { Send, Plus, History, TrendingDown, TrendingUp } from "lucide-react";
import RiyalSymbol from "@/components/RiyalSymbol";

export default function Wallet() {
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);
  const [transferAmount, setTransferAmount] = useState("");
  const [topUpAmount, setTopUpAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { user, balance, refreshBalance, updateBalanceOptimistically } = useBalance();

  const { data: transactions = [] } = useQuery<any[]>({
    queryKey: ["/api/transactions"],
  });

  const { data: categories = [] } = useQuery<any[]>({
    queryKey: ["/api/categories"],
  });

  const { data: spendingTrends = [] } = useQuery<any[]>({
    queryKey: ["/api/spending/trends", { days: 7 }],
  });

  const transferMutation = useMutation({
    mutationFn: async (data: any) => {
      await apiRequest("POST", "/api/transactions", data);
    },
    onSuccess: () => {
      toast({
        title: "تم التحويل بنجاح",
        description: "تم إضافة المعاملة إلى سجلك المالي",
      });
      setIsTransferOpen(false);
      setTransferAmount("");
      refreshBalance();
    },
    onError: (error) => {
      toast({
        title: "خطأ في التحويل",
        description: "حدث خطأ أثناء عملية التحويل",
        variant: "destructive",
      });
    },
  });

  const topUpMutation = useMutation({
    mutationFn: async (amount: string) => {
      await apiRequest("POST", "/api/transactions", {
        amount,
        type: "income",
        description: "Top up",
        descriptionAr: "شحن الرصيد",
        merchant: "SmartFi",
        merchantAr: "سمارت فاي",
      });
    },
    onSuccess: () => {
      toast({
        title: "تم شحن الرصيد",
        description: "تم إضافة المبلغ إلى محفظتك بنجاح",
      });
      setIsTopUpOpen(false);
      setTopUpAmount("");
      refreshBalance();
    },
    onError: (error) => {
      toast({
        title: "خطأ في الشحن",
        description: "حدث خطأ أثناء شحن الرصيد",
        variant: "destructive",
      });
    },
  });

  const handleTransfer = () => {
    if (!transferAmount || !selectedCategory) {
      toast({
        title: "بيانات ناقصة",
        description: "يرجى إدخال المبلغ واختيار الفئة",
        variant: "destructive",
      });
      return;
    }

    const amount = parseFloat(transferAmount);
    if (amount <= 0 || amount > parseFloat(balance || "0")) {
      toast({
        title: "مبلغ غير صحيح",
        description: "يرجى إدخال مبلغ صحيح ومتاح في الرصيد",
        variant: "destructive",
      });
      return;
    }

    updateBalanceOptimistically(amount, false);

    transferMutation.mutate({
      amount: transferAmount,
      type: "expense",
      categoryId: selectedCategory,
      description: "Payment",
      descriptionAr: "دفعة",
      merchant: "Merchant",
      merchantAr: "التاجر",
    });
  };

  const handleTopUp = () => {
    if (!topUpAmount) {
      toast({
        title: "بيانات ناقصة",
        description: "يرجى إدخال المبلغ",
        variant: "destructive",
      });
      return;
    }

    const amount = parseFloat(topUpAmount);
    if (amount <= 0) {
      toast({
        title: "مبلغ غير صحيح",
        description: "يرجى إدخال مبلغ صحيح",
        variant: "destructive",
      });
      return;
    }

    updateBalanceOptimistically(amount, true);
    topUpMutation.mutate(topUpAmount);
  };

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Premium Bank Card */}
        <Card className="relative overflow-hidden border-0 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-[#8B4513] via-[#A0522D] to-[#D2691E] opacity-95"></div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
          <CardContent className="relative p-8 text-white bg-[#009286fa]">
            {/* Bank Logo & Name */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-bold text-white">بنك نمو</h3>
                <p className="text-sm text-white/80">NMO BANK</p>
              </div>
              <div className="w-12 h-8 bg-white/20 rounded backdrop-blur-sm flex items-center justify-center">
                <div className="w-8 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded"></div>
              </div>
            </div>
            
            {/* Balance */}
            <div className="mb-8">
              <p className="text-sm text-white/80 mb-2">الرصيد المتاح</p>
              <p className="text-4xl font-bold tracking-wider">
                {formatCurrencyWithSymbol(parseFloat(balance || "0"), "lg")}
              </p>
            </div>
            
            {/* Card Details */}
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-xs text-white/60 mb-1">حامل البطاقة</p>
                <p className="text-lg font-medium">{user?.name || 'مستخدم نمو'}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/60 mb-1">تاريخ الانتهاء</p>
                <p className="text-lg font-mono">12/28</p>
              </div>
            </div>
            
            {/* Card Number (Masked) */}
            <div className="mb-8">
              <p className="text-lg font-mono tracking-widest">•••• •••• •••• 1234</p>
            </div>
            
            {/* Action Buttons */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <Dialog open={isTransferOpen} onOpenChange={setIsTransferOpen}>
                  <DialogTrigger asChild>
                    <Button variant="secondary" className="flex-1 max-w-32 bg-white/20 hover:bg-white/30 border-0 text-white">
                      <Send className="w-4 h-4 ml-2" />
                      تحويل
                    </Button>
                  </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>إجراء تحويل</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="amount">المبلغ</Label>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="0.00"
                        value={transferAmount}
                        onChange={(e) => setTransferAmount(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="category">الفئة</Label>
                      <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر الفئة" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.nameAr || category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button 
                      onClick={handleTransfer} 
                      className="w-full"
                      disabled={transferMutation.isPending}
                    >
                      {transferMutation.isPending ? "جاري التحويل..." : "تأكيد التحويل"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={isTopUpOpen} onOpenChange={setIsTopUpOpen}>
                <DialogTrigger asChild>
                  <Button variant="secondary" className="flex-1 max-w-32 bg-white/20 hover:bg-white/30 border-0 text-white">
                    <Plus className="w-4 h-4 ml-2" />
                    شحن
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>شحن الرصيد</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="topup-amount">المبلغ</Label>
                      <Input
                        id="topup-amount"
                        type="number"
                        placeholder="0.00"
                        value={topUpAmount}
                        onChange={(e) => setTopUpAmount(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {["100", "200", "500"].map((amount) => (
                        <Button
                          key={amount}
                          variant="outline"
                          onClick={() => setTopUpAmount(amount)}
                        >
                          {formatCurrencyWithSymbol(parseInt(amount), "sm")}
                        </Button>
                      ))}
                    </div>
                    <Button 
                      onClick={handleTopUp} 
                      className="w-full"
                      disabled={topUpMutation.isPending}
                    >
                      {topUpMutation.isPending ? "جاري الشحن..." : "تأكيد الشحن"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
              </div>
              
              {/* Apple Wallet Button */}
              <Button 
                variant="secondary" 
                className="w-full bg-black/80 hover:bg-black/90 border-0 text-white flex items-center justify-center gap-2"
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
            </div>
          </CardContent>
        </Card>

        {/* Spending Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <History className="w-5 h-5 ml-2" />
              اتجاهات الإنفاق
            </CardTitle>
          </CardHeader>
          <CardContent>
            {spendingTrends.length > 0 ? (
              <div className="space-y-3">
                {spendingTrends.slice(0, 7).map((trend, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      {trend.type === 'expense' ? (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      ) : (
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                      )}
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(trend.date).toLocaleDateString('ar-SA')}
                      </span>
                    </div>
                    <span className={`font-medium ${
                      trend.type === 'expense' ? 'text-red-600' : 'text-emerald-600'
                    }`}>
                      {trend.type === 'expense' ? '-' : '+'}
                      {formatCurrencyWithSymbol(parseFloat(trend.amount), "sm")}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 py-4">
                لا توجد بيانات اتجاهات إنفاق
              </p>
            )}
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>المعاملات الأخيرة</CardTitle>
          </CardHeader>
          <CardContent>
            {transactions.length > 0 ? (
              <div className="space-y-3">
                {transactions.slice(0, 10).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'expense' 
                          ? 'bg-red-100 dark:bg-red-900/20' 
                          : 'bg-emerald-100 dark:bg-emerald-900/20'
                      }`}>
                        {transaction.type === 'expense' ? (
                          <TrendingDown className="w-5 h-5 text-red-600" />
                        ) : (
                          <TrendingUp className="w-5 h-5 text-emerald-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800 dark:text-gray-200">
                          {transaction.merchantAr || transaction.merchant || 
                           transaction.descriptionAr || transaction.description}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(transaction.createdAt).toLocaleDateString('ar-SA', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="text-left">
                      <p className={`font-semibold ${
                        transaction.type === 'expense' 
                          ? 'text-red-600 dark:text-red-400' 
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}>
                        {transaction.type === 'expense' ? '-' : '+'}
                        {formatCurrency(parseFloat(transaction.amount))}
                      </p>
                      <p className="text-xs text-gray-500 capitalize">
                        {transaction.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <History className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>لا توجد معاملات حتى الآن</p>
                <p className="text-sm">ابدأ باستخدام محفظتك لرؤية المعاملات هنا</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}