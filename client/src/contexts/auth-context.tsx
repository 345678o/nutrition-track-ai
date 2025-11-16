import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  type: "patient" | "doctor";
}

interface AuthContextType {
  user: User | null;
  userType: "patient" | "doctor" | null;
  login: (user: User, token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userType, setUserType] = useState<"patient" | "doctor" | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for existing session on mount
    const token = localStorage.getItem("token");
    const storedUserType = localStorage.getItem("userType") as "patient" | "doctor" | null;
    const userId = localStorage.getItem(storedUserType === "patient" ? "patientId" : "doctorId");

    if (token && storedUserType && userId) {
      // In a real app, validate token with server
      // For demo, we'll create a mock user
      const mockUser: User = {
        id: userId,
        name: storedUserType === "patient" ? "John Doe" : "Dr. Smith",
        email: storedUserType === "patient" ? "john.doe@example.com" : "dr.smith@example.com",
        type: storedUserType,
      };
      setUser(mockUser);
      setUserType(storedUserType);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (user: User, token: string) => {
    setUser(user);
    setUserType(user.type);
    setIsAuthenticated(true);
    localStorage.setItem("token", token);
    localStorage.setItem("userType", user.type);
    if (user.type === "patient") {
      localStorage.setItem("patientId", user.id);
    } else {
      localStorage.setItem("doctorId", user.id);
    }
  };

  const logout = () => {
    setUser(null);
    setUserType(null);
    setIsAuthenticated(false);
    localStorage.removeItem("token");
    localStorage.removeItem("userType");
    localStorage.removeItem("patientId");
    localStorage.removeItem("doctorId");
  };

  return (
    <AuthContext.Provider value={{ user, userType, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
