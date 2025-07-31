import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  Home, 
  Wallet, 
  GraduationCap, 
  Target, 
  User 
} from "lucide-react";

const navItems = [
  { id: "home", path: "/home", icon: Home, label: "الرئيسية" },
  { id: "wallet", path: "/wallet", icon: Wallet, label: "المحفظة" },
  { id: "education", path: "/education", icon: GraduationCap, label: "تعلم" },
  { id: "goals", path: "/goals", icon: Target, label: "الأهداف" },
  { id: "profile", path: "/profile", icon: User, label: "الملف" },
];

export default function BottomNavigation() {
  const [location, setLocation] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/60 dark:bg-gray-900/60 backdrop-blur-lg border-t border-white/20 dark:border-gray-700/20 px-6 py-2 z-50 shadow-lg">
      <div className="grid grid-cols-5 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <button
              key={item.id}
              onClick={() => setLocation(item.path)}
              className={cn(
                "flex flex-col items-center py-2 transition-colors",
                isActive 
                  ? "text-primary dark:text-primary" 
                  : "text-gray-400 dark:text-gray-500"
              )}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
