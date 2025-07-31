import newRiyalSymbol from "@assets/Saudi_Riyal_Symbol-1_1753975554273.png";

interface RiyalSymbolProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function RiyalSymbol({ size = "md", className = "" }: RiyalSymbolProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5", 
    lg: "w-6 h-6",
    xl: "w-8 h-8"
  };

  return (
    <img
      src={newRiyalSymbol}
      alt="رمز الريال السعودي"
      className={`inline-block ${sizeClasses[size]} ${className}`}
      style={{ filter: 'brightness(0.9)' }}
    />
  );
}