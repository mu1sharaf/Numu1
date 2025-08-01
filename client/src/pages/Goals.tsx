import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { formatCurrency, formatCurrencyWithSymbol } from "@/lib/utils";
import { Target, Plus, TrendingUp, Calendar, CheckCircle } from "lucide-react";
import RiyalSymbol from "@/components/RiyalSymbol";

export default function Goals() {
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false);
  const [goalTitle, setGoalTitle] = useState("");
  const [goalTitleAr, setGoalTitleAr] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [emoji, setEmoji] = useState("🎯");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: savingsGoals = [] } = useQuery({
    queryKey: ["/api/savings-goals"],
    queryFn: () => fetch("/api/savings-goals?walletType=adult").then(res => res.json()),
  });

  const createGoalMutation = useMutation({
    mutationFn: async (data: any) => {
      await apiRequest("POST", "/api/savings-goals", { ...data, walletType: "adult" });
    },
    onSuccess: () => {
      toast({
        title: "تم إنشاء الهدف",
        description: "تم إضافة هدف الادخار الجديد بنجاح",
      });
      setIsAddGoalOpen(false);
      resetForm();
      queryClient.invalidateQueries({ queryKey: ["/api/savings-goals"] });
    },
    onError: (error) => {
      toast({
        title: "خطأ في إنشاء الهدف",
        description: "حدث خطأ أثناء إنشاء هدف الادخار",
        variant: "destructive",
      });
    },
  });

  const addToGoalMutation = useMutation({
    mutationFn: async ({ goalId, amount }: { goalId: string; amount: string }) => {
      await apiRequest("PATCH", `/api/savings-goals/${goalId}/add`, { amount });
    },
    onSuccess: () => {
      toast({
        title: "تم إضافة المبلغ",
        description: "تم إضافة المبلغ إلى هدف الادخار بنجاح",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/savings-goals"] });
    },
    onError: (error) => {
      toast({
        title: "خطأ في الإضافة",
        description: "حدث خطأ أثناء إضافة المبلغ",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setGoalTitle("");
    setGoalTitleAr("");
    setTargetAmount("");
    setEmoji("🎯");
  };

  const handleCreateGoal = () => {
    if (!goalTitleAr || !targetAmount) {
      toast({
        title: "بيانات ناقصة",
        description: "يرجى إدخال عنوان الهدف والمبلغ المستهدف",
        variant: "destructive",
      });
      return;
    }

    const amount = parseFloat(targetAmount);
    if (amount <= 0) {
      toast({
        title: "مبلغ غير صحيح",
        description: "يرجى إدخال مبلغ مستهدف صحيح",
        variant: "destructive",
      });
      return;
    }

    createGoalMutation.mutate({
      title: goalTitle || goalTitleAr,
      titleAr: goalTitleAr,
      targetAmount: targetAmount,
      emoji: emoji,
    });
  };

  const handleAddToGoal = (goalId: string) => {
    const amount = prompt("كم تريد أن تضيف لهذا الهدف؟");
    if (amount && parseFloat(amount) > 0) {
      addToGoalMutation.mutate({ goalId, amount });
    }
  };

  const totalGoals = savingsGoals.length;
  const completedGoals = savingsGoals.filter((goal: any) => goal.isCompleted).length;
  const totalSaved = savingsGoals.reduce((sum: number, goal: any) => sum + parseFloat(goal.currentAmount), 0);
  const totalTarget = savingsGoals.reduce((sum: number, goal: any) => sum + parseFloat(goal.targetAmount), 0);

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            🎯 أهداف الادخار
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            حدد أهدافك وحققها خطوة بخطوة
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-0 shadow-md">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalGoals}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">إجمالي الأهداف</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{completedGoals}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">أهداف مكتملة</p>
            </CardContent>
          </Card>
        </div>

        {/* Total Progress */}
        {totalTarget > 0 && (
          <Card className="bg-gradient-to-r from-emerald-500 to-primary text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">إجمالي التقدم</h3>
                  <p className="text-sm opacity-90">مجموع جميع أهدافك</p>
                </div>
                <TrendingUp className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{formatCurrencyWithSymbol(totalSaved, "sm")}</span>
                  <span>{formatCurrencyWithSymbol(totalTarget, "sm")}</span>
                </div>
                <Progress value={(totalSaved / totalTarget) * 100} className="bg-white/20" />
                <p className="text-center text-sm opacity-90">
                  {Math.round((totalSaved / totalTarget) * 100)}% من الهدف العام
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Add Goal Button */}
        <Dialog open={isAddGoalOpen} onOpenChange={setIsAddGoalOpen}>
          <DialogTrigger asChild>
            <Button className="w-full bg-primary hover:bg-primary-600">
              <Plus className="w-5 h-5 ml-2" />
              إضافة هدف جديد
            </Button>
          </DialogTrigger>
          <DialogContent aria-describedby="create-goal-description">
            <DialogHeader>
              <DialogTitle>إنشاء هدف ادخار جديد</DialogTitle>
            </DialogHeader>
            <p id="create-goal-description" className="sr-only">
              أنشئ هدف ادخار جديد مع تحديد المبلغ والوقت المطلوب
            </p>
            <div className="space-y-4">
              <div>
                <Label htmlFor="goal-title-ar">عنوان الهدف (بالعربية)</Label>
                <Input
                  id="goal-title-ar"
                  placeholder="مثال: PlayStation 5"
                  value={goalTitleAr}
                  onChange={(e) => setGoalTitleAr(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="goal-title">عنوان الهدف (بالإنجليزية)</Label>
                <Input
                  id="goal-title"
                  placeholder="Example: PlayStation 5"
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="target-amount">المبلغ المستهدف</Label>
                <Input
                  id="target-amount"
                  type="number"
                  placeholder="0.00"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="emoji">الرمز التعبيري</Label>
                <div className="grid grid-cols-6 gap-2 mt-2">
                  {["🎯", "🎮", "📱", "💻", "🚗", "🏠", "📚", "✈️", "👕", "⌚", "🎸", "🏀"].map((e) => (
                    <Button
                      key={e}
                      variant={emoji === e ? "default" : "outline"}
                      className="h-12 text-xl"
                      onClick={() => setEmoji(e)}
                    >
                      {e}
                    </Button>
                  ))}
                </div>
              </div>
              <Button 
                onClick={handleCreateGoal} 
                className="w-full"
                disabled={createGoalMutation.isPending}
              >
                {createGoalMutation.isPending ? "جاري الإنشاء..." : "إنشاء الهدف"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Enhanced Goals List with Modern Design */}
        <div className="space-y-6">
          {savingsGoals.length > 0 ? (
            savingsGoals.map((goal: any) => {
              const progress = (parseFloat(goal.currentAmount) / parseFloat(goal.targetAmount)) * 100;
              const remaining = parseFloat(goal.targetAmount) - parseFloat(goal.currentAmount);
              
              return (
                <Card key={goal.id} className={`border-0 shadow-2xl rounded-3xl overflow-hidden ${
                  goal.isCompleted 
                    ? 'bg-gradient-to-br from-emerald-50 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 border-2 border-emerald-400' 
                    : 'bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 dark:from-purple-900/20 dark:via-blue-900/20 dark:to-indigo-900/20'
                }`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
                  <CardContent className="p-6 relative">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-4 space-x-reverse">
                        <div className={`w-16 h-16 rounded-3xl flex items-center justify-center shadow-xl ${
                          goal.isCompleted 
                            ? 'bg-gradient-to-br from-emerald-400 to-green-500' 
                            : 'bg-gradient-to-br from-purple-400 to-indigo-500'
                        }`}>
                          <span className="text-2xl">{goal.emoji}</span>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">
                            {goal.titleAr || goal.title}
                          </h3>
                          {goal.isCompleted && (
                            <div className="flex items-center text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1 rounded-2xl">
                              <CheckCircle className="w-4 h-4 ml-1" />
                              <span className="text-sm font-medium">مكتمل!</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-lg font-bold text-gray-700 dark:text-gray-200">
                          {formatCurrencyWithSymbol(parseFloat(goal.currentAmount), "md")}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          من {formatCurrencyWithSymbol(parseFloat(goal.targetAmount), "sm")}
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Progress Section with Visual Appeal */}
                    <div className="space-y-4 mb-6">
                      <div className="bg-white/50 dark:bg-gray-800/50 rounded-2xl p-4 backdrop-blur-sm">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-lg font-bold text-gray-700 dark:text-gray-200">
                            {formatCurrencyWithSymbol(parseFloat(goal.currentAmount), "md")}
                          </span>
                          <span className="text-lg font-bold text-gray-700 dark:text-gray-200">
                            {formatCurrencyWithSymbol(parseFloat(goal.targetAmount), "md")}
                          </span>
                        </div>
                        
                        <Progress 
                          value={progress} 
                          className={`h-4 mb-3 ${
                            goal.isCompleted 
                              ? 'bg-emerald-200 dark:bg-emerald-800' 
                              : 'bg-gray-200 dark:bg-gray-700'
                          }`}
                        />
                        
                        <div className="flex justify-between items-center">
                          <div className={`px-4 py-2 rounded-2xl text-sm font-bold ${
                            goal.isCompleted 
                              ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' 
                              : 'bg-blue-500/20 text-blue-700 dark:text-blue-300'
                          }`}>
                            {Math.round(progress)}% مكتمل
                          </div>
                          {!goal.isCompleted && (
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              متبقي: {formatCurrencyWithSymbol(remaining, "sm")}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {!goal.isCompleted && (
                      <Button
                        size="sm"
                        onClick={() => handleAddToGoal(goal.id)}
                        disabled={addToGoalMutation.isPending}
                        className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white"
                      >
                        <Plus className="w-4 h-4 ml-1" />
                        إضافة مبلغ
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <Card className="border-2 border-dashed border-gray-300 dark:border-gray-600">
              <CardContent className="p-8 text-center">
                <Target className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  لا توجد أهداف ادخار حتى الآن
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  ابدأ بإنشاء هدف ادخار لتتبع تقدمك المالي
                </p>
                <Button onClick={() => setIsAddGoalOpen(true)}>
                  <Plus className="w-4 h-4 ml-2" />
                  إنشاء هدف أول
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}
