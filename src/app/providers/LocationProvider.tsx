"use client";

import { createContext, useContext, useState } from "react";

type LocationContextType = {
  location: string;
  setLocation: (location: string) => void;
};

const AuthContext = createContext<LocationContextType | null>(null);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useState<string>("Kyiv");

  return (
    <AuthContext.Provider value={{ location, setLocation }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useLocation must be used within LocationProvider");
  }
  return context;
}
