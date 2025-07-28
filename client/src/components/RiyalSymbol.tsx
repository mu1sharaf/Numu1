import riyalSymbol from "@assets/riyalsaudi_symbol_1753716058239.png";

interface RiyalSymbolProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function RiyalSymbol({ size = "md", className = "" }: RiyalSymbolProps) {
  const sizeClasses = {
    sm: "w-3 h-3",
    md: "w-4 h-4", 
    lg: "w-5 h-5",
    xl: "w-6 h-6"
  };

  return (
    <img
      src={riyalSymbol}
      alt="ريال سعودي"
      className={`inline-block ${sizeClasses[size]} ${className}`}
      style={{ filter: 'brightness(0.8)' }}
    />
  );
}