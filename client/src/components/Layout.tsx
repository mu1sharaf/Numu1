import { ReactNode, useState, useEffect } from "react";
import BottomNavigation from "./BottomNavigation";
import CentralChatAssistant from "./CentralChatAssistant";
import { useLocation } from "wouter";

interface LayoutProps {
  children: ReactNode;
  showNavigation?: boolean;
  showAI?: boolean;
}

export default function Layout({ children, showNavigation = true, showAI = false }: LayoutProps) {
  const [location] = useLocation();
  const [isAIOpen, setIsAIOpen] = useState(false);

  // Don't auto-open AI assistant, just make it available on wallet pages
  useEffect(() => {
    const walletPages = ['/home', '/children'];
    if (!walletPages.includes(location)) {
      setIsAIOpen(false);
    }
  }, [location]);

  const shouldShowAI = showAI || location === '/home' || location === '/children';
  const aiMode = location === '/children' ? 'child' : 'adult';

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-900 min-h-screen shadow-lg">
      <main className={showNavigation ? "pb-16" : ""}>
        {children}
        {shouldShowAI && (
          <CentralChatAssistant 
            isChildMode={aiMode === 'child'}
          />
        )}
      </main>
      {showNavigation && <BottomNavigation />}
    </div>
  );
}
