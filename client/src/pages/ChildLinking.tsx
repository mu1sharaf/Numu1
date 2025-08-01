import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, Users, Shield, Link, CheckCircle, AlertCircle } from "lucide-react";
import Layout from "@/components/Layout";
import { useLocation } from "wouter";
import BackButton from "@/components/BackButton";

interface LinkingData {
  childCode: string;
  parentPin: string;
  childName: string;
  isVerified: boolean;
}

export default function ChildLinking() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<'code' | 'verify' | 'success'>('code');
  const [linkingData, setLinkingData] = useState<LinkingData>({
    childCode: '',
    parentPin: '',
    childName: '',
    isVerified: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Mock API call to verify child code
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay
      
      // Mock response - in real implementation, this would come from backend
      if (linkingData.childCode === '123456') {
        setLinkingData(prev => ({
          ...prev,
          childName: 'أحمد محمد',
          isVerified: true
        }));
        setStep('verify');
      } else {
        setError('رمز الطفل غير صحيح. تأكد من إدخال الرمز الصحيح.');
      }
    } catch (error) {
      setError('حدث خطأ في التحقق. حاول مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Mock API call to link accounts
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API delay
      
      // In real implementation, verify parent PIN and link accounts
      if (linkingData.parentPin === '1234') {
        setStep('success');
      } else {
        setError('رمز الأمان غير صحيح. حاول مرة أخرى.');
      }
    } catch (error) {
      setError('حدث خطأ في ربط الحسابات. حاول مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof LinkingData, value: string) => {
    setLinkingData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  if (step === 'success') {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-[hsl(45,30%,92%)] to-[hsl(35,25%,80%)] flex items-center justify-center p-4">
          <Card className="w-full max-w-md bg-white/95 backdrop-blur-lg shadow-xl border-0">
            <CardContent className="p-8 text-center space-y-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-gray-900">تم الربط بنجاح!</h2>
                <p className="text-gray-600">
                  تم ربط محفظة {linkingData.childName} بحسابك بنجاح
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-800 mb-2">ما التالي؟</h3>
                <ul className="text-sm text-blue-600 space-y-1 text-right">
                  <li>• يمكنك الآن مراقبة نشاط طفلك المالي</li>
                  <li>• تحديد حدود الإنفاق والادخار</li>
                  <li>• متابعة تقدمه في التعلم المالي</li>
                  <li>• إرسال مصروف الجيب والمكافآت</li>
                </ul>
              </div>

              <div className="space-y-3">
                <Button 
                  onClick={() => setLocation('/home')}
                  className="w-full bg-gradient-to-r from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] hover:from-[hsl(30,25%,20%)] hover:to-[hsl(25,45%,35%)] text-white"
                >
                  الذهاب للوحة التحكم
                </Button>
                <Button 
                  onClick={() => setLocation('/parental')}
                  variant="outline" 
                  className="w-full"
                >
                  إدارة حسابات الأطفال
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-[hsl(45,30%,92%)] to-[hsl(35,25%,80%)] p-4">
        <div className="max-w-md mx-auto">
          {/* Back Button */}
          <div className="flex justify-start mb-4">
            <BackButton to="/home" />
          </div>
          
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation('/home')}
              className="p-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-[hsl(30,20%,25%)]">
                ربط محفظة طفل
              </h1>
              <p className="text-sm text-[hsl(25,40%,40%)]">
                اربط محفظة طفلك بحسابك لضمان الرقابة والأمان
              </p>
            </div>
          </div>

          <Card className="bg-white/95 backdrop-blur-lg shadow-xl border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-center">
                <Link className="h-5 w-5" />
                {step === 'code' ? 'إدخال رمز الطفل' : 'تأكيد الربط'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {step === 'code' && (
                <form onSubmit={handleCodeSubmit} className="space-y-4">
                  <div className="space-y-3">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div className="text-sm text-blue-700">
                          <p className="font-medium mb-1">كيفية الحصول على رمز الطفل:</p>
                          <ol className="list-decimal list-inside space-y-1 text-xs">
                            <li>اطلب من طفلك فتح تطبيق نمو</li>
                            <li>الذهاب إلى "الإعدادات" ثم "ربط الحساب"</li>
                            <li>نسخ الرمز المكون من 6 أرقام</li>
                          </ol>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="childCode" className="text-right block mb-2">
                        رمز الطفل (6 أرقام)
                      </Label>
                      <Input
                        id="childCode"
                        placeholder="123456"
                        value={linkingData.childCode}
                        onChange={(e) => handleInputChange('childCode', e.target.value)}
                        className="text-center font-mono text-2xl tracking-widest"
                        maxLength={6}
                        required
                      />
                    </div>

                    {error && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] hover:from-[hsl(30,25%,20%)] hover:to-[hsl(25,45%,35%)] text-white"
                    disabled={linkingData.childCode.length !== 6 || isLoading}
                  >
                    {isLoading ? 'جاري التحقق...' : 'التحقق من الرمز'}
                  </Button>
                </form>
              )}

              {step === 'verify' && (
                <form onSubmit={handleLinkSubmit} className="space-y-4">
                  <div className="space-y-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                      <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-green-800">تم العثور على الطفل</h3>
                      <p className="text-green-600 text-sm mt-1">
                        {linkingData.childName}
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="parentPin" className="text-right block mb-2">
                        رمز الأمان الخاص بك (4 أرقام)
                      </Label>
                      <Input
                        id="parentPin"
                        type="password"
                        placeholder="••••"
                        value={linkingData.parentPin}
                        onChange={(e) => handleInputChange('parentPin', e.target.value)}
                        className="text-center font-mono text-2xl tracking-widest"
                        maxLength={4}
                        required
                      />
                      <p className="text-xs text-gray-500 mt-1 text-center">
                        أدخل رمز الأمان لتأكيد هويتك
                      </p>
                    </div>

                    {error && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      type="button"
                      variant="outline" 
                      onClick={() => setStep('code')}
                      className="flex-1"
                      disabled={isLoading}
                    >
                      رجوع
                    </Button>
                    <Button 
                      type="submit" 
                      className="flex-1 bg-gradient-to-r from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] hover:from-[hsl(30,25%,20%)] hover:to-[hsl(25,45%,35%)] text-white"
                      disabled={linkingData.parentPin.length !== 4 || isLoading}
                    >
                      {isLoading ? 'جاري الربط...' : 'ربط الحساب'}
                    </Button>
                  </div>
                </form>
              )}

              {/* Security Notice */}
              <div className="border-t pt-4">
                <div className="flex items-start gap-3 text-xs text-gray-500">
                  <Shield className="h-4 w-4 mt-0.5" />
                  <div className="text-right">
                    <p className="font-medium mb-1">حماية وأمان:</p>
                    <p>جميع البيانات محمية ومشفرة وفقاً لمعايير الأمان المصرفي</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}