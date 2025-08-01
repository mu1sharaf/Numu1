import { useTheme } from "@/components/ThemeProvider";

interface ChildrenTopBarProps {
  onModeSwitch?: () => void;
}

export default function ChildrenTopBar({ onModeSwitch }: ChildrenTopBarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Top Header - Transparent White */}
      <div className="sticky top-0 z-50 bg-white/30 dark:bg-white/20 backdrop-blur-lg border-b border-white/10 transition-all duration-500 ease-in-out shadow-lg">
        
      </div>


    </>
  );
}