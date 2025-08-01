import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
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
import alinmaLogo from "@assets/Untitled design (1)_1754045968241.png";

export default function Wallet() {
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);
  const [transferAmount, setTransferAmount] = useState("");
  const [topUpAmount, setTopUpAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { user, balance, refreshBalance, updateBalanceOptimistically } = useBalance();
  const [, setLocation] = useLocation();

  // Check for URL parameters and auto-open corresponding dialogs
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('topup') === 'true') {
      setIsTopUpOpen(true);
      // Clean up URL parameter after opening dialog
      window.history.replaceState({}, '', window.location.pathname);
    } else if (params.get('transfer') === 'true') {
      setIsTransferOpen(true);
      // Clean up URL parameter after opening dialog
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  const { data: transactions = [] } = useQuery<any[]>({
    queryKey: ["/api/transactions"],
  });

  const { data: categories = [] } = useQuery<any[]>({
    queryKey: ["/api/categories"],
  });

  const { data: spendingTrends = [] } = useQuery<any[]>({
    queryKey: ["/api/spending/trends", { days: 7 }],
  });

  // Get children's weekly progress data
  const { data: childProgress } = useQuery<any>({
    queryKey: ["/api/children/weekly-progress"],
  });

  // Get children's dashboard data for balance
  const { data: childDashboard } = useQuery<any>({
    queryKey: ["/api/children/dashboard"],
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
      console.log('Attempting top-up with amount:', amount);
      try {
        const response = await apiRequest("POST", "/api/transactions", {
          amount,
          type: "income",
          walletType: "adult",
          description: "Top up",
          descriptionAr: "شحن الرصيد",
          merchant: "SmartFi",
          merchantAr: "سمارت فاي",
        });
        console.log('Top-up response:', response);
        return response;
      } catch (error) {
        console.error('Top-up API error:', error);
        throw error;
      }
    },
    onSuccess: (data) => {
      toast({
        title: "تم شحن الرصيد",
        description: "تم إضافة المبلغ إلى محفظتك بنجاح",
      });
      setIsTopUpOpen(false);
      setTopUpAmount("");
      // Force refresh balance after successful top-up
      refreshBalance();
    },
    onError: (error) => {
      console.error("Top-up error:", error);
      // Reset optimistic update on error
      refreshBalance();
      toast({
        title: "خطأ في الشحن",
        description: "حدث خطأ أثناء شحن الرصيد. يرجى المحاولة مرة أخرى.",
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
        {/* Professional Adult Credit Card */}
        <div className="relative mx-auto mb-6" style={{
          width: '340px', // 3.37 inch converted to pixels
          height: '214px', // 2.125 inch converted to pixels
          perspective: '1000px'
        }}>
          <div className="relative w-full h-full transition-transform duration-700 cursor-pointer group" style={{ transformStyle: 'preserve-3d' }}>
            {/* Front of Card */}
            <div className="absolute inset-0 w-full h-full" style={{
              backfaceVisibility: 'hidden',
              background: 'linear-gradient(135deg, #00B5A5 0%, #14B8A6 50%, #0F766E 100%)',
              borderRadius: '16px', // Standard credit card corner radius
              boxShadow: '0 8px 32px rgba(0, 181, 165, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)',
              border: '2px solid rgba(255, 255, 255, 0.15)'
            }}>
              <div className="absolute inset-0 p-6 text-white flex flex-col justify-between">
                {/* Top Row - Bank Name and Payment Network */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg p-1.5 shadow-md">
                      <img 
                        src={alinmaLogo} 
                        alt="نمو" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold">بنك نمو</div>
                      <div className="text-xs opacity-80">NUMU BANK</div>
                    </div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-2 backdrop-blur-sm">
                    <div className="w-12 h-8 bg-white rounded-sm flex items-center justify-center">
                      <span className="text-teal-600 text-xs font-bold">مدى</span>
                    </div>
                  </div>
                </div>

                {/* Middle - Chip and Account Type */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center shadow-lg">
                      <div className="w-10 h-7 bg-black/20 rounded-sm grid grid-cols-2 gap-px p-1">
                        <div className="bg-yellow-300 rounded-sm"></div>
                        <div className="bg-yellow-300 rounded-sm"></div>
                        <div className="bg-yellow-300 rounded-sm"></div>
                        <div className="bg-yellow-300 rounded-sm"></div>
                      </div>
                    </div>
                    <div className="text-sm opacity-80 bg-white/10 px-3 py-1 rounded-full">
                      حساب جاري
                    </div>
                  </div>
                  
                  {/* Card Number */}
                  <div className="font-mono text-xl tracking-widest">
                    4521 **** **** 1234
                  </div>
                </div>

                {/* Bottom Row - Cardholder and Expiry */}
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-xs opacity-70 mb-1">اسم حامل البطاقة</div>
                    <div className="text-sm font-semibold">
                      {user?.firstName && user?.lastName 
                        ? `${user.firstName} ${user.lastName}`.toUpperCase()
                        : 'عميل تجريبي'
                      }
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs opacity-70 mb-1">تاريخ الانتهاء</div>
                    <div className="text-sm font-mono">12/28</div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-12 translate-x-12"></div>
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-6 -translate-x-6"></div>
            </div>

            {/* Back of Card */}
            <div className="absolute inset-0 w-full h-full" style={{
              backfaceVisibility: 'hidden',
              background: 'linear-gradient(135deg, #0F766E 0%, #134E4A 50%, #064E3B 100%)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(0, 181, 165, 0.4)',
              transform: 'rotateY(180deg)'
            }}>
              <div className="absolute inset-0 p-6 text-white flex flex-col justify-between">
                {/* Magnetic Strip */}
                <div className="bg-black h-12 w-full rounded-lg mt-6"></div>

                {/* Balance and Account Info */}
                <div className="space-y-4">
                  <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                    <div className="text-xs opacity-80 mb-2">الرصيد المتاح</div>
                    <div className="flex items-center gap-2 text-3xl font-bold">
                      <RiyalSymbol size="xl" color="white" className="opacity-90" />
                      <span>{parseFloat(balance || "1500").toLocaleString('en-US')}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-white/10 p-3 rounded-lg text-center">
                      <div className="opacity-80">نوع الحساب</div>
                      <div className="font-bold text-sm">حساب جاري</div>
                    </div>
                    <div className="bg-white/10 p-3 rounded-lg text-center">
                      <div className="opacity-80">رقم العضوية</div>
                      <div className="font-bold text-sm">45210001</div>
                    </div>
                  </div>
                </div>

                {/* Support and Security */}
                <div className="text-xs text-center opacity-70 space-y-1">
                  <div>للدعم الفني: 8001160000</div>
                  <div>www.numubank.com | نمو للخدمات المصرفية</div>
                  <div className="text-xs opacity-50">معتمد من البنك المركزي السعودي</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <Dialog open={isTransferOpen} onOpenChange={setIsTransferOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#00B5A5] hover:bg-[#00A094] text-white border-0 rounded-2xl p-4 h-auto flex-col space-y-2">
                <Send className="w-6 h-6" />
                <span className="text-sm font-medium">تحويل</span>
              </Button>
            </DialogTrigger>
            <DialogContent aria-describedby="transfer-dialog-description">
              <DialogHeader>
                <DialogTitle>إجراء تحويل</DialogTitle>
              </DialogHeader>
              <p id="transfer-dialog-description" className="sr-only">
                أدخل تفاصيل التحويل والمبلغ المطلوب
              </p>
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
              <Button className="bg-[#00B5A5] hover:bg-[#00A094] text-white border-0 rounded-2xl p-4 h-auto flex-col space-y-2">
                <Plus className="w-6 h-6" />
                <span className="text-sm font-medium">شحن</span>
              </Button>
            </DialogTrigger>
            <DialogContent aria-describedby="topup-dialog-description">
              <DialogHeader>
                <DialogTitle>شحن الرصيد</DialogTitle>
              </DialogHeader>
              <p id="topup-dialog-description" className="sr-only">
                اختر مبلغ الشحن لإضافته إلى رصيدك
              </p>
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
          className="w-full bg-black/80 hover:bg-black/90 border-0 text-white flex items-center justify-center gap-2 rounded-2xl p-4"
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

        {/* Children's Wallet Section */}
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800">
          <CardHeader>
            <CardTitle className="flex items-center text-green-700 dark:text-green-300">
              <div className="w-8 h-8 bg-green-600 rounded-xl flex items-center justify-center ml-3">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/>
                </svg>
              </div>
              وضع الأطفال
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-white/50 dark:bg-white/5 rounded-xl border border-green-200 dark:border-green-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-gray-100">محفظة أحمد المستقلة</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">رصيد مستقل للطفل</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-2xl font-bold text-green-600 dark:text-green-400">
                    <RiyalSymbol size="lg" color="dark" />
                    <span>{childDashboard?.balance?.toFixed(2) || "200.00"}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">محفظة مستقلة</p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-green-200 dark:border-green-700">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-lg font-bold text-green-600 dark:text-green-400">
                      {childProgress?.saved || 0}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">مدخر هذا الأسبوع</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {childProgress?.spent || 0}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">مصروف هذا الأسبوع</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                      {childProgress?.earned || 0}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">مكتسب هذا الأسبوع</p>
                  </div>
                </div>
              </div>
              
              <Button 
                className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white border-0"
                onClick={() => setLocation('/children')}
              >
                الذهاب إلى وضع الأطفال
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