"use client";
import { useOnboarding } from "@/contexts/OnboardingContext";

const equipment = [
  "Dumbbells",
  "Yoga mat",
  "Resistance bands",
  "Kettlebell",
  "Treadmill",
  "Stationary bike",
];

export default function Step4_Equipment() {
  const { onboardingData, setOnboardingData } = useOnboarding();

  const handleEquipmentChange = (item: string) => {
    const newEquipment = onboardingData.equipment.includes(item)
      ? onboardingData.equipment.filter((e) => e !== item)
      : [...onboardingData.equipment, item];
    setOnboardingData({ ...onboardingData, equipment: newEquipment });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Equipment</h2>
      <p className="mb-4">What equipment do you have access to?</p>
      <div className="grid grid-cols-2 gap-4">
        {equipment.map((item) => (
          <label
            key={item}
            className="flex items-center gap-2 border p-4 rounded-lg cursor-pointer"
          >
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={onboardingData.equipment.includes(item)}
              onChange={() => handleEquipmentChange(item)}
            />
            {item}
          </label>
        ))}
      </div>
    </div>
  );
}
