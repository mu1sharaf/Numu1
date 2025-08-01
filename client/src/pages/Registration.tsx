import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, User, Phone, Calendar, IdCard, Building2, Shield } from "lucide-react";
import Layout from "@/components/Layout";
import alinmaLogo from "@assets/Untitled design (1)_1754045968241.png";
import { useLocation } from "wouter";

interface RegistrationData {
  walletType: 'adult' | 'child';
  firstName: string;
  lastName: string;
  phoneNumber: string;
  nationalId: string;
  dateOfBirth: string;
  parentId?: string;
  parentPhone?: string;
  email?: string;
  pin: string;
  confirmPin: string;
}

export default function Registration() {
  const [, setLocation] = useLocation();
  const [currentTab, setCurrentTab] = useState("personal");
  const [formData, setFormData] = useState<RegistrationData>({
    walletType: 'adult',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    nationalId: '',
    dateOfBirth: '',
    pin: '',
    confirmPin: ''
  });

  // Get wallet type from URL params or localStorage
  const urlParams = new URLSearchParams(window.location.search);
  const walletType = urlParams.get('type') as 'adult' | 'child' || 'adult';

  const handleInputChange = (field: keyof RegistrationData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value, walletType }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.pin !== formData.confirmPin) {
      alert('كلمة المرور غير متطابقة');
      return;
    }

    try {
      // Here you would typically send the data to your backend
      console.log('Registration data:', formData);
      
      // Redirect to appropriate dashboard based on wallet type
      if (walletType === 'child') {
        setLocation('/children');
      } else {
        setLocation('/home');
      }
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  const isTabComplete = (tab: string) => {
    switch (tab) {
      case 'personal':
        return formData.firstName && formData.lastName && formData.phoneNumber;
      case 'nafath':
        return formData.nationalId && formData.dateOfBirth;
      case 'income':
        return formData.pin && formData.confirmPin;
      default:
        return false;
    }
  };

  return (
    <Layout showNavigation={false}>
      <div className="min-h-screen bg-gradient-to-br from-[hsl(45,30%,92%)] to-[hsl(35,25%,80%)] flex items-center justify-center p-4 relative">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setLocation('/')}
          className="absolute top-6 right-6 p-2 bg-white/80 backdrop-blur-sm rounded-xl hover:bg-white shadow-md z-10 ml-[325px] mr-[325px]"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-lg p-2 shadow-md">
                <img 
                  src={alinmaLogo} 
                  alt="بنك الانماء" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[hsl(30,20%,25%)]">
                  {walletType === 'child' ? 'معلومات الطفل' : 'معلومات الحساب'}
                </h1>
                <p className="text-sm text-[hsl(25,40%,40%)]">
                  {walletType === 'child' ? 'إنشاء حساب آمن للطفل' : 'إنشاء حساب نمو'}
                </p>
              </div>
            </div>
          </div>

          <Card className="bg-white/95 backdrop-blur-lg shadow-xl border-0">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit}>
                <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-3 mb-6">
                    <TabsTrigger 
                      value="personal" 
                      className={`text-xs ${isTabComplete('personal') ? 'bg-green-100 text-green-700' : ''}`}
                    >
                      <User className="h-4 w-4 mr-1" />
                      معلومات شخصية
                    </TabsTrigger>
                    <TabsTrigger 
                      value="nafath"
                      className={`text-xs ${isTabComplete('nafath') ? 'bg-green-100 text-green-700' : ''}`}
                    >
                      <IdCard className="h-4 w-4 mr-1" />
                      نفاذ
                    </TabsTrigger>
                    <TabsTrigger 
                      value="income"
                      className={`text-xs ${isTabComplete('income') ? 'bg-green-100 text-green-700' : ''}`}
                    >
                      <Shield className="h-4 w-4 mr-1" />
                      الأمان
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="personal" className="space-y-4">
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label htmlFor="lastName" className="text-right block mb-2">
                            اسم العائلة
                          </Label>
                          <Input
                            id="lastName"
                            placeholder="الغامدي"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            className="text-right"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="firstName" className="text-right block mb-2">
                            {walletType === 'child' ? 'اسم الطفل الأول' : 'الاسم الأول'}
                          </Label>
                          <Input
                            id="firstName"
                            placeholder="أحمد"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            className="text-right"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="phone" className="text-right block mb-2">
                          {walletType === 'child' ? 'رقم جوال الطفل' : 'رقم الجوال'}
                        </Label>
                        <div className="flex gap-2">
                          <Input
                            id="phone"
                            placeholder="5XXXXXXXX"
                            value={formData.phoneNumber}
                            onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                            className="text-right font-mono text-lg tracking-wider flex-1"
                            maxLength={9}
                            required
                          />
                          <div className="bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-md text-sm text-gray-600 dark:text-gray-400 flex items-center">
                            +966
                          </div>
                        </div>
                        {walletType === 'child' && (
                          <p className="text-xs text-gray-500 mt-1 text-right">
                            رقم هاتف آخر مسجل باسمك سيتم استخدامه من قبل طفلك
                          </p>
                        )}
                      </div>

                      {walletType === 'child' && (
                        <div>
                          <Label htmlFor="parentPhone" className="text-right block mb-2">
                            رقم جوال ولي الأمر
                          </Label>
                          <div className="flex gap-2">
                            <Input
                              id="parentPhone"
                              placeholder="5XXXXXXXX"
                              value={formData.parentPhone}
                              onChange={(e) => handleInputChange('parentPhone', e.target.value)}
                              className="text-right font-mono text-lg tracking-wider flex-1"
                              maxLength={9}
                              required
                            />
                            <div className="bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-md text-sm text-gray-600 dark:text-gray-400 flex items-center">
                              +966
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="nafath" className="space-y-4">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="nationalId" className="text-right block mb-2">
                          {walletType === 'child' ? 'الهوية الوطنية أو الإقامة (ابن/ابنة)' : 'الهوية الوطنية أو الإقامة'}
                        </Label>
                        <Input
                          id="nationalId"
                          placeholder="1234567890"
                          value={formData.nationalId}
                          onChange={(e) => handleInputChange('nationalId', e.target.value)}
                          className="text-right font-mono text-lg tracking-wider"
                          maxLength={10}
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="dateOfBirth" className="text-right block mb-2">
                          {walletType === 'child' ? 'تاريخ ميلاد الابن/الابنة' : 'تاريخ الميلاد'}
                        </Label>
                        <Input
                          id="dateOfBirth"
                          type="date"
                          value={formData.dateOfBirth}
                          onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                          className="text-left"
                          lang="en"
                          style={{ direction: 'ltr' }}
                          required
                        />
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="income" className="space-y-4">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="pin" className="text-right block mb-2">
                          رمز الأمان (4 أرقام)
                        </Label>
                        <Input
                          id="pin"
                          type="password"
                          placeholder="••••"
                          value={formData.pin}
                          onChange={(e) => handleInputChange('pin', e.target.value)}
                          className="text-center font-mono text-2xl tracking-widest"
                          maxLength={4}
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="confirmPin" className="text-right block mb-2">
                          تأكيد رمز الأمان
                        </Label>
                        <Input
                          id="confirmPin"
                          type="password"
                          placeholder="••••"
                          value={formData.confirmPin}
                          onChange={(e) => handleInputChange('confirmPin', e.target.value)}
                          className="text-center font-mono text-2xl tracking-widest"
                          maxLength={4}
                          required
                        />
                      </div>

                      {walletType === 'child' && (
                        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                          <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2 text-right">
                            ربط محفظة الطفل
                          </h3>
                          <p className="text-sm text-blue-600 dark:text-blue-300 text-right">
                            سيتم ربط محفظة طفلك بحسابك لضمان الرقابة والأمان المطلوبين
                          </p>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-6">
                  {currentTab === 'income' ? (
                    <Button
                      type="submit"
                      className="bg-gradient-to-r from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] hover:from-[hsl(30,25%,20%)] hover:to-[hsl(25,45%,35%)] text-white px-8"
                      disabled={!isTabComplete('income')}
                    >
                      إنشاء الحساب
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      onClick={() => {
                        const tabs = ['personal', 'nafath', 'income'];
                        const currentIndex = tabs.indexOf(currentTab);
                        if (currentIndex < tabs.length - 1 && isTabComplete(currentTab)) {
                          setCurrentTab(tabs[currentIndex + 1]);
                        }
                      }}
                      disabled={!isTabComplete(currentTab)}
                      className="bg-gradient-to-r from-[hsl(30,20%,25%)] to-[hsl(25,40%,40%)] hover:from-[hsl(30,25%,20%)] hover:to-[hsl(25,45%,35%)] text-white px-8"
                    >
                      التالي
                    </Button>
                  )}

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      const tabs = ['personal', 'nafath', 'income'];
                      const currentIndex = tabs.indexOf(currentTab);
                      if (currentIndex > 0) {
                        setCurrentTab(tabs[currentIndex - 1]);
                      }
                    }}
                    disabled={currentTab === 'personal'}
                    className="px-6"
                  >
                    السابق
                  </Button>
                </div>

                {/* Terms and Conditions */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <p className="text-xs text-center text-gray-500 leading-relaxed">
                    بالمتابعة فإنك توافق على{' '}
                    <button type="button" className="text-blue-600 underline">
                      الشروط والأحكام
                    </button>{' '}
                    الخاصة ببنك الإنماء
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}