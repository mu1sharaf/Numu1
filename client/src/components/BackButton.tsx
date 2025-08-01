import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface BackButtonProps {
  to?: string;
  className?: string;
  children?: React.ReactNode;
  size?: "sm" | "default" | "lg";
  variant?: "default" | "ghost" | "outline" | "secondary";
}

export default function BackButton({ 
  to, 
  className = "", 
  children, 
  size = "default",
  variant = "ghost"
}: BackButtonProps) {
  const [, setLocation] = useLocation();

  const handleBack = () => {
    if (to) {
      setLocation(to);
    } else {
      // Use browser's back functionality if no specific route provided
      window.history.back();
    }
  };

  return (
    <Button
      onClick={handleBack}
      variant={variant}
      size={size}
      className={`flex items-center gap-2 ${className}`}
    >
      <ArrowLeft className="w-4 h-4" />
      {children || "رجوع"}
    </Button>
  );
}