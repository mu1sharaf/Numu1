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
        return "bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-lg shadow-md transition-all duration-200";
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
      className="w-11 h-11 bg-white/15 backdrop-blur-sm rounded-xl text-white hover:bg-white/25 transition-all duration-200"
      title={isArabic ? "Switch to English" : "التبديل إلى العربية"}
    >
      {language === "ar" ? (
        <span className="text-sm font-bold">EN</span>
      ) : (
        <span className="text-sm font-bold">عر</span>
      )}
    </Button>
  );
}