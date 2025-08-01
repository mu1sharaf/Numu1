import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Lock, Eye, EyeOff } from "lucide-react";

interface PasswordProtectionProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  title?: string;
  description?: string;
}

const PARENT_PASSWORD = "1234"; // في التطبيق الحقيقي، هذا يجب أن يكون مشفراً ومحفوظاً بشكل آمن

export default function PasswordProtection({ 
  isOpen, 
  onClose, 
  onSuccess, 
  title = "دخول محفظة الوالدين",
  description = "يرجى إدخال كلمة المرور للانتقال إلى محفظة الوالدين"
}: PasswordProtectionProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // محاكاة تأخير للأمان
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (password === PARENT_PASSWORD) {
      toast({
        title: "تم الدخول بنجاح! ✅",
        description: "مرحباً بك في محفظة الوالدين",
      });
      setPassword("");
      setAttempts(0);
      onSuccess();
      onClose();
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      
      toast({
        title: "كلمة مرور خاطئة ❌",
        description: `المحاولة ${newAttempts} من 3. يرجى المحاولة مرة أخرى.`,
        variant: "destructive",
      });

      if (newAttempts >= 3) {
        toast({
          title: "تم منع الوصول ⛔",
          description: "تم تجاوز عدد المحاولات المسموحة. يرجى المحاولة لاحقاً.",
          variant: "destructive",
        });
        onClose();
        setAttempts(0);
      }
      
      setPassword("");
    }
    
    setIsLoading(false);
  };

  const handleClose = () => {
    setPassword("");
    setAttempts(0);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" dir="rtl" aria-describedby="password-protection-description">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
              <Lock className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <DialogTitle className="text-xl text-right">{title}</DialogTitle>
              <p id="password-protection-description" className="text-sm text-gray-600 text-right mt-1">{description}</p>
            </div>
          </div>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password" className="text-right block">
              كلمة المرور
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="أدخل كلمة المرور"
                className="text-center text-lg font-mono"
                maxLength={20}
                autoFocus
                disabled={isLoading || attempts >= 3}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute left-2 top-1/2 transform -translate-y-1/2"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>

          {attempts > 0 && (
            <div className="text-center">
              <p className="text-sm text-red-600">
                المحاولة {attempts} من 3
              </p>
              <div className="w-full bg-red-100 rounded-full h-2 mt-2">
                <div 
                  className="bg-red-500 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${(attempts / 3) * 100}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1"
              disabled={isLoading}
            >
              إلغاء
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-amber-600 hover:bg-amber-700"
              disabled={isLoading || attempts >= 3 || !password}
            >
              {isLoading ? "جاري التحقق..." : "دخول"}
            </Button>
          </div>
        </form>

        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-600 text-center">
            💡 نصيحة: كلمة المرور الافتراضية هي "1234"
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}