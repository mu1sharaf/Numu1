import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Settings, FileText, Plus, Eye, Shield, Bot, ArrowUpRight, LineChart, BarChart3, TrendingUp, ExternalLink, Lightbulb } from "lucide-react";
import Layout from "@/components/Layout";
import { apiRequest, queryClient } from "@/lib/queryClient";
import RiyalSymbol from "@/components/RiyalSymbol";
import SmartRecommendations from "@/components/SmartRecommendations";

interface Child {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  balance: string;
  points: number;
  createdAt: string;
}

interface ParentalReport {
  id: string;
  title: string;
  content: string;
  reportType: "weekly" | "monthly" | "spending_alert" | "achievement";
  aiGenerated: boolean;
  createdAt: string;
}

export default function ParentalDashboard() {
  const [selectedChild, setSelectedChild] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  const { data: children = [], isLoading: childrenLoading } = useQuery<Child[]>({
    queryKey: ["/api/parental/children"],
  });

  const { data: reports = [], isLoading: reportsLoading } = useQuery<ParentalReport[]>({
    queryKey: ["/api/parental/reports"],
  });

  // Fetch children's spending data for recommendations
  const { data: childrenSpendingData } = useQuery({
    queryKey: ["/api/children/dashboard"],
    enabled: children.length > 0,
  });

  const { data: weeklyProgressData } = useQuery({
    queryKey: ["/api/children/weekly-progress"], 
    enabled: children.length > 0,
  });

  const createChildMutation = useMutation({
    mutationFn: async (childData: any) => {
      return await apiRequest("/api/parental/create-child", "POST", childData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/parental/children"] });
    },
  });

  const handleCreateChild = () => {
    const childData = {
      firstName: prompt("اسم الطفل الأول:"),
      lastName: prompt("اسم الطفل الأخير:"),
      pin: prompt("رقم PIN (4 أرقام):"),
    };

    if (childData.firstName && childData.pin?.length === 4) {
      createChildMutation.mutate(childData);
    }
  };

  if (childrenLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[hsl(30,20%,25%)] mx-auto mb-4"></div>
            <p className="text-[hsl(25,40%,40%)]">جاري التحميل...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[hsl(30,20%,25%)] mb-2">لوحة الرقابة الأبوية</h1>
            <p className="text-[hsl(25,40%,40%)]">إدارة حسابات الأطفال ومراقبة نشاطهم المالي</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => setLocation('/parental-reports')}
              variant="outline"
              className="border-[hsl(25,40%,40%)] text-[hsl(30,20%,25%)] hover:bg-[hsl(45,25%,85%)]"
            >
              <BarChart3 className="w-4 h-4 ml-2" />
              التقارير المفصلة
            </Button>
            <Button
              onClick={handleCreateChild}
              className="bg-gradient-to-r from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] text-[hsl(45,30%,92%)]"
            >
              <Plus className="w-4 h-4 ml-2" />
              إضافة طفل جديد
            </Button>
          </div>
        </div>

        {/* Smart Recommendations Section - Show for demo purposes with sample data */}
        {children.length > 0 ? (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-[hsl(30,20%,25%)] flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-[hsl(30,20%,25%)]" />
              توصيات ذكية لطفلك
            </h2>
            <SmartRecommendations 
              childData={{
                weeklyAllowance: (childrenSpendingData as any)?.weeklyAllowance || 50,
                weeklySpent: (weeklyProgressData as any)?.spent || 45, // Demo: High spending (90% of allowance)
                weeklySaved: (weeklyProgressData as any)?.saved || 5, // Demo: Low savings
                completedGoals: (childrenSpendingData as any)?.savingsGoals?.filter((goal: any) => goal.completed || goal.currentAmount >= goal.targetAmount).length || 1,
                totalGoals: (childrenSpendingData as any)?.savingsGoals?.length || 2,
                spendingCategories: {
                  entertainment: ((weeklyProgressData as any)?.spent || 45) * 0.7, // Demo: High entertainment spending
                  food: ((weeklyProgressData as any)?.spent || 45) * 0.15,
                  toys: ((weeklyProgressData as any)?.spent || 45) * 0.1,
                  other: ((weeklyProgressData as any)?.spent || 45) * 0.05
                }
              }}
              childName={children[0]?.firstName || "طفلك"}
            />
          </div>
        ) : null}

        <Tabs defaultValue="children" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-[hsl(45,25%,85%)]">
            <TabsTrigger value="children" className="data-[state=active]:bg-[hsl(30,20%,25%)] data-[state=active]:text-[hsl(45,30%,92%)]">
              <Users className="w-4 h-4 ml-2" />
              الأطفال
            </TabsTrigger>
            <TabsTrigger value="reports" className="data-[state=active]:bg-[hsl(30,20%,25%)] data-[state=active]:text-[hsl(45,30%,92%)]">
              <FileText className="w-4 h-4 ml-2" />
              التقارير
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-[hsl(30,20%,25%)] data-[state=active]:text-[hsl(45,30%,92%)]">
              <Settings className="w-4 h-4 ml-2" />
              الإعدادات
            </TabsTrigger>
          </TabsList>

          <TabsContent value="children" className="space-y-4">
            {children.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <div className="w-16 h-16 bg-[hsl(30,20%,25%)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-[hsl(45,30%,92%)]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[hsl(30,20%,25%)] mb-2">لا يوجد أطفال مسجلين</h3>
                  <p className="text-[hsl(25,40%,40%)] mb-4">ابدأ بإنشاء محفظة لطفلك لتعليمه أساسيات المال والادخار</p>
                  <Button onClick={handleCreateChild} className="bg-gradient-to-r from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] text-[hsl(45,30%,92%)]">
                    إنشاء محفظة طفل
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {children.map((child: Child) => (
                  <Card key={child.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg text-[hsl(30,20%,25%)]">
                          {child.firstName} {child.lastName}
                        </CardTitle>
                        <Badge variant="secondary" className="bg-[hsl(48,35%,90%)] text-[hsl(30,20%,25%)]">
                          طفل
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-[hsl(25,40%,40%)]">الرصيد:</span>
                        <span className="font-semibold text-[hsl(30,20%,25%)] flex items-center gap-1">{child.balance} <RiyalSymbol size="sm" /></span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-[hsl(25,40%,40%)]">النقاط:</span>
                        <div className="flex items-center">
                          <ArrowUpRight className="w-4 h-4 text-black dark:text-white ml-1" />
                          <span className="font-semibold text-[hsl(30,20%,25%)]">{child.points}</span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full border-[hsl(25,40%,40%)] text-[hsl(30,20%,25%)] hover:bg-[hsl(45,25%,85%)]"
                        onClick={() => setSelectedChild(child.id)}
                      >
                        <Eye className="w-4 h-4 ml-2" />
                        عرض التفاصيل
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            {reportsLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[hsl(30,20%,25%)] mx-auto mb-4"></div>
                <p className="text-[hsl(25,40%,40%)]">جاري تحميل التقارير...</p>
              </div>
            ) : reports.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <div className="w-16 h-16 bg-[hsl(30,20%,25%)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-8 h-8 text-[hsl(45,30%,92%)]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[hsl(30,20%,25%)] mb-2">لا توجد تقارير</h3>
                  <p className="text-[hsl(25,40%,40%)]">ستظهر التقارير الأسبوعية والشهرية هنا تلقائياً</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {reports.map((report: ParentalReport) => (
                  <Card key={report.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg text-[hsl(30,20%,25%)]">{report.title}</CardTitle>
                        <div className="flex items-center gap-2">
                          {report.aiGenerated && (
                            <Badge variant="secondary" className="bg-[hsl(42,55%,65%)] text-black flex items-center">
                              <Bot className="w-3 h-3 ml-1 text-black" />
                              مُولد بالذكاء الاصطناعي
                            </Badge>
                          )}
                          <Badge 
                            variant="outline" 
                            className={`
                              ${report.reportType === 'weekly' ? 'border-blue-200 text-blue-800' : ''}
                              ${report.reportType === 'monthly' ? 'border-green-200 text-green-800' : ''}
                              ${report.reportType === 'spending_alert' ? 'border-red-200 text-red-800' : ''}
                              ${report.reportType === 'achievement' ? 'border-yellow-200 text-yellow-800' : ''}
                            `}
                          >
                            {report.reportType === 'weekly' && 'أسبوعي'}
                            {report.reportType === 'monthly' && 'شهري'}
                            {report.reportType === 'spending_alert' && 'تنبيه إنفاق'}
                            {report.reportType === 'achievement' && 'إنجاز'}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm text-[hsl(25,40%,40%)]">
                        {new Date(report.createdAt).toLocaleDateString('ar-SA')}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-[hsl(30,20%,25%)] leading-relaxed">{report.content}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-[hsl(30,20%,25%)] flex items-center">
                  <Shield className="w-5 h-5 ml-2" />
                  إعدادات الرقابة الأبوية
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[hsl(25,40%,40%)]">اختر طفلاً من قائمة الأطفال لتخصيص إعدادات الرقابة الأبوية الخاصة به.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}