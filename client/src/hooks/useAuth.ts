import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";

export function useAuth() {
  const { data: user, isLoading, error, status } = useQuery<User | null>({
    queryKey: ["/api/auth/user"],
    retry: 1,
    staleTime: Infinity,
    gcTime: Infinity,
    queryFn: async () => {
      try {
        const response = await fetch("/api/auth/user", {
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });
        
        if (response.status === 401) {
          return null;
        }
        
        if (!response.ok) {
          throw new Error(`Auth error: ${response.status}`);
        }
        
        return await response.json();
      } catch (err) {
        console.error("Auth error:", err);
        return null;
      }
    },
  });

  // If query failed or returned null, treat as not authenticated (not loading)
  const isActuallyLoading = isLoading && status === "pending";
  const isAuthenticated = !!user && user !== null;

  return {
    user: user || undefined,
    isLoading: isActuallyLoading,
    isAuthenticated,
    error,
  };
}
