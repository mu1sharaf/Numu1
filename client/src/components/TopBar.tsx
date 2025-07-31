import { Button } from "@/components/ui/button";
import { Sun, Moon, ArrowLeft } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { useLocation } from "wouter";
import LanguageToggle from "./LanguageToggle";
import alinmaLogo from "@assets/Alinma-Bank-Symbol_1753647507673.png";

interface TopBarProps {
  title?: string;
  showBackButton?: boolean;
  showLogo?: boolean;
  variant?: "default" | "transparent" | "gradient";
}

export default function TopBar({ 
  title = "", 
  showBackButton = false, 
  showLogo = false,
  variant = "default" 
}: TopBarProps) {
  const { theme, toggleTheme } = useTheme();
  const { isArabic, t } = useLanguage();
  const [, setLocation] = useLocation();

  const getVariantClasses = () => {
    switch (variant) {
      case "transparent":
        return "bg-white/30 dark:bg-slate-900/30 backdrop-blur-lg border-b border-white/10 dark:border-slate-700/30";
      case "gradient":
        return "bg-gradient-to-r from-teal-500 to-teal-600 text-white border-b border-teal-600/20";
      default:
        return "bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700";
    }
  };

  const getTextColor = () => {
    return variant === "gradient" ? "text-white" : "text-gray-800 dark:text-gray-200";
  };

  return (
    <div className={`sticky top-0 z-50 transition-all duration-300 ${getVariantClasses()}`} style={{
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
    }}>
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left side */}
        <div className="flex items-center gap-3">
          {showBackButton && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.history.back()}
              className="p-2 rounded-xl transition-colors bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-700 shadow-md"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}
          
          {showLogo && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-lg p-1 shadow-md">
                <img 
                  src={alinmaLogo} 
                  alt="بنك الانماء" 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          )}
        </div>

        {/* Center - Title */}
        {title && (
          <h1 className={`text-lg font-bold ${getTextColor()}`} style={{ 
            textShadow: variant === "gradient" ? '0 2px 4px rgba(0, 0, 0, 0.2)' : 'none',
            fontFamily: 'Tajawal, sans-serif'
          }}>
            {title}
          </h1>
        )}

        {/* Right side - Controls */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="p-2 rounded-xl transition-colors bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-700 shadow-md"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-yellow-500" />
            ) : (
              <Moon className="h-4 w-4 text-gray-600" />
            )}
          </Button>

          {/* Language Toggle */}
          <LanguageToggle variant="header" size="sm" />
        </div>
      </div>
    </div>
  );
}