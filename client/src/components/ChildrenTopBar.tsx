import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import LanguageToggle from "@/components/LanguageToggle";

interface ChildrenTopBarProps {
  onModeSwitch?: () => void;
}

export default function ChildrenTopBar({ onModeSwitch }: ChildrenTopBarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Top Header - Transparent White */}
      <div className="sticky top-0 z-50 bg-white/30 dark:bg-white/20 backdrop-blur-lg border-b border-white/10 transition-all duration-500 ease-in-out shadow-lg">
        <div className="flex items-center justify-between p-4">
          {/* Left Side Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="bg-white/90 backdrop-blur-sm text-gray-600 hover:bg-white rounded-xl shadow-md transition-all duration-200"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            {/* Prominent Language Toggle */}
            <div className="bg-teal-500/20 backdrop-blur-sm p-1 rounded-xl shadow-lg border border-teal-300/30">
              <LanguageToggle variant="mobile" size="sm" />
            </div>
          </div>

          {/* App Title - Center */}
          <h1 className="text-lg font-bold text-gray-800 drop-shadow-sm">محفظة الأطفال</h1>

          {/* Empty space for balance - Right Side */}
          <div className="w-16"></div>
        </div>
      </div>


    </>
  );
}