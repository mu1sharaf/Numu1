import { useQuery } from "@tanstack/react-query";

export function useAuth() {
  // Always return authenticated state to bypass authorization
  return {
    user: { id: "demo-user", email: "demo@smartfi.app", firstName: "Demo", lastName: "User" },
    isLoading: false,
    isAuthenticated: true,
  };
}
