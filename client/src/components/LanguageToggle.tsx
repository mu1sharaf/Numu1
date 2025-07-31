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
    setIsArabic(!isArabic);
    // Store preference in localStorage
    localStorage.setItem('language', !isArabic ? 'ar' : 'en');
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="fixed top-4 left-4 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border border-green-200 dark:border-green-700 hover:bg-green-50 dark:hover:bg-green-900/50 transition-all duration-200"
      style={{ 
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F7FAF5 100%)',
        borderColor: '#D9E6CE',
        color: '#4F6441'
      }}
    >
      <Languages className="h-4 w-4 mr-2" style={{ color: '#6E8A5F' }} />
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