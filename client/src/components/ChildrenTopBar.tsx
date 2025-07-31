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

          {/* App Title - Center */}
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">محفظة الأطفال</h1>

          {/* Empty space for balance - Right Side */}
          <div className="w-10"></div>
        </div>
      </div>


    </>
  );
}