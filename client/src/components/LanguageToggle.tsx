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
      onClick={toggleLanguage}
      className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg shadow-sm transition-all duration-200 w-10 h-10 ml-[-4px] mr-[-4px] mt-[-5px] mb-[-5px]"
      size="icon"
    >
      <Globe2 className="w-5 h-5" />
      <span className="sr-only">تبديل اللغة</span>
    </Button>
  );
}