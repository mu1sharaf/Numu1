import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  ArrowUpIcon, 
  ArrowDownIcon,
  Building,
  Briefcase,
  Factory,
  DollarSign,
  Eye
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

interface ChildInvestmentOversightProps {
  childId: string;
}

export default function ChildInvestmentOversight({ childId }: ChildInvestmentOversightProps) {
  // Fetch child's investments for parental oversight
  const { data: childInvestments = [], isLoading } = useQuery<any[]>({
    queryKey: [`/api/parental/investments/${childId}`],
  });

  const getCompanyInfo = (symbol: string) => {
    return companies.find(company => company.symbol === symbol);
  };

  const getTotalInvestmentValue = () => {
    return childInvestments.reduce((total: number, inv: any) => {
      return total + parseFloat(inv.currentValue || 0);
    }, 0);
  };

  const getTotalInvested = () => {
    return childInvestments.reduce((total: number, inv: any) => {
      return total + parseFloat(inv.totalInvested || 0);
    }, 0);
  };

  const getOverallGainLoss = () => {
    return childInvestments.reduce((total: number, inv: any) => {
      return total + parseFloat(inv.gainLoss || 0);
    }, 0);
  };

  const getOverallGainLossPercent = () => {
    const totalInvested = getTotalInvested();
    if (totalInvested === 0) return 0;
    return (getOverallGainLoss() / totalInvested) * 100;
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            استثمارات الطفل
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-4 text-gray-500">
            جاري تحميل البيانات...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (childInvestments.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            استثمارات الطفل
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-4 text-gray-500">
            لم يقم الطفل بأي استثمارات بعد
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            استثمارات الطفل
          </div>
          <Badge variant="secondary">
            {childInvestments.length} استثمار
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Investment Summary */}
        <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-4">
          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                القيمة الحالية
              </div>
              <div className="flex items-center gap-1 text-lg font-bold text-blue-600">
                <RiyalSymbol size="sm" />
                {getTotalInvestmentValue().toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                المبلغ المستثمر
              </div>
              <div className="flex items-center gap-1 text-lg font-semibold">
                <RiyalSymbol size="sm" />
                {getTotalInvested().toFixed(2)}
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t border-blue-200 dark:border-blue-800">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              إجمالي الربح/الخسارة
            </span>
            <div className={`flex items-center gap-1 text-sm font-bold ${
              getOverallGainLoss() >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {getOverallGainLoss() >= 0 ? <ArrowUpIcon className="h-4 w-4" /> : <ArrowDownIcon className="h-4 w-4" />}
              <RiyalSymbol size="sm" />
              {Math.abs(getOverallGainLoss()).toFixed(2)}
              <span className="text-xs">
                ({getOverallGainLoss() >= 0 ? '+' : ''}{getOverallGainLossPercent().toFixed(1)}%)
              </span>
            </div>
          </div>
        </div>

        {/* Individual Investments */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300">
            تفاصيل الاستثمارات:
          </h4>
          
          {childInvestments.map((investment: any, index: number) => {
            const company = getCompanyInfo(investment.symbol);
            const gainLoss = parseFloat(investment.gainLoss || 0);
            const gainLossPercent = parseFloat(investment.gainLossPercent || 0);

            if (!company) return null;

            const IconComponent = company.icon;

            return (
              <div key={index} className="border rounded-lg p-3 bg-white dark:bg-gray-900">
                <div className="flex items-center justify-between mb-3">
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
                      {parseFloat(investment.currentValue || 0).toFixed(2)}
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
                
                <div className="grid grid-cols-4 gap-3 text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded p-2">
                  <div>
                    <div className="font-medium">عدد الأسهم</div>
                    <div>{investment.shares}</div>
                  </div>
                  <div>
                    <div className="font-medium">سعر الشراء</div>
                    <div>{(parseFloat(investment.totalInvested) / investment.shares).toFixed(2)} ر.س</div>
                  </div>
                  <div>
                    <div className="font-medium">السعر الحالي</div>
                    <div>{parseFloat(investment.currentPrice || 0).toFixed(2)} ر.س</div>
                  </div>
                  <div>
                    <div className="font-medium">المبلغ المستثمر</div>
                    <div>{parseFloat(investment.totalInvested || 0).toFixed(2)} ر.س</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}