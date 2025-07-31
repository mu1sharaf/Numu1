import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Layout from "@/components/Layout";
import { useTheme } from "@/components/ThemeProvider";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useState, useEffect } from "react";
import { 
  User, 
  Settings, 
  Shield, 
  Globe, 
  Moon, 
  Sun, 
  LogOut,
  Edit,
  Star,
  Trophy,
  Target,
  GraduationCap,
  Bell,
  Lock
} from "lucide-react";

interface UserData {
  id?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  points?: number;
  pin?: string;
  profileImageUrl?: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  earned: boolean;
}

interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: string;
  currentAmount: string;
}

interface UserProgress {
  id: string;
  completed: boolean;
}

export default function Profile() {
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isPinDialogOpen, setIsPinDialogOpen] = useState(false);
  const [newPin, setNewPin] = useState("");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const { data: user, isLoading } = useQuery<UserData>({
    queryKey: ["/api/auth/user"],
    retry: false,
  });

  const { data: userAchievements = [] } = useQuery<Achievement[]>({
    queryKey: ["/api/user-achievements"],
  });

  const { data: savingsGoals = [] } = useQuery<SavingsGoal[]>({
    queryKey: ["/api/savings-goals"],
  });

  const { data: userProgress = [] } = useQuery<UserProgress[]>({
    queryKey: ["/api/education/progress"],
  });

  // Safe data handling
  const safeUser = user || {} as UserData;
  const safeUserAchievements = Array.isArray(userAchievements) ? userAchievements : [];
  const safeSavingsGoals = Array.isArray(savingsGoals) ? savingsGoals : [];
  const safeUserProgress = Array.isArray(userProgress) ? userProgress : [];

  useEffect(() => {
    if (safeUser.firstName) {
      setFirstName(safeUser.firstName);
    }
    if (safeUser.lastName) {
      setLastName(safeUser.lastName);
    }
  }, [safeUser.firstName, safeUser.lastName]);

  const updatePinMutation = useMutation({
    mutationFn: async (pin: string) => {
      await apiRequest("PATCH", "/api/auth/user/pin", { pin });
    },
    onSuccess: () => {
      toast({
        title: "تم تحديث الرقم السري",
        description: "تم تغيير رقمك السري بنجاح",
      });
      setIsPinDialogOpen(false);
      setNewPin("");
    },
    onError: (error) => {
      toast({
        title: "خطأ في تحديث الرقم السري",
        description: "حدث خطأ أثناء تغيير الرقم السري",
        variant: "destructive",
      });
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (data: { firstName: string; lastName: string }) => {
      await apiRequest("PATCH", "/api/auth/user/profile", data);
    },
    onSuccess: () => {
      toast({
        title: "تم تحديث الملف الشخصي",
        description: "تم حفظ بياناتك بنجاح",
      });
      setIsEditingProfile(false);
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
    onError: (error) => {
      toast({
        title: "خطأ في تحديث الملف الشخصي",
        description: "حدث خطأ أثناء حفظ البيانات",
        variant: "destructive",
      });
    },
  });

  const handlePinUpdate = () => {
    if (!newPin || newPin.length < 4) {
      toast({
        title: "رقم سري غير صالح",
        description: "يجب أن يكون الرقم السري 4 أرقام على الأقل",
        variant: "destructive",
      });
      return;
    }
    updatePinMutation.mutate(newPin);
  };

  const handleProfileUpdate = () => {
    if (!firstName.trim() || !lastName.trim()) {
      toast({
        title: "بيانات غير مكتملة",
        description: "يرجى إدخال الاسم الأول والأخير",
        variant: "destructive",
      });
      return;
    }
    updateProfileMutation.mutate({ firstName: firstName.trim(), lastName: lastName.trim() });
  };

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/auth/logout", {});
    },
    onSuccess: () => {
      queryClient.clear();
      window.location.href = "/";
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        queryClient.clear();
        window.location.href = "/";
      }
    },
  });

  // Calculate stats
  const totalGoals = safeSavingsGoals.length;
  const completedLessons = safeUserProgress.filter((p) => p.completed).length;
  const totalAchievements = safeUserAchievements.length;

  if (isLoading) {
    return (
      <Layout 
        showTopBar={true} 
        topBarTitle="الملف الشخصي" 
        topBarVariant="gradient"
      >
        <div className="p-6 space-y-6">
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
          <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout 
      showTopBar={true} 
      topBarTitle="الملف الشخصي" 
      topBarVariant="gradient"
    >
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-b-3xl">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={safeUser.profileImageUrl} />
              <AvatarFallback className="bg-white/20 text-white text-xl">
                {safeUser.firstName?.[0] || safeUser.email?.[0] || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-xl font-bold">
                {safeUser.firstName && safeUser.lastName ? 
                  `${safeUser.firstName} ${safeUser.lastName}` : 
                  safeUser.firstName || safeUser.email || 'مستخدم نمو'
                }
              </h1>
              <p className="text-blue-100 text-sm">{safeUser.email || 'demo@smartfi.app'}</p>
              <div className="flex items-center gap-2 mt-2">
                <Star className="h-4 w-4 text-yellow-300" />
                <span className="text-sm">{safeUser.points || 150} نقطة</span>
              </div>
            </div>
            <Dialog open={isEditingProfile} onOpenChange={setIsEditingProfile}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                  <Edit className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>تحديث الملف الشخصي</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="firstName">الاسم الأول</Label>
                    <Input
                      id="firstName"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="أدخل الاسم الأول"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">الاسم الأخير</Label>
                    <Input
                      id="lastName"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="أدخل الاسم الأخير"
                    />
                  </div>
                  <Button 
                    onClick={handleProfileUpdate}
                    disabled={updateProfileMutation.isPending}
                    className="w-full"
                  >
                    {updateProfileMutation.isPending ? "جاري الحفظ..." : "حفظ التغييرات"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-lg font-bold">{totalAchievements}</div>
              <div className="text-xs text-blue-100">الإنجازات</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">{totalGoals}</div>
              <div className="text-xs text-blue-100">الأهداف</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">{completedLessons}</div>
              <div className="text-xs text-blue-100">الدروس</div>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">الإعدادات</h2>
          
          {/* Theme Toggle */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                  <div>
                    <div className="font-medium">المظهر</div>
                    <div className="text-sm text-gray-500">
                      {theme === 'dark' ? 'المظهر الداكن' : 'المظهر الفاتح'}
                    </div>
                  </div>
                </div>
                <Switch
                  checked={theme === 'dark'}
                  onCheckedChange={toggleTheme}
                />
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                الأمان والخصوصية
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Dialog open={isPinDialogOpen} onOpenChange={setIsPinDialogOpen}>
                <DialogTrigger asChild>
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                    <div className="flex items-center gap-3">
                      <Lock className="h-4 w-4" />
                      <span className="text-sm">تغيير الرقم السري</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {safeUser.pin ? '••••' : 'غير محدد'}
                    </span>
                  </div>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>تغيير الرقم السري</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="newPin">الرقم السري الجديد</Label>
                      <Input
                        id="newPin"
                        type="password"
                        value={newPin}
                        onChange={(e) => setNewPin(e.target.value)}
                        placeholder="أدخل رقم سري من 4 أرقام"
                        maxLength={6}
                      />
                    </div>
                    <Button 
                      onClick={handlePinUpdate}
                      disabled={updatePinMutation.isPending}
                      className="w-full"
                    >
                      {updatePinMutation.isPending ? "جاري التحديث..." : "تحديث الرقم السري"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* Logout Button */}
          <Card>
            <CardContent className="p-4">
              <Button
                variant="destructive"
                onClick={() => logoutMutation.mutate()}
                disabled={logoutMutation.isPending}
                className="w-full"
              >
                <LogOut className="h-4 w-4 mr-2" />
                {logoutMutation.isPending ? "جاري تسجيل الخروج..." : "تسجيل الخروج"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}