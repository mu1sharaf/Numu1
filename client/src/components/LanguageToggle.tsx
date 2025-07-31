import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";

export default function LanguageToggle() {
  const [isArabic, setIsArabic] = useState(true);

  useEffect(() => {
    // Set document direction and language
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = isArabic ? 'ar' : 'en';
  }, [isArabic]);

  const toggleLanguage = () => {
    const newLang = !isArabic;
    setIsArabic(newLang);
    // Store preference in localStorage
    localStorage.setItem('language', newLang ? 'ar' : 'en');
    // Apply immediately
    document.documentElement.dir = newLang ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang ? 'ar' : 'en';
    // Force page refresh for complete language change
    window.location.reload();
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="fixed top-4 right-4 z-50 bg-white/90 backdrop-blur-lg border-0 hover:bg-white transition-all duration-200 shadow-lg"
      style={{ 
        background: '#FFFFFF',
        color: '#00B5A5'
      }}
    >
      <Languages className="h-4 w-4 mr-2" style={{ color: '#00B5A5' }} />
      <span className="text-sm font-medium">
        {isArabic ? 'EN' : 'عربي'}
      </span>
    </Button>
  );
}

// Export the language state hook for use in other components
export function useLanguage() {
  const [isArabic, setIsArabic] = useState(() => {
    const saved = localStorage.getItem('language');
    return saved === 'en' ? false : true;
  });

  useEffect(() => {
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = isArabic ? 'ar' : 'en';
  }, [isArabic]);

  const toggleLanguage = () => {
    const newLang = !isArabic;
    setIsArabic(newLang);
    localStorage.setItem('language', newLang ? 'ar' : 'en');
  };

  return { isArabic, toggleLanguage };
}