import { useState, useEffect } from "react";

// Mock user data for static deployment
const mockUser = {
  id: "1",
  email: "teacher@example.com",
  firstName: "John",
  lastName: "Doe",
  role: "teacher"
};

export function useAuth() {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(mockUser);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: true, // Always authenticated for demo
  };
}
