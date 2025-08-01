import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useState } from 'react';
import { 
  TrendingUp, 
  ArrowUpIcon, 
  ArrowDownIcon,
  Building,
  Briefcase,
  Factory,
  ChevronDown,
  ChevronUp,
  Wallet
} from 'lucide-react';
import RiyalSymbol from '@/components/RiyalSymbol';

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

export default function MyInvestments() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Fetch user's investments
  const { data: userInvestments = [] } = useQuery({
    queryKey: ["/api/investments"],
  });

  // Fetch stock prices
  const { data: stockPrices = [] } = useQuery({
    queryKey: ["/api/stocks/prices"],
    refetchInterval: 30000,
  });

  const getStockPrice = (symbol: string) => {
    const prices = stockPrices as any[];
    return prices.find((price: any) => price.symbol === symbol) || { price: "0", changePercent: "0" };
  };

  const getCompanyInfo = (symbol: string) => {
    return companies.find(company => company.symbol === symbol);
  };

  const getTotalInvestmentValue = () => {
    const investments = userInvestments as any[];
    return investments.reduce((total: number, inv: any) => {
      const stockPrice = getStockPrice(inv.symbol);
      return total + (inv.shares * parseFloat(stockPrice.price || 0));
    }, 0);
  };

  const getTotalInvested = () => {
    const investments = userInvestments as any[];
    return investments.reduce((total: number, inv: any) => {
      return total + parseFloat(inv.totalInvested || 0);
    }, 0);
  };

  const getOverallGainLoss = () => {
    return getTotalInvestmentValue() - getTotalInvested();
  };

  const investments = userInvestments as any[];

  if (investments.length === 0) {
    return null;
  }

  return (
    <Collapsible open={!isCollapsed} onOpenChange={(open) => setIsCollapsed(!open)}>
      <Card className="border border-blue-200 dark:border-blue-800">
        <CollapsibleTrigger asChild>
          <CardHeader className="pb-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <CardTitle className="flex items-center justify-between text-base">
              <div className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-blue-600" />
                <span>استثماراتي</span>
                {!isCollapsed && (
                  <Badge variant="secondary" className="text-xs">
                    {investments.length} شركة
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                {!isCollapsed && getTotalInvestmentValue() > 0 && (
                  <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                    <RiyalSymbol size="sm" />
                    {getTotalInvestmentValue().toFixed(2)}
                  </div>
                )}
                {isCollapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
              </div>
            </CardTitle>
          </CardHeader>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <CardContent className="space-y-3">
            {/* Overall Summary */}
            <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  إجمالي قيمة الاستثمارات
                </span>
                <div className="flex items-center gap-1 text-lg font-bold text-blue-600">
                  <RiyalSymbol size="sm" />
                  {getTotalInvestmentValue().toFixed(2)}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  المبلغ المستثمر: {getTotalInvested().toFixed(2)} ر.س
                </span>
                <div className={`flex items-center gap-1 text-sm font-semibold ${
                  getOverallGainLoss() >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {getOverallGainLoss() >= 0 ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />}
                  <RiyalSymbol size="sm" />
                  {Math.abs(getOverallGainLoss()).toFixed(2)}
                  <span className="text-xs">
                    ({getOverallGainLoss() >= 0 ? '+' : ''}{getTotalInvested() > 0 ? ((getOverallGainLoss() / getTotalInvested()) * 100).toFixed(1) : '0'}%)
                  </span>
                </div>
              </div>
            </div>

            {/* Individual Investments */}
            <div className="space-y-2">
              {investments.map((investment: any) => {
                const company = getCompanyInfo(investment.symbol);
                const stockPrice = getStockPrice(investment.symbol);
                const currentValue = investment.shares * parseFloat(stockPrice.price || 0);
                const invested = parseFloat(investment.totalInvested || 0);
                const gainLoss = currentValue - invested;
                const gainLossPercent = invested > 0 ? (gainLoss / invested) * 100 : 0;

                if (!company) return null;

                const IconComponent = company.icon;

                return (
                  <div key={investment.symbol} className="border rounded-lg p-3 bg-white dark:bg-gray-900">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${company.color} rounded-lg flex items-center justify-center`}>
                          <IconComponent className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{company.name}</div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">{company.sector}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm font-bold">
                          <RiyalSymbol size="sm" />
                          {currentValue.toFixed(2)}
                        </div>
                        <div className={`flex items-center gap-1 text-xs ${
                          gainLoss >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {gainLoss >= 0 ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />}
                          {gainLoss >= 0 ? '+' : ''}{gainLoss.toFixed(2)} ر.س
                          ({gainLoss >= 0 ? '+' : ''}{gainLossPercent.toFixed(1)}%)
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded p-2">
                      <div>
                        <div className="font-medium">عدد الأسهم</div>
                        <div>{investment.shares}</div>
                      </div>
                      <div>
                        <div className="font-medium">سعر السهم</div>
                        <div>{parseFloat(stockPrice.price || 0).toFixed(2)} ر.س</div>
                      </div>
                      <div>
                        <div className="font-medium">المبلغ المستثمر</div>
                        <div>{invested.toFixed(2)} ر.س</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}