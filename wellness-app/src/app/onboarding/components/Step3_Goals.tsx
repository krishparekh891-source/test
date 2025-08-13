"use client";
import { useOnboarding } from "@/contexts/OnboardingContext";

const goals = ["Lose weight", "Build muscle", "Improve sleep", "Reduce stress"];

export default function Step3_Goals() {
  const { onboardingData, setOnboardingData } = useOnboarding();

  const handleGoalChange = (goal: string) => {
    const newGoals = onboardingData.goals.includes(goal)
      ? onboardingData.goals.filter((g) => g !== goal)
      : [...onboardingData.goals, goal];
    setOnboardingData({ ...onboardingData, goals: newGoals });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Goals</h2>
      <p className="mb-4">What are you trying to achieve?</p>
      <div className="grid grid-cols-2 gap-4">
        {goals.map((goal) => (
          <label
            key={goal}
            className="flex items-center gap-2 border p-4 rounded-lg cursor-pointer"
          >
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={onboardingData.goals.includes(goal)}
              onChange={() => handleGoalChange(goal)}
            />
            {goal}
          </label>
        ))}
      </div>
    </div>
  );
}
