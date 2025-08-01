import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ArrowUpIcon, 
  ArrowDownIcon,
  Building,
  Briefcase,
  Factory,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import RiyalSymbol from "@/components/RiyalSymbol";

const companies = [
  {
    symbol: "ARAMCO",
    name: "أرامكو السعودية",
    nameEn: "Saudi Aramco",
    color: "bg-blue-600",
    icon: Factory,
    sector: "النفط والغاز"
  },
  {
    symbol: "ALINMA",
    name: "بنك الإنماء",
    nameEn: "Alinma Bank", 
    color: "bg-green-600",
    icon: Building,
    sector: "البنوك"
  },
  {
    symbol: "SABIC",
    name: "سابك",
    nameEn: "SABIC",
    color: "bg-purple-600",
    icon: Briefcase,
    sector: "البتروكيماويات"
  }
];

export default function InvestmentSimulator() {
  const [selectedStock, setSelectedStock] = useState<string | null>(null);
  const [shareAmount, setShareAmount] = useState("");
  const [isInvestDialogOpen, setIsInvestDialogOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch stock prices
  const { data: stockPrices = [] } = useQuery({
    queryKey: ["/api/stocks/prices"],
    refetchInterval: 30000, // Update every 30 seconds
  });

  // Fetch user's investments
  const { data: userInvestments = [] } = useQuery({
    queryKey: ["/api/investments"],
  });

  // Investment mutation
  const investMutation = useMutation({
    mutationFn: async (data: { symbol: string; shares: number }) => {
      const response = await fetch("/api/investments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error("فشل في الاستثمار");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/investments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/children/dashboard"] });
      setIsInvestDialogOpen(false);
      setShareAmount("");
      setSelectedStock(null);
      toast({
        title: "تم الاستثمار بنجاح!",
        description: "تم شراء الأسهم وإضافتها لمحفظتك",
      });
    },
    onError: (error: any) => {
      toast({
        title: "خطأ في الاستثمار",
        description: error.message || "حدث خطأ أثناء عملية الاستثمار",
        variant: "destructive",
      });
    }
  });

  const handleInvest = () => {
    if (!selectedStock || !shareAmount) return;
    
    const shares = parseInt(shareAmount);
    if (shares <= 0) {
      toast({
        title: "خطأ",
        description: "يجب أن يكون عدد الأسهم أكبر من صفر",
        variant: "destructive",
      });
      return;
    }

    investMutation.mutate({ symbol: selectedStock, shares });
  };

  const getStockPrice = (symbol: string) => {
    const prices = stockPrices as any[];
    const price = prices.find((p: any) => p.symbol === symbol);
    return price || { price: 0, change: 0, changePercent: 0 };
  };

  const getUserInvestment = (symbol: string) => {
    const investments = userInvestments as any[];
    return investments.find((inv: any) => inv.symbol === symbol);
  };

  const getTotalPortfolioValue = () => {
    const investments = userInvestments as any[];
    return investments.reduce((total: number, inv: any) => {
      const price = getStockPrice(inv.symbol);
      return total + (inv.shares * parseFloat(price.price || 0));
    }, 0);
  };

  const getTotalInvested = () => {
    const investments = userInvestments as any[];
    return investments.reduce((total: number, inv: any) => {
      return total + parseFloat(inv.totalInvested || 0);
    }, 0);
  };

  const getPortfolioChange = () => {
    const totalValue = getTotalPortfolioValue();
    const totalInvested = getTotalInvested();
    return totalValue - totalInvested;
  };

  const getPortfolioChangePercent = () => {
    const totalInvested = getTotalInvested();
    if (totalInvested === 0) return 0;
    return (getPortfolioChange() / totalInvested) * 100;
  };

  return (
    <Collapsible open={!isCollapsed} onOpenChange={(open) => setIsCollapsed(!open)}>
      <Card className="border-0 transition-all duration-500 ease-in-out transform hover:scale-[1.02]" style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)',
        boxShadow: '0 8px 32px rgba(30, 58, 138, 0.3)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        fontFamily: 'Tajawal, sans-serif',
        color: 'white'
      }}>
        <CollapsibleTrigger asChild>
          <CardHeader className="pb-2 bg-[#1ab4a6] cursor-pointer hover:bg-[#16a085] transition-colors">
            <CardTitle className="flex items-center justify-between text-base text-white">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                محاكي الاستثمار
                {!isCollapsed && getTotalPortfolioValue() > 0 && (
                  <span className="text-sm opacity-75">
                    ({getTotalPortfolioValue().toFixed(0)} ر.س)
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-white/20 text-white border-white/30">
                  تعليمي
                </Badge>
                {isCollapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
              </div>
            </CardTitle>
          </CardHeader>
        </CollapsibleTrigger>
        
        <CollapsibleContent>
          <CardContent className="space-y-3 bg-[#00ab9c]">
        {/* Portfolio Summary */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm opacity-90">قيمة المحفظة</span>
            <div className="flex items-center gap-1 text-lg font-bold">
              <RiyalSymbol size="sm" color="white" />
              {getTotalPortfolioValue().toFixed(2)}
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-xs opacity-75">الربح/الخسارة</span>
            <div className={`flex items-center gap-1 text-sm font-semibold ${
              getPortfolioChange() >= 0 ? 'text-green-300' : 'text-red-300'
            }`}>
              {getPortfolioChange() >= 0 ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />}
              <RiyalSymbol size="sm" color="white" />
              {Math.abs(getPortfolioChange()).toFixed(2)}
              <span className="text-xs">
                ({getPortfolioChangePercent() >= 0 ? '+' : ''}{getPortfolioChangePercent().toFixed(1)}%)
              </span>
            </div>
          </div>
        </div>

        {/* Stock List */}
        <div className="space-y-2">
          {companies.map((company) => {
            const stockPrice = getStockPrice(company.symbol);
            const userInvestment = getUserInvestment(company.symbol);
            const IconComponent = company.icon;
            
            return (
              <div key={company.symbol} className="bg-white/10 backdrop-blur-sm rounded-lg p-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 ${company.color} rounded-lg flex items-center justify-center`}>
                      <IconComponent className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{company.name}</div>
                      <div className="text-xs opacity-75">{company.sector}</div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm font-bold">
                      <RiyalSymbol size="sm" color="white" />
                      {parseFloat(stockPrice.price || 0).toFixed(2)}
                    </div>
                    <div className={`flex items-center gap-1 text-xs ${
                      parseFloat(stockPrice.changePercent || 0) >= 0 ? 'text-green-300' : 'text-red-300'
                    }`}>
                      {parseFloat(stockPrice.changePercent || 0) >= 0 ? 
                        <ArrowUpIcon className="h-3 w-3" /> : 
                        <ArrowDownIcon className="h-3 w-3" />
                      }
                      {parseFloat(stockPrice.changePercent || 0) >= 0 ? '+' : ''}
                      {parseFloat(stockPrice.changePercent || 0).toFixed(1)}%
                    </div>
                  </div>
                </div>
                
                {userInvestment && (
                  <div className="mt-2 pt-2 border-t border-white/20">
                    <div className="flex justify-between text-xs">
                      <span className="opacity-75">أسهمي: {userInvestment.shares}</span>
                      <span className="opacity-75">
                        القيمة: {(userInvestment.shares * parseFloat(stockPrice.price || 0)).toFixed(2)} ر.س
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Investment Button */}
        <Dialog open={isInvestDialogOpen} onOpenChange={setIsInvestDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              className="w-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border border-white/30"
              size="sm"
            >
              <DollarSign className="h-4 w-4 ml-1" />
              استثمر الآن
            </Button>
          </DialogTrigger>
          
          <DialogContent className="max-w-sm" aria-describedby="investment-simulator-description">
            <DialogHeader>
              <DialogTitle>محاكي الاستثمار</DialogTitle>
            </DialogHeader>
            <p id="investment-simulator-description" className="sr-only">
              اختر سهماً واستثمر مبلغاً لتجربة الاستثمار بطريقة آمنة
            </p>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">اختر الشركة</label>
                <div className="grid gap-2 mt-2">
                  {companies.map((company) => {
                    const IconComponent = company.icon;
                    const stockPrice = getStockPrice(company.symbol);
                    
                    return (
                      <Button
                        key={company.symbol}
                        variant={selectedStock === company.symbol ? "default" : "outline"}
                        onClick={() => setSelectedStock(company.symbol)}
                        className="justify-start h-auto p-3"
                      >
                        <div className="flex items-center gap-3 w-full">
                          <div className={`w-8 h-8 ${company.color} rounded-lg flex items-center justify-center`}>
                            <IconComponent className="h-4 w-4 text-white" />
                          </div>
                          <div className="text-left flex-1">
                            <div className="font-semibold">{company.name}</div>
                            <div className="text-sm opacity-75 flex items-center gap-1">
                              <RiyalSymbol size="sm" />
                              {parseFloat(stockPrice.price || 0).toFixed(2)} للسهم
                            </div>
                          </div>
                        </div>
                      </Button>
                    );
                  })}
                </div>
              </div>
              
              {selectedStock && (
                <div>
                  <label className="text-sm font-medium">عدد الأسهم</label>
                  <Input
                    type="number"
                    placeholder="أدخل عدد الأسهم"
                    value={shareAmount}
                    onChange={(e) => setShareAmount(e.target.value)}
                    min="1"
                    className="mt-2"
                  />
                  {shareAmount && selectedStock && (
                    <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      إجمالي التكلفة: {(parseInt(shareAmount || "0") * parseFloat(getStockPrice(selectedStock).price || 0)).toFixed(2)} ر.س
                    </div>
                  )}
                </div>
              )}
              
              <Button 
                onClick={handleInvest} 
                disabled={!selectedStock || !shareAmount || investMutation.isPending}
                className="w-full"
              >
                {investMutation.isPending ? "جاري الاستثمار..." : "استثمر"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}