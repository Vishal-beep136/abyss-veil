"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface NameContextType {
  userName: string;
  setUserName: (name: string) => void;
}

const NameContext = createContext<NameContextType | undefined>(undefined);

interface InputProviderProps {
  children: ReactNode;
}

export const NameProvider: React.FC<InputProviderProps> = ({ children }) => {
  const [userName, setUserName] = useState<string>("Alan Walker");

  return (
    <NameContext.Provider value={{ userName, setUserName }}>
      {children}
    </NameContext.Provider>
  );
};

export const useNameInput = () => {
  const context = useContext(NameContext);
  if (context === undefined) {
    throw new Error("useInput must be used within an InputProvider");
  }
  return context;
};
