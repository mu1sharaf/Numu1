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
      // Refresh all balance-related data immediately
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
      // Create income transaction - this will automatically update the balance in the backend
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
      // Refresh all balance-related data immediately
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

    // Update balance optimistically for immediate UI feedback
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

    // Update balance optimistically for immediate UI feedback
    updateBalanceOptimistically(amount, true);
    
    topUpMutation.mutate(topUpAmount);
  };

  return (
    <Layout 
      showTopBar={true} 
      topBarTitle="المحفظة" 
      topBarVariant="default"
    >
      <div className="p-6 space-y-6">
        {/* Balance Card */}
        <Card className="bg-gradient-to-r from-primary to-purple-600 text-white border-0">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm opacity-90 mb-2">رصيدك الحالي</p>
              <p className="text-4xl font-bold mb-4">
                {formatCurrencyWithSymbol(parseFloat(balance || "0"), "lg")}
              </p>
              <div className="flex gap-4 justify-center">
                <Dialog open={isTransferOpen} onOpenChange={setIsTransferOpen}>
                  <DialogTrigger asChild>
                    <Button variant="secondary" className="flex-1 max-w-32">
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
                    <Button variant="secondary" className="flex-1 max-w-32">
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
