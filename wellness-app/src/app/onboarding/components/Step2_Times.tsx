"use client";
import { useOnboarding } from "@/contexts/OnboardingContext";

export default function Step2_Times() {
  const { onboardingData, setOnboardingData } = useOnboarding();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Schedule</h2>
      <p className="mb-4">
        What time do you typically wake up and go to sleep?
      </p>
      <div className="flex gap-4">
        <div className="w-1/2">
          <label htmlFor="wakeTime" className="block mb-2">
            Wake Up Time
          </label>
          <input
            type="time"
            id="wakeTime"
            className="border p-2 rounded w-full"
            value={onboardingData.wakeTime}
            onChange={(e) =>
              setOnboardingData({ ...onboardingData, wakeTime: e.target.value })
            }
          />
        </div>
        <div className="w-1/2">
          <label htmlFor="sleepTime" className="block mb-2">
            Sleep Time
          </label>
          <input
            type="time"
            id="sleepTime"
            className="border p-2 rounded w-full"
            value={onboardingData.sleepTime}
            onChange={(e) =>
              setOnboardingData({
                ...onboardingData,
                sleepTime: e.target.value,
              })
            }
          />
        </div>
      </div>
    </div>
  );
}
