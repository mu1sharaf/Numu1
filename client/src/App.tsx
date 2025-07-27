import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import Wallet from "@/pages/Wallet";
import Education from "@/pages/Education";
import Goals from "@/pages/Goals";
import Profile from "@/pages/Profile";
import SavingsCalculator from "@/pages/SavingsCalculator";
import ChildrenMode from "@/pages/ChildrenMode";
import ChildrenPiggyBank from "@/pages/ChildrenPiggyBank";
import ChildrenLearn from "@/pages/ChildrenLearn";
import ChildrenGoals from "@/pages/ChildrenGoals";
import ChildrenGames from "@/pages/ChildrenGames";
import ChildrenStories from "@/pages/ChildrenStories";
import ChildrenSavingsCalculator from "@/pages/ChildrenSavingsCalculator";
import ChildrenLayout from "@/components/ChildrenLayout";
import Login from "@/pages/Login";
import WalletType from "@/pages/WalletType";
import ParentalDashboard from "@/pages/ParentalDashboard";
import AIAssistant from "@/components/AIAssistant";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {/* Children's Mode Routes */}
      <Route path="/children" component={() => (
        <ChildrenLayout>
          <ChildrenMode />
        </ChildrenLayout>
      )} />
      <Route path="/children/piggy-bank" component={() => (
        <ChildrenLayout>
          <ChildrenPiggyBank />
        </ChildrenLayout>
      )} />
      <Route path="/children/learn" component={() => (
        <ChildrenLayout>
          <ChildrenLearn />
        </ChildrenLayout>
      )} />
      <Route path="/children/goals" component={() => (
        <ChildrenLayout>
          <ChildrenGoals />
        </ChildrenLayout>
      )} />
      <Route path="/children/games" component={() => (
        <ChildrenLayout>
          <ChildrenGames />
        </ChildrenLayout>
      )} />
      <Route path="/children/stories" component={() => (
        <ChildrenLayout>
          <ChildrenStories />
        </ChildrenLayout>
      )} />
      <Route path="/children/calculator" component={() => (
        <ChildrenLayout>
          <ChildrenSavingsCalculator />
        </ChildrenLayout>
      )} />
      
      {/* Authentication Route */}
      <Route path="/login" component={Login} />
      
      {/* Regular App Routes */}
      {isLoading || !isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/login" component={Login} />
        </>
      ) : (
        <>
          <Route path="/" component={WalletType} />
          <Route path="/home" component={Home} />
          <Route path="/wallet" component={Wallet} />
          <Route path="/education" component={Education} />
          <Route path="/goals" component={Goals} />
          <Route path="/calculator" component={SavingsCalculator} />
          <Route path="/profile" component={Profile} />
          <Route path="/parental" component={ParentalDashboard} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function AppWithAI() {
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [location] = useLocation();
  
  // Determine if we're in children's mode based on the current route
  const isChildrenMode = location.startsWith('/children');
  
  return (
    <>
      <Router />
      {/* AI Assistant - available on all pages */}
      <AIAssistant 
        mode={isChildrenMode ? 'child' : 'adult'}
        isOpen={isAIOpen}
        onToggle={() => setIsAIOpen(!isAIOpen)}
      />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
            <Toaster />
            <AppWithAI />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
