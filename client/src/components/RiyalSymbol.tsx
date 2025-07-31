import riyalSymbolImage from "@assets/Saudi_Riyal_Symbol-1_1753981710547.png";

interface RiyalSymbolProps {
  size?: "sm" | "md" | "lg" | "xl" | "xxl";
  className?: string;
  color?: "default" | "white" | "dark";
}

export default function RiyalSymbol({ size = "md", className = "", color = "default" }: RiyalSymbolProps) {
  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "w-4 h-4";
      case "md":
        return "w-5 h-5";
      case "lg":
        return "w-6 h-6";
      case "xl":
        return "w-8 h-8";
      case "xxl":
        return "w-10 h-10";
      default:
        return "w-5 h-5";
    }
  };

  const getColorFilter = () => {
    switch (color) {
      case "white":
        return { filter: 'brightness(0) invert(1)' };
      case "dark":
        return { filter: 'brightness(0) invert(0)' };
      default:
        return {};
    }
  };

  return (
    <img 
      src={riyalSymbolImage}
      alt="ريال سعودي"
      className={`${getSizeClasses()} ${className} inline-block`}
      style={getColorFilter()}
    />
  );
}