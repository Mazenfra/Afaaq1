import { QueryClient, QueryFunction } from "@tanstack/react-query";
import { mockDataMap } from "./mockData";

// Mock query function for static deployment
export const getQueryFn: <T>(options: {
  on401: "returnNull" | "throw";
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const queryString = queryKey.join("/") as string;
    
    // Return mock data if available
    if (mockDataMap[queryString]) {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 100));
      return mockDataMap[queryString];
    }
    
    // For lesson detail queries like /api/lessons/1
    if (queryString.startsWith('/api/lessons/')) {
      const lessonId = queryString.split('/').pop();
      const lessons = mockDataMap['/api/lessons'];
      const lesson = lessons.find((l: any) => l.id === lessonId);
      if (lesson) {
        await new Promise(resolve => setTimeout(resolve, 100));
        return lesson;
      }
    }
    
    // Return null for auth queries
    if (unauthorizedBehavior === "returnNull") {
      return null;
    }
    
    // Throw error for unknown queries
    throw new Error(`No mock data available for: ${queryString}`);
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "returnNull" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
