"use client";
import { createContext, useContext, useState, ReactNode } from "react";

interface OnboardingData {
  name: string;
  wakeTime: string;
  sleepTime: string;
  goals: string[];
  equipment: string[];
  dietaryRestrictions: string[];
}

interface OnboardingContextType {
  onboardingData: OnboardingData;
  setOnboardingData: (data: OnboardingData) => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(
  undefined
);

export const OnboardingProvider = ({ children }: { children: ReactNode }) => {
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    name: "",
    wakeTime: "07:00",
    sleepTime: "22:00",
    goals: [],
    equipment: [],
    dietaryRestrictions: [],
  });

  return (
    <OnboardingContext.Provider value={{ onboardingData, setOnboardingData }}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error("useOnboarding must be used within an OnboardingProvider");
  }
  return context;
};
