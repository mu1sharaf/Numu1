import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Plus, 
  Target, 
  Gift,
  CheckCircle,
  Clock,
  Coins,
  Baby,
  Star,
  Trophy
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import BackButton from "@/components/BackButton";
import type { ParentalTask, InsertParentalTask } from "@shared/schema";

interface CreateTaskData {
  childId: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  rewardAmount: number;
  requiredCount: number;
  emoji: string;
  dueDate?: string;
}

export default function ParentalTasks() {
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState(false);
  const [taskForm, setTaskForm] = useState<CreateTaskData>({
    childId: "demo-child",
    title: "",
    titleAr: "",
    description: "",
    descriptionAr: "",
    rewardAmount: 10,
    requiredCount: 1,
    emoji: "🎯"
  });

  // Fetch parental tasks
  const { data: tasks = [], isLoading } = useQuery<ParentalTask[]>({
    queryKey: ["/api/parental-tasks/parent"]
  });

  // Create task mutation
  const createTaskMutation = useMutation({
    mutationFn: (data: CreateTaskData) => 
      apiRequest("/api/parental-tasks", "POST", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/parental-tasks/parent"] });
      toast({
        title: "تم إنشاء المهمة بنجاح! 🎉",
        description: "تم إضافة المهمة الجديدة لطفلك"
      });
      setIsCreating(false);
      setTaskForm({
        childId: "demo-child",
        title: "",
        titleAr: "",
        description: "",
        descriptionAr: "",
        rewardAmount: 10,
        requiredCount: 1,
        emoji: "🎯"
      });
    },
    onError: (error: any) => {
      toast({
        title: "خطأ في إنشاء المهمة",
        description: error.message || "حدث خطأ أثناء إنشاء المهمة",
        variant: "destructive"
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!taskForm.title || !taskForm.description || taskForm.rewardAmount <= 0) {
      toast({
        title: "بيانات ناقصة",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive"
      });
      return;
    }

    createTaskMutation.mutate(taskForm);
  };

  const extractRequiredCount = (text: string): number => {
    const match = text.match(/\d+/);
    return match ? parseInt(match[0]) : 1;
  };

  const emojis = ["🎯", "💰", "📚", "🏃‍♂️", "🧹", "📝", "🎨", "🏆", "⭐", "💎"];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 dark:from-gray-900 dark:to-gray-800 p-4">
        <div className="container mx-auto max-w-6xl space-y-6">
          {/* Back Button */}
          <div className="flex justify-start">
            <BackButton to="/parental" />
          </div>
          
          {/* Header */}
          <Card className="border-0 bg-gradient-to-r from-orange-500 to-amber-500 text-white">
            <CardContent className="p-6 bg-[#009488]">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-full">
                  <Baby className="h-8 w-8" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">نظام المهام التحفيزية</h1>
                  <p className="text-orange-100">أنشئ مهام مالية لتحفيز طفلك وتعليمه إدارة المال</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Create Task Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-orange-500" />
                  إضافة مهمة جديدة
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!isCreating ? (
                  <Button 
                    onClick={() => setIsCreating(true)}
                    className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    إنشاء مهمة تحفيزية
                  </Button>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label>📌 عنوان المهمة</Label>
                      <Input
                        value={taskForm.title}
                        onChange={(e) => setTaskForm({...taskForm, title: e.target.value, titleAr: e.target.value})}
                        placeholder="مثال: ادخر 10 ريالات"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label>📝 وصف المهمة</Label>
                      <Textarea
                        value={taskForm.description}
                        onChange={(e) => {
                          const desc = e.target.value;
                          const count = extractRequiredCount(desc);
                          setTaskForm({
                            ...taskForm, 
                            description: desc, 
                            descriptionAr: desc,
                            requiredCount: count
                          });
                        }}
                        placeholder="وصف مفصل للمهمة (اكتب رقم للتكرار مثل: ادخر 5 مرات)"
                        required
                      />
                      {taskForm.requiredCount > 1 && (
                        <p className="text-sm text-muted-foreground mt-1">
                          عدد مرات التكرار المطلوب: {taskForm.requiredCount}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <Label>💰 المكافأة المالية (ريال)</Label>
                      <Input
                        type="number"
                        min="1"
                        max="100"
                        value={taskForm.rewardAmount}
                        onChange={(e) => setTaskForm({...taskForm, rewardAmount: parseInt(e.target.value) || 0})}
                        required
                      />
                    </div>
                    
                    <div>
                      <Label>😊 اختر رمز تعبيري</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {emojis.map((emoji) => (
                          <Button
                            key={emoji}
                            type="button"
                            variant={taskForm.emoji === emoji ? "default" : "outline"}
                            size="sm"
                            onClick={() => setTaskForm({...taskForm, emoji})}
                          >
                            {emoji}
                          </Button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        type="submit" 
                        disabled={createTaskMutation.isPending}
                        className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                      >
                        {createTaskMutation.isPending ? "جاري الحفظ..." : "➕ إضافة المهمة"}
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setIsCreating(false)}
                      >
                        إلغاء
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Tasks Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  ملخص المهام
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Target className="h-8 w-8 mx-auto text-blue-500 mb-2" />
                    <div className="text-2xl font-bold text-blue-600">
                      {tasks.filter(t => !t.isCompleted).length}
                    </div>
                    <div className="text-sm text-muted-foreground">مهام نشطة</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <CheckCircle className="h-8 w-8 mx-auto text-green-500 mb-2" />
                    <div className="text-2xl font-bold text-green-600">
                      {tasks.filter(t => t.isCompleted).length}
                    </div>
                    <div className="text-sm text-muted-foreground">مهام مكتملة</div>
                  </div>
                </div>
                
                <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Coins className="h-5 w-5 text-amber-500" />
                    <span className="font-semibold">إجمالي المكافآت</span>
                  </div>
                  <div className="text-2xl font-bold text-amber-600">
                    {tasks.reduce((total, task) => total + parseFloat(task.rewardAmount), 0)} ريال
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tasks List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                مهام الطفل ({tasks.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto"></div>
                  <p className="mt-2 text-muted-foreground">جاري تحميل المهام...</p>
                </div>
              ) : tasks.length === 0 ? (
                <div className="text-center py-8">
                  <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">لا توجد مهام حتى الآن</p>
                  <p className="text-sm text-muted-foreground">قم بإنشاء مهمة جديدة لطفلك</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {tasks.map((task) => (
                    <Card key={task.id} className="border-l-4 border-l-orange-500">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-2xl">{task.emoji}</span>
                              <h3 className="font-semibold text-lg">{task.title}</h3>
                              <Badge variant={task.isCompleted ? "default" : "secondary"}>
                                {task.isCompleted ? "مكتملة" : "نشطة"}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground mb-3">{task.description}</p>
                            
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span>التقدم</span>
                                <span>{task.currentCount} من {task.requiredCount}</span>
                              </div>
                              <Progress 
                                value={(task.currentCount / task.requiredCount) * 100} 
                                className="h-2"
                              />
                            </div>
                          </div>
                          
                          <div className="text-right ml-4">
                            <div className="flex items-center gap-1 text-amber-600 font-semibold">
                              <Coins className="h-4 w-4" />
                              <span>{task.rewardAmount} ريال</span>
                            </div>
                            {task.isCompleted && task.isRewardPaid && (
                              <Badge variant="outline" className="mt-2 text-green-600 border-green-600">
                                <Gift className="h-3 w-3 mr-1" />
                                تم دفع المكافأة
                              </Badge>
                            )}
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
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}