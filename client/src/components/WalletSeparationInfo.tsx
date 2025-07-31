import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Target, Wallet, Users, CheckCircle, Info } from "lucide-react";
import { useLocation } from "wouter";

export default function WalletSeparationInfo() {
  const [, setLocation] = useLocation();

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-700 shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-xl flex items-center justify-center flex-shrink-0">
            <Info className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-blue-900 dark:text-blue-100 mb-3">
              فصل كامل للمحافظ - استقلالية تامة
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-sm text-blue-800 dark:text-blue-200">
                    كل محفظة لها رصيد مستقل كلياً
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-sm text-blue-800 dark:text-blue-200">
                    أهداف ادخار منفصلة لكل محفظة
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-sm text-blue-800 dark:text-blue-200">
                    معاملات وسجلات مالية منفصلة
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-sm text-blue-800 dark:text-blue-200">
                    رقابة أبوية للمراقبة فقط
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-purple-600 flex-shrink-0" />
                  <span className="text-sm text-blue-800 dark:text-blue-200">
                    الأطفال يديرون أهدافهم بأنفسهم
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-orange-600 flex-shrink-0" />
                  <span className="text-sm text-blue-800 dark:text-blue-200">
                    لا تداخل في العمليات المالية
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg p-4 mb-4">
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                كيف يعمل الفصل:
              </h4>
              <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <li>• البالغون: رصيد مستقل + أهداف مستقلة + معاملات منفصلة</li>
                <li>• الأطفال: رصيد مستقل + أهداف مستقلة + معاملات منفصلة</li>
                <li>• الوالدان: مراقبة وإشراف بدون تدخل مباشر في المحفظة</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLocation('/parental-oversight')}
                className="text-blue-700 border-blue-300 hover:bg-blue-50"
              >
                <Shield className="w-4 h-4 ml-1" />
                الرقابة الأبوية
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLocation('/goals')}
                className="text-purple-700 border-purple-300 hover:bg-purple-50"
              >
                <Target className="w-4 h-4 ml-1" />
                أهداف البالغين
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLocation('/children/goals')}
                className="text-green-700 border-green-300 hover:bg-green-50"
              >
                <Wallet className="w-4 h-4 ml-1" />
                أهداف الأطفال
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}