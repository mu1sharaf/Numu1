import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Baby, 
  Shield, 
  Eye, 
  EyeOff,
  ArrowRight,
  Heart,
  Star,
  Sparkles
} from "lucide-react";

export default function Login() {
  const [mode, setMode] = useState<'adult' | 'child'>('adult');
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    parentEmail: '', // For child accounts
    childAge: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to Replit auth
    window.location.href = '/api/login';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-blue-900 dark:via-purple-900 dark:to-pink-900">
      <div className="container mx-auto p-4 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-md space-y-6">
          
          {/* Logo & Header */}
          <div className="text-center space-y-4">
            <div className="w-20 h-20 mx-auto bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl flex items-center justify-center shadow-lg">
              <span className="text-3xl text-white font-bold">🏦</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                SmartFi
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">محفظتي الذكية</p>
            </div>
          </div>

          {/* Mode Selection */}
          <Card className="border-2 border-purple-200 dark:border-purple-800">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant={mode === 'adult' ? "default" : "outline"}
                  onClick={() => setMode('adult')}
                  className={`h-16 flex-col space-y-2 ${
                    mode === 'adult' 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                      : 'border-purple-300 text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  <User className="h-6 w-6" />
                  <span className="text-sm">وضع البالغين</span>
                </Button>
                <Button
                  variant={mode === 'child' ? "default" : "outline"}
                  onClick={() => setMode('child')}
                  className={`h-16 flex-col space-y-2 ${
                    mode === 'child' 
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white' 
                      : 'border-pink-300 text-pink-600 hover:bg-pink-50'
                  }`}
                >
                  <Baby className="h-6 w-6" />
                  <span className="text-sm">وضع الأطفال</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Main Form */}
          <Card className={`${mode === 'child' ? 'border-pink-300 bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20' : 'border-purple-300'}`}>
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                {mode === 'child' ? <Baby className="h-5 w-5 text-pink-500" /> : <User className="h-5 w-5 text-blue-500" />}
                {mode === 'child' ? 'حساب طفلي الآمن' : (isSignUp ? 'إنشاء حساب جديد' : 'تسجيل الدخول')}
              </CardTitle>
              {mode === 'child' && (
                <div className="flex items-center justify-center gap-2 text-sm text-pink-600 dark:text-pink-400">
                  <Shield className="h-4 w-4" />
                  <span>محمي بالرقابة الأبوية</span>
                </div>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Child Mode Specific Fields */}
                {mode === 'child' && (
                  <>
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="h-5 w-5 text-yellow-600" />
                        <span className="font-semibold text-yellow-800 dark:text-yellow-200">ملاحظة للوالدين</span>
                      </div>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        سيتم إرسال رابط تأكيد لبريدك الإلكتروني لتفعيل حساب طفلك والموافقة على استخدامه للتطبيق
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        placeholder="اسم الطفل الأول"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="text-right"
                      />
                      <Input
                        placeholder="اسم العائلة"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="text-right"
                      />
                    </div>
                    
                    <Input
                      placeholder="عمر الطفل"
                      type="number"
                      min="6"
                      max="17"
                      value={formData.childAge}
                      onChange={(e) => handleInputChange('childAge', e.target.value)}
                      className="text-right"
                    />
                    
                    <Input
                      placeholder="بريد الوالد الإلكتروني"
                      type="email"
                      value={formData.parentEmail}
                      onChange={(e) => handleInputChange('parentEmail', e.target.value)}
                      className="text-right"
                      required
                    />
                  </>
                )}

                {/* Regular Adult Mode Fields */}
                {mode === 'adult' && (
                  <>
                    {isSignUp && (
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder="الاسم الأول"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          className="text-right"
                        />
                        <Input
                          placeholder="اسم العائلة"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          className="text-right"
                        />
                      </div>
                    )}
                    
                    <Input
                      placeholder="البريد الإلكتروني"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="text-right"
                      required
                    />
                    
                    <div className="relative">
                      <Input
                        placeholder="كلمة المرور"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className="text-right pr-12"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    
                    {isSignUp && (
                      <Input
                        placeholder="تأكيد كلمة المرور"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className="text-right"
                        required
                      />
                    )}
                  </>
                )}

                {/* Submit Button */}
                <Button 
                  type="submit"
                  className={`w-full h-12 text-lg font-semibold ${
                    mode === 'child' 
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600' 
                      : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600'
                  }`}
                >
                  {mode === 'child' ? 'إنشاء حساب طفل آمن' : (isSignUp ? 'إنشاء حساب' : 'تسجيل الدخول')}
                  <ArrowRight className="h-5 w-5 mr-2" />
                </Button>
              </form>

              {/* Toggle Sign Up / Sign In */}
              {mode === 'adult' && (
                <div className="text-center">
                  <Button 
                    variant="ghost" 
                    onClick={() => setIsSignUp(!isSignUp)}
                    className="text-purple-600 hover:text-purple-800 hover:bg-purple-50"
                  >
                    {isSignUp ? 'لديك حساب بالفعل؟ سجل الدخول' : 'ليس لديك حساب؟ أنشئ حساباً جديداً'}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Children's Mode Benefits */}
          {mode === 'child' && (
            <Card className="border-2 border-pink-300 bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30">
              <CardContent className="p-4">
                <div className="text-center mb-3">
                  <Heart className="h-8 w-8 mx-auto text-pink-500 mb-2" />
                  <h3 className="font-bold text-pink-700 dark:text-pink-300">مميزات وضع الأطفال</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>ألعاب تعليمية ممتعة للادخار</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-purple-500" />
                    <span>قصص طريفة عن المال والادخار</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-green-500" />
                    <span>رقابة أبوية كاملة وحدود آمنة</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Baby className="h-4 w-4 text-blue-500" />
                    <span>واجهة مصممة خصيصاً للأطفال</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Footer */}
          <div className="text-center text-sm text-gray-500 dark:text-gray-400">
            <p>بالمتابعة، أنت توافق على شروط الاستخدام وسياسة الخصوصية</p>
          </div>
        </div>
      </div>
    </div>
  );
}