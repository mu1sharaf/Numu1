import { Switch, Route } from "wouter";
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
import ChildrenMode from "@/pages/ChildrenMode";
import ChildrenPiggyBank from "@/pages/ChildrenPiggyBank";
import ChildrenLearn from "@/pages/ChildrenLearn";
import ChildrenGoals from "@/pages/ChildrenGoals";
import ChildrenLayout from "@/components/ChildrenLayout";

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
      
      {/* Regular App Routes */}
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/wallet" component={Wallet} />
          <Route path="/education" component={Education} />
          <Route path="/goals" component={Goals} />
          <Route path="/profile" component={Profile} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
            <Toaster />
            <Router />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
