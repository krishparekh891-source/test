"use client";
import { useOnboarding } from "@/contexts/OnboardingContext";

export default function Step5_Diet() {
  const { onboardingData, setOnboardingData } = useOnboarding();

  const handleRestrictionsChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const restrictions = e.target.value.split(",").map((s) => s.trim());
    setOnboardingData({
      ...onboardingData,
      dietaryRestrictions: restrictions,
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dietary Restrictions</h2>
      <p className="mb-4">
        Do you have any dietary restrictions? (e.g., vegetarian, gluten-free)
        Please separate them by commas.
      </p>
      <textarea
        className="border p-2 rounded w-full"
        rows={4}
        value={onboardingData.dietaryRestrictions.join(", ")}
        onChange={handleRestrictionsChange}
        placeholder="e.g., vegetarian, gluten-free, dairy-free"
      />
    </div>
  );
}
