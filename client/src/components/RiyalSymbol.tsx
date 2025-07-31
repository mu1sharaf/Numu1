import { useLanguage } from "./LanguageProvider";

interface RiyalSymbolProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function RiyalSymbol({ size = "md", className = "" }: RiyalSymbolProps) {
  const { isArabic } = useLanguage();
  
  const sizeClasses = {
    sm: "text-sm",
    md: "text-base", 
    lg: "text-lg",
    xl: "text-xl"
  };

  return (
    <span className={`${sizeClasses[size]} ${className} font-bold`} dir="ltr">
      {isArabic ? "﷼" : "SAR"}
    </span>
  );
}