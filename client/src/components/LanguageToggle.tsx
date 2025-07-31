import { Button } from "@/components/ui/button";
import { Languages, Globe2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface LanguageToggleProps {
  variant?: "default" | "header" | "mobile";
  size?: "sm" | "md" | "lg";
}

export default function LanguageToggle({ variant = "default", size = "sm" }: LanguageToggleProps) {
  const { isArabic, toggleLanguage, language } = useLanguage();

  const getButtonClasses = () => {
    switch (variant) {
      case "header":
        return "bg-white/15 backdrop-blur-sm border-0 text-white hover:bg-white/25 rounded-xl shadow-lg transition-all duration-200";
      case "mobile":
        return "bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-lg shadow-lg transition-all duration-300 border-2 border-teal-300/50 hover:border-teal-200 hover:shadow-xl transform hover:scale-105";
      default:
        return "bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg shadow-sm transition-all duration-200";
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case "lg":
        return "w-14 h-14";
      case "md":
        return "w-11 h-11";
      default:
        return "w-10 h-10";
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleLanguage}
      className={`${getSizeClasses()} ${getButtonClasses()}`}
      title={isArabic ? "Switch to English" : "التبديل إلى العربية"}
    >
      <div className="flex flex-col items-center justify-center">
        {language === "ar" ? (
          <>
            <span className="text-xs font-bold leading-tight">EN</span>
            {variant === "mobile" && <div className="w-3 h-0.5 bg-white/70 rounded-full mt-0.5"></div>}
          </>
        ) : (
          <>
            <span className="text-xs font-bold leading-tight">عر</span>
            {variant === "mobile" && <div className="w-3 h-0.5 bg-white/70 rounded-full mt-0.5"></div>}
          </>
        )}
      </div>
    </Button>
  );
}