import { Button } from "@/components/ui/button";
import { Languages, Globe2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function FloatingLanguageToggle() {
  const { isArabic, toggleLanguage, language } = useLanguage();
  
  // Only show on wallet type page in top-left corner
  if (window.location.pathname !== '/wallet-type') {
    return null;
  }

  return (
    <div className="fixed top-4 left-4 z-50">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleLanguage}
        className="w-12 h-12 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-xl shadow-2xl transition-all duration-300 border-2 border-teal-300/50 hover:border-teal-200 hover:shadow-xl transform hover:scale-110 backdrop-blur-sm ml-[316px] mr-[316px] mt-[130px] mb-[130px]"
        title={isArabic ? "Switch to English" : "التبديل إلى العربية"}
      >
        <div className="flex flex-col items-center justify-center relative">
          <Languages className="w-4 h-4 mb-0.5 opacity-80" />
          {language === "ar" ? (
            <span className="text-[10px] font-bold leading-none">EN</span>
          ) : (
            <span className="text-[10px] font-bold leading-none">عر</span>
          )}
          {/* Pulsing indicator to draw attention */}
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
        </div>
      </Button>
    </div>
  );
}