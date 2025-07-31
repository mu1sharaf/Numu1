import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "ar" | "en";

interface LanguageContextType {
  language: Language;
  isArabic: boolean;
  toggleLanguage: () => void;
  t: (key: string) => string;
  formatNumber: (num: number) => string;
  formatCurrency: (amount: number) => string;
}

// Translation object
const translations = {
  ar: {
    // Main Navigation
    "nav.home": "الرئيسية",
    "nav.wallet": "المحفظة",
    "nav.education": "تعلم",
    "nav.goals": "الأهداف",
    "nav.profile": "الملف",
    "nav.calculator": "الحاسبة",
    
    // Home Page
    "home.title": "مرحباً في نمو",
    "home.balance": "الرصيد الحالي",
    "home.monthlyGrowth": "النمو الشهري",
    "home.quickActions": "الإجراءات السريعة",
    "home.topUp": "شحن",
    "home.transfer": "تحويل",
    "home.savingsCalculator": "حاسبة الادخار",
    "home.digitalAwareness": "الوعي الرقمي",
    "home.childrenWallets": "محافظ الأطفال",
    "home.childWallet": "محفظة الطفل",
    "home.addChild": "إضافة طفل",
    "home.newWallet": "محفظة جديدة",
    "home.parentalOversight": "الإشراف الأبوي",
    "home.viewReports": "عرض التقارير",
    
    // Children Mode
    "children.title": "محفظة الأطفال",
    "children.home": "الرئيسية",
    "children.piggyBank": "الحصالة",
    "children.learn": "تعلم",
    "children.goals": "أهدافي",
    "children.calculator": "الحاسبة",
    
    // Wallet Type
    "walletType.title": "اختر نوع المحفظة",
    "walletType.subtitle": "اختر النوع المناسب لبدء رحلة النمو المالي",
    "walletType.adult": "محفظة نمو",
    "walletType.adultDesc": "إدارة شاملة للأموال مع إمكانية إنشاء محافظ للأطفال وتقارير مالية ذكية",
    "walletType.child": "محفظة نمو للأطفال",
    "walletType.childDesc": "بيئة آمنة ومرحة لتعلم إدارة المال مع ألعاب تفاعلية ورقابة أبوية",
    "walletType.selectAdult": "اختيار محفظة نمو",
    "walletType.selectChild": "اختيار محفظة الأطفال",
    "walletType.adultFeature1": "إدارة كاملة للحسابات",
    "walletType.adultFeature2": "إنشاء محافظ للأطفال", 
    "walletType.adultFeature3": "تقارير مالية ذكية",
    "walletType.childFeature1": "ألعاب تعليمية ممتعة",
    "walletType.childFeature2": "حصالة رقمية آمنة",
    "walletType.childFeature3": "رقابة أبوية كاملة",
    
    // Common
    "common.currency": "ريال",
    "common.sar": "ر.س",
    "common.language": "English",
    "common.demo": "مستخدم تجريبي",
    "common.balance": "الرصيد"
  },
  en: {
    // Main Navigation
    "nav.home": "Home",
    "nav.wallet": "Wallet",
    "nav.education": "Learn",
    "nav.goals": "Goals",
    "nav.profile": "Profile",
    "nav.calculator": "Calculator",
    
    // Home Page
    "home.title": "Welcome to Numu",
    "home.balance": "Current Balance",
    "home.monthlyGrowth": "Monthly Growth",
    "home.quickActions": "Quick Actions",
    "home.topUp": "Top Up",
    "home.transfer": "Transfer",
    "home.savingsCalculator": "Savings Calculator",
    "home.digitalAwareness": "Digital Awareness",
    "home.childrenWallets": "Children Wallets",
    "home.childWallet": "Child Wallet",
    "home.addChild": "Add Child",
    "home.newWallet": "New Wallet",
    "home.parentalOversight": "Parental Oversight",
    "home.viewReports": "View Reports",
    
    // Children Mode
    "children.title": "Children's Wallet",
    "children.home": "Home",
    "children.piggyBank": "Piggy Bank",
    "children.learn": "Learn",
    "children.goals": "My Goals",
    "children.calculator": "Calculator",
    
    // Wallet Type
    "walletType.title": "Choose Wallet Type",
    "walletType.subtitle": "Choose the right type to start your financial growth journey",
    "walletType.adult": "Adults Wallet",
    "walletType.adultDesc": "Comprehensive money management with ability to create children wallets and smart financial reports",
    "walletType.child": "Children Wallet",
    "walletType.childDesc": "Safe and fun environment to learn money management with interactive games and parental supervision",
    "walletType.selectAdult": "Select Adults Wallet",
    "walletType.selectChild": "Select Children Wallet",
    "walletType.adultFeature1": "Complete account management",
    "walletType.adultFeature2": "Create children wallets",
    "walletType.adultFeature3": "Smart financial reports",
    "walletType.childFeature1": "Fun educational games",
    "walletType.childFeature2": "Safe digital piggy bank",
    "walletType.childFeature3": "Full parental supervision",
    
    // Common
    "common.currency": "Riyal",
    "common.sar": "SAR",
    "common.language": "عربي",
    "common.demo": "Demo User",
    "common.balance": "Balance"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("app-language");
    return (saved as Language) || "ar";
  });

  const isArabic = language === "ar";

  useEffect(() => {
    // Set document direction and language
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    localStorage.setItem("app-language", language);
  }, [language, isArabic]);

  const toggleLanguage = () => {
    const newLang: Language = language === "ar" ? "en" : "ar";
    setLanguage(newLang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  // Format numbers - Always use English/Western numerals
  const formatNumber = (num: number): string => {
    return num.toLocaleString('en-US');
  };

  // Format currency - Always use English numbers with new Riyal symbol component
  const formatCurrency = (amount: number): string => {
    const formattedNumber = formatNumber(amount);
    return formattedNumber; // Just return the number, symbol will be added separately via RiyalSymbol component
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      isArabic, 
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