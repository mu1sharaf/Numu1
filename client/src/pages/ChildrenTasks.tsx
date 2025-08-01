import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Target, 
  Gift,
  CheckCircle,
  Clock,
  Coins,
  Star,
  Trophy,
  Sparkles,
  Zap
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import ChildrenLayout from "@/components/ChildrenLayout";
import VoiceMuteButton from "@/components/VoiceMuteButton";
import BackButton from "@/components/BackButton";
import type { ParentalTask } from "@shared/schema";

export default function ChildrenTasks() {
  const { toast } = useToast();
  const [completingTask, setCompletingTask] = useState<string | null>(null);
  const [notes, setNotes] = useState("");

  // Fetch child tasks
  const { data: tasks = [], isLoading } = useQuery<ParentalTask[]>({
    queryKey: ["/api/parental-tasks/child"]
  });

  // Complete task mutation
  const completeTaskMutation = useMutation({
    mutationFn: ({ taskId, notes }: { taskId: string; notes?: string }) => 
      apiRequest(`/api/parental-tasks/${taskId}/complete`, "POST", { notes }),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/parental-tasks/child"] });
      queryClient.invalidateQueries({ queryKey: ["/api/children/dashboard"] });
      
      const task = tasks.find(t => t.id === variables.taskId);
      if (task) {
        const isFullyCompleted = (task.currentCount + 1) >= task.requiredCount;
        
        if (isFullyCompleted) {
          toast({
            title: "🎉 أحسنت! أنجزت المهمة!",
            description: `تم إضافة ${task.rewardAmount} ريال إلى رصيدك`,
          });
        } else {
          toast({
            title: "📌 تم تنفيذ جزء من المهمة",
            description: `التقدم: ${task.currentCount + 1}/${task.requiredCount}`,
          });
        }
      }
      
      setCompletingTask(null);
      setNotes("");
    },
    onError: (error: any) => {
      toast({
        title: "خطأ في إكمال المهمة",
        description: error.message || "حدث خطأ أثناء إكمال المهمة",
        variant: "destructive"
      });
      setCompletingTask(null);
    }
  });

  const handleCompleteTask = (taskId: string) => {
    setCompletingTask(taskId);
  };

  const submitTaskCompletion = () => {
    if (completingTask) {
      completeTaskMutation.mutate({ taskId: completingTask, notes });
    }
  };

  const activeTasks = tasks.filter(t => !t.isCompleted);
  const completedTasks = tasks.filter(t => t.isCompleted);

  return (
    <ChildrenLayout>
      <VoiceMuteButton position="top-right" size="md" />
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 dark:from-purple-900 dark:via-pink-900 dark:to-blue-900 p-4">
        <div className="container mx-auto max-w-4xl space-y-6">
          {/* Back Button */}
          <div className="flex justify-start">
            <BackButton to="/children" />
          </div>
          
          {/* Header */}
          <Card className="border-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-full">
                  <Star className="h-8 w-8" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">مهامي المثيرة! 🌟</h1>
                  <p className="text-purple-100">أكمل المهام واكسب المكافآت!</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gradient-to-br from-blue-400 to-blue-600 text-white border-0">
              <CardContent className="p-4 text-center">
                <Target className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{activeTasks.length}</div>
                <div className="text-blue-100 text-sm">مهام نشطة</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-green-400 to-green-600 text-white border-0">
              <CardContent className="p-4 text-center">
                <CheckCircle className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{completedTasks.length}</div>
                <div className="text-green-100 text-sm">مهام مكتملة</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-amber-400 to-orange-600 text-white border-0">
              <CardContent className="p-4 text-center">
                <Coins className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">
                  {completedTasks.reduce((total, task) => total + parseFloat(task.rewardAmount), 0)}
                </div>
                <div className="text-amber-100 text-sm">ريال مكتسب</div>
              </CardContent>
            </Card>
          </div>

          {/* Task Completion Modal */}
          {completingTask && (
            <Card className="border-2 border-purple-300 bg-purple-50 dark:bg-purple-900/20">
              <CardHeader>
                <CardTitle className="text-center text-purple-600">
                  <Zap className="h-6 w-6 mx-auto mb-2" />
                  تأكيد إكمال المهمة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>ملاحظات اختيارية (اخبر والديك كيف أكملت المهمة)</Label>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="مثال: قمت بتنظيف غرفتي وترتيب الألعاب..."
                    className="mt-2"
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={submitTaskCompletion}
                    disabled={completeTaskMutation.isPending}
                    className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                  >
                    {completeTaskMutation.isPending ? "جاري الحفظ..." : "✔️ نعم، أكملت المهمة!"}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setCompletingTask(null)}
                    className="flex-1"
                  >
                    إلغاء
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Active Tasks */}
          {activeTasks.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  المهام النشطة ({activeTasks.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {activeTasks.map((task) => (
                    <Card key={task.id} className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-3xl">{task.emoji}</span>
                              <h3 className="font-bold text-lg text-purple-700 dark:text-purple-300">{task.title}</h3>
                            </div>
                            <p className="text-muted-foreground mb-3 text-base">{task.description}</p>
                            
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="font-semibold">التقدم:</span>
                                <span className="font-bold text-purple-600">{task.currentCount} من {task.requiredCount}</span>
                              </div>
                              <Progress 
                                value={(task.currentCount / task.requiredCount) * 100} 
                                className="h-3"
                              />
                            </div>
                            
                            <div className="mt-4">
                              <Button 
                                onClick={() => handleCompleteTask(task.id)}
                                disabled={completeTaskMutation.isPending}
                                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3"
                              >
                                ✔️ أنهيت هذه المهمة!
                              </Button>
                            </div>
                          </div>
                          
                          <div className="text-right ml-4">
                            <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-2 rounded-lg text-center">
                              <Gift className="h-5 w-5 mx-auto mb-1" />
                              <div className="font-bold text-lg">{task.rewardAmount}</div>
                              <div className="text-xs text-amber-100">ريال</div>
                            </div>
                            {task.dueDate && (
                              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
                                <Clock className="h-3 w-3" />
                                <span>{new Date(task.dueDate).toLocaleDateString('ar-SA')}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Completed Tasks */}
          {completedTasks.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  المهام المكتملة ({completedTasks.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {completedTasks.map((task) => (
                    <Card key={task.id} className="border-l-4 border-l-green-500 bg-green-50 dark:bg-green-900/20">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-2xl">{task.emoji}</span>
                              <h3 className="font-semibold text-lg line-through text-muted-foreground">{task.title}</h3>
                              <Badge className="bg-green-500 text-white">
                                ✅ مكتملة
                              </Badge>
                            </div>
                            <p className="text-muted-foreground mb-2">{task.description}</p>
                            <div className="text-sm text-green-600 font-semibold">
                              مكتملة في: {task.completedAt ? new Date(task.completedAt).toLocaleDateString('ar-SA') : 'اليوم'}
                            </div>
                          </div>
                          
                          <div className="text-right ml-4">
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              <Gift className="h-3 w-3 mr-1" />
                              {task.rewardAmount} ريال
                            </Badge>
                            {task.isRewardPaid && (
                              <div className="text-xs text-green-600 mt-1">تم استلام المكافأة</div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Empty State */}
          {isLoading ? (
            <Card>
              <CardContent className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto"></div>
                <p className="mt-2 text-muted-foreground">جاري تحميل المهام...</p>
              </CardContent>
            </Card>
          ) : tasks.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">لا توجد مهام حتى الآن</p>
                <p className="text-sm text-muted-foreground">اطلب من والديك إنشاء مهام مثيرة لك!</p>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </ChildrenLayout>
  );
}