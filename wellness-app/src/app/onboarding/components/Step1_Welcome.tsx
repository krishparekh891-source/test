"use client";
import { useOnboarding } from "@/contexts/OnboardingContext";

export default function Step1_Welcome() {
  const { onboardingData, setOnboardingData } = useOnboarding();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Welcome to the Wellness App</h2>
      <p className="mb-4">Let's get to know you better. What's your name?</p>
      <input
        type="text"
        className="border p-2 rounded w-full"
        value={onboardingData.name}
        onChange={(e) =>
          setOnboardingData({ ...onboardingData, name: e.target.value })
        }
        placeholder="Your Name"
      />
    </div>
  );
}
