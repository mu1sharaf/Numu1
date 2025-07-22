import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Target, 
  Plus, 
  Gift,
  Star,
  Trophy,
  Heart,
  Gamepad2,
  Coins,
  Calendar,
  CheckCircle,
  Sparkles
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function ChildrenGoals() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showNewGoal, setShowNewGoal] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [newGoalAmount, setNewGoalAmount] = useState("");
  const [selectedIcon, setSelectedIcon] = useState("🎁");

  // Fetch goals data
  const { data: goalsData = {
    activeGoals: [],
    completedGoals: [],
    totalSaved: 0,
    goalsCompleted: 0
  } } = useQuery({
    queryKey: ["/api/children/goals"],
    enabled: !!user,
  }) as { data: {
    activeGoals: any[];
    completedGoals: any[];
    totalSaved: number;
    goalsCompleted: number;
  }};

  // Create goal mutation
  const createGoalMutation = useMutation({
    mutationFn: async (goal: { title: string; targetAmount: number; icon: string }) => {
      return apiRequest(`/api/children/goals`, {
        method: "POST",
        body: JSON.stringify(goal),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/children/goals"] });
      toast({
        title: "رائع! 🎯",
        description: `تم إنشاء هدفك الجديد: ${newGoalTitle}`,
      });
      setShowNewGoal(false);
      setNewGoalTitle("");
      setNewGoalAmount("");
      setSelectedIcon("🎁");
    },
  });

  // Add money to goal mutation
  const addToGoalMutation = useMutation({
    mutationFn: async ({ goalId, amount }: { goalId: string; amount: number }) => {
      return apiRequest(`/api/children/goals/${goalId}/add`, {
        method: "POST",
        body: JSON.stringify({ amount }),
      });
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/children/goals"] });
      toast({
        title: "ممتاز! 💰",
        description: `أضفت ${variables.amount} ريال لهدفك!`,
      });
    },
  });

  const goalIcons = ["🎁", "🎮", "📱", "🚲", "⚽", "🎨", "📚", "🧸"];

  const handleCreateGoal = () => {
    if (newGoalTitle && newGoalAmount && parseFloat(newGoalAmount) > 0) {
      createGoalMutation.mutate({
        title: newGoalTitle,
        targetAmount: parseFloat(newGoalAmount),
        icon: selectedIcon
      });
    }
  };

  const inspirationalGoals = [
    { title: "دراجة جديدة", amount: 200, icon: "🚲", category: "رياضة" },
    { title: "أدوات رسم", amount: 50, icon: "🎨", category: "فن" },
    { title: "لعبة فيديو", amount: 150, icon: "🎮", category: "ألعاب" },
    { title: "كتب مفيدة", amount: 80, icon: "📚", category: "تعليم" },
  ];

  return (
    <div className="container mx-auto p-4 space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 border-0 text-white">
        <CardContent className="p-6">
          <div className="text-center">
            <Target className="h-16 w-16 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">أهدافي الذكية</h1>
            <p className="text-lg opacity-90">
              خطط وحقق أحلامك خطوة بخطوة!
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <CardContent className="p-4 text-center">
            <Trophy className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-bold text-green-600">{goalsData.goalsCompleted}</div>
            <div className="text-sm text-green-700 dark:text-green-300">أهداف حققتها</div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4 text-center">
            <Coins className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-bold text-blue-600">{goalsData.totalSaved}</div>
            <div className="text-sm text-blue-700 dark:text-blue-300">ريال وفرتها</div>
          </CardContent>
        </Card>
      </div>

      {/* Active Goals */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">أهدافي الحالية</h2>
          <Button 
            onClick={() => setShowNewGoal(true)}
            className="bg-purple-500 hover:bg-purple-600"
          >
            <Plus className="h-4 w-4 ml-1" />
            هدف جديد
          </Button>
        </div>

        {goalsData.activeGoals?.length > 0 ? (
          <div className="space-y-4">
            {goalsData.activeGoals.map((goal: any) => {
              const progress = (goal.currentAmount / goal.targetAmount) * 100;
              const isComplete = progress >= 100;

              return (
                <Card 
                  key={goal.id}
                  className={`transition-all ${
                    isComplete 
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700' 
                      : 'hover:shadow-md'
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      {/* Goal Icon */}
                      <div className={`text-6xl ${isComplete ? 'animate-bounce' : ''}`}>
                        {goal.icon}
                      </div>

                      {/* Goal Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-bold">{goal.title}</h3>
                          {isComplete && <CheckCircle className="h-5 w-5 text-green-500" />}
                        </div>
                        
                        <div className="space-y-3">
                          {/* Progress Bar */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>{goal.currentAmount} ريال</span>
                              <span className="font-semibold">{goal.targetAmount} ريال</span>
                            </div>
                            <Progress value={Math.min(100, progress)} className="h-3" />
                            <div className="text-center text-sm font-medium text-purple-600">
                              {Math.round(progress)}% مكتمل
                            </div>
                          </div>

                          {/* Quick Add Buttons */}
                          {!isComplete && (
                            <div className="flex gap-2">
                              {[5, 10, 20].map(amount => (
                                <Button
                                  key={amount}
                                  size="sm"
                                  variant="outline"
                                  onClick={() => addToGoalMutation.mutate({ goalId: goal.id, amount })}
                                  disabled={addToGoalMutation.isPending}
                                  className="border-purple-300 text-purple-600 hover:bg-purple-50"
                                >
                                  +{amount} ريال
                                </Button>
                              ))}
                            </div>
                          )}

                          {isComplete && (
                            <Badge className="bg-green-500 text-white text-lg px-4 py-2">
                              <Trophy className="h-4 w-4 ml-1" />
                              تهانينا! حققت هدفك! 🎉
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="border-dashed border-2 border-gray-300">
            <CardContent className="p-8 text-center">
              <Target className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-semibold mb-2">ابدأ هدفك الأول!</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                ضع هدفاً لشيء تحلم بشرائه واعمل على تحقيقه
              </p>
              <Button 
                onClick={() => setShowNewGoal(true)}
                className="bg-purple-500 hover:bg-purple-600"
              >
                <Plus className="h-4 w-4 ml-1" />
                إنشاء هدف جديد
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Inspirational Goals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-yellow-500" />
            أهداف ملهمة
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {inspirationalGoals.map((goal, index) => (
              <div
                key={index}
                className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg cursor-pointer hover:scale-105 transition-transform"
                onClick={() => {
                  setNewGoalTitle(goal.title);
                  setNewGoalAmount(goal.amount.toString());
                  setSelectedIcon(goal.icon);
                  setShowNewGoal(true);
                }}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">{goal.icon}</div>
                  <div className="font-semibold text-sm">{goal.title}</div>
                  <div className="text-xs text-purple-600">{goal.amount} ريال</div>
                  <Badge variant="outline" className="mt-1 text-xs">
                    {goal.category}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Completed Goals */}
      {goalsData.completedGoals?.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-green-500" />
              الأهداف المحققة ({goalsData.completedGoals.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {goalsData.completedGoals.map((goal: any) => (
                <div key={goal.id} className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl">{goal.icon}</div>
                  <div className="flex-1">
                    <div className="font-medium">{goal.title}</div>
                    <div className="text-sm text-green-600">{goal.targetAmount} ريال</div>
                  </div>
                  <Badge className="bg-green-500 text-white">
                    <CheckCircle className="h-3 w-3 ml-1" />
                    مكتمل
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* New Goal Modal */}
      {showNewGoal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="text-center">
                  <Plus className="h-12 w-12 mx-auto mb-2 text-purple-500" />
                  <h2 className="text-xl font-bold">هدف جديد</h2>
                </div>

                {/* Goal Icon Selection */}
                <div>
                  <label className="block text-sm font-medium mb-2">اختر رمز الهدف:</label>
                  <div className="grid grid-cols-4 gap-2">
                    {goalIcons.map((icon) => (
                      <Button
                        key={icon}
                        variant={selectedIcon === icon ? "default" : "outline"}
                        onClick={() => setSelectedIcon(icon)}
                        className="h-12 text-2xl"
                      >
                        {icon}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Goal Title */}
                <div>
                  <label className="block text-sm font-medium mb-2">اسم الهدف:</label>
                  <Input
                    placeholder="مثل: دراجة جديدة، لعبة فيديو..."
                    value={newGoalTitle}
                    onChange={(e) => setNewGoalTitle(e.target.value)}
                  />
                </div>

                {/* Goal Amount */}
                <div>
                  <label className="block text-sm font-medium mb-2">المبلغ المطلوب (ريال):</label>
                  <Input
                    type="number"
                    placeholder="مثل: 100"
                    value={newGoalAmount}
                    onChange={(e) => setNewGoalAmount(e.target.value)}
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-2">
                  <Button 
                    onClick={handleCreateGoal}
                    disabled={!newGoalTitle || !newGoalAmount || createGoalMutation.isPending}
                    className="flex-1 bg-purple-500 hover:bg-purple-600"
                  >
                    <Target className="h-4 w-4 ml-1" />
                    إنشاء الهدف
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowNewGoal(false)}
                  >
                    إلغاء
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Motivation Footer */}
      <Card className="bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30 border-pink-200 dark:border-pink-800">
        <CardContent className="p-6 text-center">
          <Heart className="h-12 w-12 mx-auto mb-4 text-pink-500" />
          <h3 className="text-xl font-bold text-pink-700 dark:text-pink-300 mb-2">
            كل هدف خطوة نحو المستقبل
          </h3>
          <p className="text-pink-600 dark:text-pink-400">
            عندما تضع هدفاً وتعمل على تحقيقه، تتعلم قيمة الصبر والمثابرة
          </p>
        </CardContent>
      </Card>
    </div>
  );
}