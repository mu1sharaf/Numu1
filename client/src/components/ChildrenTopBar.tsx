import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

interface ChildrenTopBarProps {
  onModeSwitch?: () => void;
}

export default function ChildrenTopBar({ onModeSwitch }: ChildrenTopBarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Top Header - Transparent Glass Effect */}
      <div className="sticky top-0 z-50 bg-white/60 dark:bg-gray-900/60 backdrop-blur-lg border-b border-white/20 dark:border-gray-700/20 transition-all duration-500 ease-in-out shadow-lg">
        <div className="flex items-center justify-between p-4">
          {/* Theme Toggle Button - Left Side */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 rounded-xl shadow-md transition-all duration-200"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>

          {/* App Title - Center */}
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">محفظة الأطفال</h1>

          {/* Empty space for balance - Right Side */}
          <div className="w-10"></div>
        </div>
      </div>


    </>
  );
}