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
        return "bg-gradient-to-r from-teal-500/20 to-blue-500/20 backdrop-blur-md border border-white/30 text-white hover:from-teal-500/30 hover:to-blue-500/30 hover:border-white/50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105";
      case "mobile":
        return "bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-lg shadow-md transition-all duration-200";
      default:
        return "bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg shadow-sm transition-all duration-200";
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case "lg":
        return "p-4 h-14 min-w-[120px]";
      case "md":
        return "p-3 h-12 min-w-[100px]";
      default:
        return "p-2.5 h-11 min-w-[90px]";
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className={`${getButtonClasses()} ${getSizeClasses()} group relative overflow-hidden`}
      title={isArabic ? "Switch to English" : "التبديل إلى العربية"}
    >
      <div className="flex items-center justify-center gap-2 relative z-10">
        <div className="p-1.5 bg-white/20 rounded-lg group-hover:bg-white/30 transition-colors duration-300">
          <Globe2 className="h-4 w-4 group-hover:rotate-12 transition-transform duration-300" />
        </div>
        <span className="text-sm font-bold tracking-wide">
          {language === "ar" ? "EN" : "عر"}
        </span>
      </div>
      
      {/* Professional glassmorphism effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </Button>
  );
}