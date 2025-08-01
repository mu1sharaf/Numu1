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
      className="justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 flex items-center gap-2 ml-[-27px] mr-[-27px]"
    >
      <ArrowLeft className="w-4 h-4" />
      {children || "رجوع"}
    </Button>
  );
}