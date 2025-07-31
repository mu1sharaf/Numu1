import { useQuery, useQueryClient } from "@tanstack/react-query";

/**
 * Global balance management hook
 * Provides consistent balance data across all screens
 */
export function useBalance() {
  const queryClient = useQueryClient();

  // Get user data which contains balance information
  const { data: user, isLoading } = useQuery<any>({
    queryKey: ["/api/auth/user"],
  });

  // Get dashboard data for comprehensive balance info
  const { data: dashboardData } = useQuery({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000, // Auto-refresh every 5 seconds
  });

  // Force refresh all balance-related queries
  const refreshBalance = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] }),
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] }),
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] }),
      queryClient.invalidateQueries({ queryKey: ["/api/spending/trends"] }),
      queryClient.invalidateQueries({ queryKey: ["/api/spending/categories"] }),
    ]);
  };

  // Update balance optimistically for immediate UI feedback
  const updateBalanceOptimistically = (amount: number, isTopUp: boolean = true) => {
    const currentUser = queryClient.getQueryData(["/api/auth/user"]) as any;
    const currentDashboard = queryClient.getQueryData(["/api/dashboard"]) as any;
    
    if (currentUser) {
      const currentBalance = parseFloat(currentUser.balance || "0");
      const newBalance = isTopUp ? currentBalance + amount : currentBalance - amount;
      
      // Update user query cache
      queryClient.setQueryData(["/api/auth/user"], {
        ...currentUser,
        balance: newBalance.toString()
      });
      
      // Update dashboard query cache
      if (currentDashboard && currentDashboard.user) {
        queryClient.setQueryData(["/api/dashboard"], {
          ...currentDashboard,
          user: {
            ...currentDashboard.user,
            balance: newBalance.toString()
          }
        });
      }
    }
  };

  return {
    // Balance values
    balance: user?.balance || (dashboardData as any)?.user?.balance || "0",
    childBalance: user?.childBalance || (dashboardData as any)?.user?.childBalance || "0",
    
    // Loading state
    isLoading,
    
    // User data
    user: user || (dashboardData as any)?.user,
    
    // Balance management functions
    refreshBalance,
    updateBalanceOptimistically,
    
    // Raw data for advanced usage
    rawUserData: user,
    rawDashboardData: dashboardData,
  };
}