import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface LanguageToggleProps {
  variant?: "default" | "header" | "mobile" | "inline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function LanguageToggle({ variant = "default", size = "sm", className = "" }: LanguageToggleProps) {
  const { isArabic, toggleLanguage, t } = useLanguage();

  const getButtonClasses = () => {
    switch (variant) {
      case "header":
        return "bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-700 rounded-xl shadow-md transition-all duration-200 border border-white/20 dark:border-slate-600/30";
      case "mobile":
        return "bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-lg shadow-md transition-all duration-200";
      case "inline":
        return "bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-700 rounded-lg shadow-md transition-all duration-200 border border-white/20 dark:border-slate-600/30";
      default:
        return "bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg shadow-sm transition-all duration-200";
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case "lg":
        return "p-3";
      case "md":
        return "p-2.5";
      default:
        return "p-2";
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className={`${getButtonClasses()} ${getSizeClasses()} ${className}`}
      title={isArabic ? "Switch to English" : "التبديل إلى العربية"}
    >
      <div className="flex items-center gap-1.5">
        <Languages className="h-4 w-4" />
        <span className="text-xs font-semibold">
          {isArabic ? "EN" : "عربي"}
        </span>
      </div>
    </Button>
  );
}