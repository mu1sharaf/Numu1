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
import BackButton from "@/components/BackButton";

export default function Profile() {
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isPinDialogOpen, setIsPinDialogOpen] = useState(false);
  const [newPin, setNewPin] = useState("");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const { data: user = {}, isLoading } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
  });

  const { data: userAchievements = [] } = useQuery({
    queryKey: ["/api/user-achievements"],
  });

  const { data: savingsGoals = [] } = useQuery({
    queryKey: ["/api/savings-goals"],
  });

  const { data: userProgress = [] } = useQuery({
    queryKey: ["/api/education/progress"],
  });

  // Initialize form values when user data loads
  useEffect(() => {
    if (user) {
      setFirstName((user as any).firstName || "");
      setLastName((user as any).lastName || "");
    }
  }, [user]);

  const updateProfileMutation = useMutation({
    mutationFn: async (data: { firstName: string; lastName: string }) => {
      await apiRequest("PATCH", "/api/user/profile", data);
    },
    onSuccess: () => {
      toast({
        title: "تم تحديث الملف الشخصي",
        description: "تم حفظ التغييرات بنجاح",
      });
      setIsEditingProfile(false);
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "خطأ في التحديث",
        description: "حدث خطأ أثناء تحديث الملف الشخصي",
        variant: "destructive",
      });
    },
  });

  const updatePinMutation = useMutation({
    mutationFn: async (pin: string) => {
      await apiRequest("PATCH", "/api/user/pin", { pin });
    },
    onSuccess: () => {
      toast({
        title: "تم تحديث الرقم السري",
        description: "تم تغيير الرقم السري بنجاح",
      });
      setIsPinDialogOpen(false);
      setNewPin("");
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "خطأ في التحديث",
        description: "حدث خطأ أثناء تحديث الرقم السري",
        variant: "destructive",
      });
    },
  });

  const handleLogout = () => {
    toast({
      title: "جاري تسجيل الخروج",
      description: "سيتم تسجيل خروجك من التطبيق...",
    });
    setTimeout(() => {
      window.location.href = "/api/logout";
    }, 1000);
  };

  const handleSaveProfile = () => {
    if (!firstName.trim() || !lastName.trim()) {
      toast({
        title: "بيانات ناقصة",
        description: "يرجى إدخال الاسم الأول واسم العائلة",
        variant: "destructive",
      });
      return;
    }

    updateProfileMutation.mutate({ firstName: firstName.trim(), lastName: lastName.trim() });
  };

  const handleUpdatePin = () => {
    if (newPin.length !== 4 || !/^\d+$/.test(newPin)) {
      toast({
        title: "رقم سري غير صحيح",
        description: "يجب أن يكون الرقم السري مكوناً من 4 أرقام",
        variant: "destructive",
      });
      return;
    }

    updatePinMutation.mutate(newPin);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="p-6 space-y-4">
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-3xl animate-pulse" />
          <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        </div>
      </Layout>
    );
  }

  const completedLessons = (userProgress as any[]).filter((p: any) => p.isCompleted).length;
  const completedGoals = (savingsGoals as any[]).filter((g: any) => g.isCompleted).length;

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Back Button */}
        <div className="flex justify-start">
          <BackButton to="/home" />
        </div>
        
        {/* Profile Header */}
        <Card className="bg-gradient-to-r from-primary to-purple-600 dark:from-primary-700 dark:to-purple-800 text-white border-0">
          <CardContent className="p-6 bg-[#14b8a6]">
            <div className="flex items-center space-x-4 space-x-reverse">
              <Avatar className="w-16 h-16">
                <AvatarImage src={(user as any)?.profileImageUrl} alt="Profile" />
                <AvatarFallback className="bg-white/20 text-white text-xl">
                  {(user as any)?.firstName?.[0] || (user as any)?.email?.[0] || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-bold">
                  {(user as any)?.firstName && (user as any)?.lastName 
                    ? `${(user as any).firstName} ${(user as any).lastName}`
                    : (user as any)?.email || "المستخدم"
                  }
                </h2>
                <p className="text-sm opacity-90">{(user as any)?.email}</p>
                <div className="flex items-center mt-2">
                  <Star className="w-4 h-4 ml-1" />
                  <span className="text-sm">{(user as any)?.points || 0} نقطة</span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsEditingProfile(true)}
                className="bg-white/20 text-white hover:bg-white/30"
              >
                <Edit className="w-5 h-5" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="border-0 shadow-md">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <Trophy className="w-6 h-6 text-amber-600" />
              </div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{(userAchievements as any[]).length}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">الإنجازات</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <Target className="w-6 h-6 text-emerald-600" />
              </div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{completedGoals}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">أهداف مكتملة</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{completedLessons}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">دروس مكتملة</p>
            </CardContent>
          </Card>
        </div>

        {/* Account Settings */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="w-5 h-5 ml-2" />
              إعدادات الحساب
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Theme Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                {theme === "light" ? (
                  <Sun className="w-5 h-5 text-gray-600" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-600" />
                )}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">المظهر</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {theme === "light" ? "المظهر الفاتح" : "المظهر الداكن"}
                  </p>
                </div>
              </div>
              <Switch
                checked={theme === "dark"}
                onCheckedChange={toggleTheme}
                className="peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input ml-[-10px] mr-[-10px]"
              />
            </div>

            {/* Language Settings */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                <Globe className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">اللغة</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">العربية</p>
                </div>
              </div>
              <Button variant="outline" size="sm">تغيير</Button>
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                <Bell className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">الإشعارات</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">تفعيل الإشعارات</p>
                </div>
              </div>
              <Switch 
                defaultChecked 
                className="peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input ml-[-10px] mr-[-10px]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 ml-2" />
              الأمان والخصوصية
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                <Lock className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">الرقم السري</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {(user as any)?.pin ? "تم تعيين الرقم السري" : "لم يتم تعيين رقم سري"}
                  </p>
                </div>
              </div>
              <Dialog open={isPinDialogOpen} onOpenChange={setIsPinDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    {(user as any)?.pin ? "تغيير" : "تعيين"}
                  </Button>
                </DialogTrigger>
                <DialogContent aria-describedby="pin-dialog-description">
                  <DialogHeader>
                    <DialogTitle>تعيين الرقم السري</DialogTitle>
                  </DialogHeader>
                  <p id="pin-dialog-description" className="sr-only">
                    اختر رقماً سرياً مكوناً من 4 أرقام لحماية حسابك
                  </p>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="pin">الرقم السري (4 أرقام)</Label>
                      <Input
                        id="pin"
                        type="password"
                        maxLength={4}
                        placeholder="0000"
                        value={newPin}
                        onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      />
                    </div>
                    <Button 
                      onClick={handleUpdatePin}
                      className="w-full"
                      disabled={updatePinMutation.isPending}
                    >
                      {updatePinMutation.isPending ? "جاري الحفظ..." : "حفظ الرقم السري"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* Edit Profile Dialog */}
        <Dialog open={isEditingProfile} onOpenChange={setIsEditingProfile}>
          <DialogContent aria-describedby="profile-edit-description">
            <DialogHeader>
              <DialogTitle>تحرير الملف الشخصي</DialogTitle>
            </DialogHeader>
            <p id="profile-edit-description" className="sr-only">
              قم بتحديث بياناتك الشخصية
            </p>
            <div className="space-y-4">
              <div>
                <Label htmlFor="firstName">الاسم الأول</Label>
                <Input
                  id="firstName"
                  placeholder="الاسم الأول"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="lastName">اسم العائلة</Label>
                <Input
                  id="lastName"
                  placeholder="اسم العائلة"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
              <div className="flex space-x-2 space-x-reverse">
                <Button 
                  onClick={handleSaveProfile}
                  className="flex-1"
                  disabled={updateProfileMutation.isPending}
                >
                  {updateProfileMutation.isPending ? "جاري الحفظ..." : "حفظ التغييرات"}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setIsEditingProfile(false)}
                  className="flex-1"
                >
                  إلغاء
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Logout */}
        <Card className="border-red-200 dark:border-red-800">
          <CardContent className="p-4">
            <Button
              variant="destructive"
              onClick={handleLogout}
              className="w-full"
            >
              <LogOut className="w-5 h-5 ml-2" />
              تسجيل الخروج
            </Button>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
