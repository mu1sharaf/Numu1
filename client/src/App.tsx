import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import WelcomeScreen from "@/pages/WelcomeScreen";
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
import ChildrenSecurityGame from "@/pages/ChildrenSecurityGame";
import ChildrenSavingsCalculator from "@/pages/ChildrenSavingsCalculator";
import ChildrenProfile from "@/pages/ChildrenProfile";
import ChildrenLayout from "@/components/ChildrenLayout";
import Login from "@/pages/Login";
import Registration from "@/pages/Registration";
import Reports from "@/pages/Reports";
import ChildLinking from "@/pages/ChildLinking";
import WalletType from "@/pages/WalletType";
import ParentalDashboard from "@/pages/ParentalDashboard";
import ParentalReports from "@/pages/ParentalReports";
import DigitalAwareness from "@/pages/DigitalAwareness";
import ParentalOversight from "@/pages/ParentalOversight";
import ParentalTasks from "@/pages/ParentalTasks";
import ChildrenTasks from "@/pages/ChildrenTasks";
import DigitalPoliceGameSimple from "@/pages/DigitalPoliceGameSimple";
import DigitalPoliceGameFixed from "@/pages/DigitalPoliceGameFixed";
import DigitalPoliceTest from "@/pages/DigitalPoliceTest";
import DigitalPoliceWorking from "@/pages/DigitalPoliceWorking";
import DigitalPoliceFinal from "@/pages/DigitalPoliceFinal";
import FloatingLanguageToggle from "@/components/FloatingLanguageToggle";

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
      <Route path="/children/profile" component={() => (
        <ChildrenLayout>
          <ChildrenProfile />
        </ChildrenLayout>
      )} />
      <Route path="/children/tasks" component={ChildrenTasks} />
      <Route path="/children/security-game" component={() => (
        <ChildrenLayout>
          <ChildrenSecurityGame />
        </ChildrenLayout>
      )} />
      <Route path="/children/digital-police" component={() => (
        <ChildrenLayout>
          <DigitalPoliceGameFixed />
        </ChildrenLayout>
      )} />
      <Route path="/children/digital-police-test" component={() => (
        <ChildrenLayout>
          <DigitalPoliceTest />
        </ChildrenLayout>
      )} />
      <Route path="/children/calculator" component={() => (
        <ChildrenLayout>
          <ChildrenSavingsCalculator />
        </ChildrenLayout>
      )} />
      
      {/* Authentication Routes */}
      <Route path="/login" component={Login} />
      <Route path="/registration" component={Registration} />
      <Route path="/reports" component={Reports} />
      <Route path="/child-linking" component={ChildLinking} />
      
      {/* Regular App Routes - Direct access without authentication */}
      <Route path="/" component={WelcomeScreen} />
      <Route path="/wallet-type" component={WalletType} />
      <Route path="/landing" component={Landing} />
      <Route path="/home" component={Home} />
      <Route path="/wallet" component={Wallet} />
      <Route path="/education" component={Education} />
      <Route path="/goals" component={Goals} />
      <Route path="/calculator" component={SavingsCalculator} />
      <Route path="/digital-awareness" component={DigitalAwareness} />
      <Route path="/child-reports">
        {() => {
          const ChildReports = () => import("./pages/ChildReports");
          return null; // Temporary fix
        }}
      </Route>
      <Route path="/profile" component={Profile} />
      <Route path="/parental" component={ParentalDashboard} />
      <Route path="/parental-reports" component={ParentalReports} />
      <Route path="/parental-oversight" component={ParentalOversight} />
      <Route path="/parental-tasks" component={ParentalTasks} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppWithAI() {
  const [location] = useLocation();
  
  // AI is now handled in Layout component
  return <Router />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
              <Toaster />
              <FloatingLanguageToggle />
              <AppWithAI />
            </div>
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
