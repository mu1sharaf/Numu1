import { Button } from "@/components/ui/button";
import { useLanguage } from "./LanguageProvider";
import { Languages, Globe } from "lucide-react";

export default function ProfessionalLanguageToggle() {
  const { language, toggleLanguage, isArabic } = useLanguage();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="relative overflow-hidden bg-white/15 backdrop-blur-md border border-white/30 text-white hover:bg-white/25 transition-all duration-300 shadow-lg rounded-xl h-11 px-4 group"
    >
      <div className="flex items-center gap-2 relative z-10">
        <div className="p-1.5 bg-white/20 rounded-lg">
          <Languages className="w-4 h-4" />
        </div>
        <span className="text-sm font-semibold tracking-wide">
          {isArabic ? "English" : "العربية"}
        </span>
      </div>
      {/* Professional glassmorphism effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-white/5 to-transparent opacity-50" />
    </Button>
  );
}