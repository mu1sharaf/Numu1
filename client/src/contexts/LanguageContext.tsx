import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "ar" | "en";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
  formatNumber: (num: number) => string;
  formatCurrency: (amount: number) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation dictionaries
const translations = {
  ar: {
    // Navigation
    home: "الرئيسية",
    wallet: "المحفظة", 
    education: "تعلم",
    goals: "الأهداف",
    profile: "الملف",
    
    // Common
    save: "حفظ",
    cancel: "إلغاء",
    next: "التالي",
    previous: "السابق",
    loading: "جاري التحميل...",
    
    // Dashboard
    "current_balance": "الرصيد الحالي",
    "monthly_allowance": "مصروف الشهر",
    "weekly_allowance": "مصروف الأسبوع",
    "savings_goals": "أهداف الادخار",
    "quick_actions": "العمليات السريعة",
    
    // Buttons
    "top_up": "شحن",
    "transfer": "تحويل", 
    "savings_calculator": "حاسبة الادخار",
    
    // Wallet Types
    "choose_wallet_type": "اختر نوع المحفظة",
    "choose_suitable_type": "اختر النوع المناسب لبدء رحلة النمو المالي",
    "adult_wallet": "محفظة البالغين",
    "children_wallet": "محفظة الأطفال",
    "choose_adult_wallet": "اختيار محفظة البالغين",
    "choose_children_wallet": "اختيار محفظة الأطفال",
    
    // Children's interface
    "children_wallet_title": "محفظة الأطفال",
    "piggy_bank": "حصالتي",
    "learn": "تعلم",
    "calculator": "الحاسبة",
    "my_goals": "أهدافي",
    
    // Currency
    "saudi_riyal": "ريال سعودي"
  },
  en: {
    // Navigation  
    home: "Home",
    wallet: "Wallet",
    education: "Learn", 
    goals: "Goals",
    profile: "Profile",
    
    // Common
    save: "Save",
    cancel: "Cancel", 
    next: "Next",
    previous: "Previous",
    loading: "Loading...",
    
    // Dashboard
    "current_balance": "Current Balance",
    "monthly_allowance": "Monthly Allowance",
    "weekly_allowance": "Weekly Allowance", 
    "savings_goals": "Savings Goals",
    "quick_actions": "Quick Actions",
    
    // Buttons
    "top_up": "Top Up",
    "transfer": "Transfer",
    "savings_calculator": "Savings Calculator",
    
    // Wallet Types
    "choose_wallet_type": "Choose Wallet Type",
    "choose_suitable_type": "Choose the right type to start your financial growth journey",
    "adult_wallet": "Adult Wallet",
    "children_wallet": "Children's Wallet", 
    "choose_adult_wallet": "Choose Adult Wallet",
    "choose_children_wallet": "Choose Children's Wallet",
    
    // Children's interface
    "children_wallet_title": "Children's Wallet",
    "piggy_bank": "Piggy Bank",
    "learn": "Learn",
    "calculator": "Calculator", 
    "my_goals": "My Goals",
    
    // Currency
    "saudi_riyal": "Saudi Riyal"
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ar");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("numu-language") as Language;
    if (savedLanguage && (savedLanguage === "ar" || savedLanguage === "en")) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("numu-language", language);
    
    // Update document direction and language
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
    
    // Update body class for styling
    document.body.className = language === "ar" ? "arabic" : "english";
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === "ar" ? "en" : "ar");
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  // Format numbers based on language
  const formatNumber = (num: number): string => {
    if (language === "ar") {
      // Use Arabic-Indic numerals
      return num.toString().replace(/\d/g, (digit) => 
        "٠١٢٣٤٥٦٧٨٩"[parseInt(digit)]
      );
    }
    return num.toLocaleString("en-US");
  };

  // Format currency with proper symbol (Riyal symbol on the left)
  const formatCurrency = (amount: number): string => {
    const formattedAmount = formatNumber(amount);
    if (language === "ar") {
      return `﷼ ${formattedAmount}`; // Arabic Riyal symbol on the left
    }
    return `SAR ${formattedAmount}`;
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      toggleLanguage, 
      t, 
      formatNumber, 
      formatCurrency 
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}