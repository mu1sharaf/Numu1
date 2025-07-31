import { ReactNode, useState, useEffect } from "react";
import BottomNavigation from "./BottomNavigation";
import CentralChatAssistant from "./CentralChatAssistant";
import TopBar from "./TopBar";
import { useLocation } from "wouter";

interface LayoutProps {
  children: ReactNode;
  showNavigation?: boolean;
  showAI?: boolean;
  showTopBar?: boolean;
  topBarTitle?: string;
  topBarVariant?: "default" | "transparent" | "gradient";
  showBackButton?: boolean;
}

export default function Layout({ 
  children, 
  showNavigation = true, 
  showAI = false,
  showTopBar = false,
  topBarTitle = "",
  topBarVariant = "default",
  showBackButton = false
}: LayoutProps) {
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
      {/* Top Bar */}
      {showTopBar && (
        <TopBar 
          title={topBarTitle}
          variant={topBarVariant}
          showBackButton={showBackButton}
          showLogo={true}
        />
      )}
      
      <main className={`${showNavigation ? "pb-32" : ""} ${showTopBar ? "pt-0" : ""}`}>
        {children}
      </main>
      
      {/* AI Assistant - Fixed position optimized for all devices */}
      {shouldShowAI && (
        <div className="fixed bottom-24 md:bottom-32 left-1/2 transform -translate-x-1/2 z-30">
          <div className="pb-safe">
            <CentralChatAssistant 
              isChildMode={aiMode === 'child'}
            />
          </div>
        </div>
      )}
      
      {showNavigation && <BottomNavigation />}
    </div>
  );
}
