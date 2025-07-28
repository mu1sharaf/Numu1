import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { User, Baby, Lock, Eye, EyeOff, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useLocation } from "wouter";

interface ChildrenTopBarProps {
  onModeSwitch?: () => void;
}

export default function ChildrenTopBar({ onModeSwitch }: ChildrenTopBarProps) {
  const [showParentMode, setShowParentMode] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const { theme, toggleTheme } = useTheme();
  const [, setLocation] = useLocation();

  const handleParentModeClick = () => {
    setShowParentMode(true);
  };

  const handlePasswordSubmit = () => {
    if (password === "1234") {
      setPasswordError("");
      setShowParentMode(false);
      setPassword("");
      // Navigate to parent mode using wouter
      setLocation('/home');
    } else {
      setPasswordError("كلمة مرور خاطئة");
    }
  };

  const handleCloseModal = () => {
    setShowParentMode(false);
    setPassword("");
    setPasswordError("");
    setShowPassword(false);
  };

  return (
    <>
      {/* Top Header */}
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b transition-all duration-500 ease-in-out">
        <div className="flex items-center justify-between p-4">
          {/* Theme Toggle Button - Left Side */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>

          {/* Mode Buttons - Center */}
          <div className="flex items-center gap-4">
            {/* Parent Mode Button - Orange with borders */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleParentModeClick}
              className="border-2 border-orange-400 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 font-medium"
            >
              <User className="h-4 w-4 ml-1" />
              وضع الوالدين
            </Button>

            {/* Children Mode Button - Purple */}
            <Button
              size="sm"
              className="bg-purple-500 hover:bg-purple-600 text-white font-medium"
            >
              <Baby className="h-4 w-4 ml-1" />
              وضع الأطفال
            </Button>
          </div>

          {/* Empty space for balance - Right Side */}
          <div className="w-10"></div>
        </div>
      </div>

      {/* Parent Mode Modal */}
      {showParentMode && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-6">
              <div className="text-center space-y-6">
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                    <Lock className="h-8 w-8 text-orange-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">وضع الوالدين</h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    أدخل كلمة المرور للانتقال إلى وضع البالغين
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="كلمة المرور"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handlePasswordSubmit()}
                      className="pl-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {passwordError && (
                    <p className="text-red-500 text-sm text-center">{passwordError}</p>
                  )}

                  <div className="flex gap-3">
                    <Button
                      onClick={handlePasswordSubmit}
                      className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
                    >
                      دخول
                    </Button>
                    <Button
                      onClick={handleCloseModal}
                      variant="outline"
                      className="flex-1"
                    >
                      إلغاء
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}