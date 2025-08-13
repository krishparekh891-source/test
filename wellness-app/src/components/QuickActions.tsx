"use client";

import LogInIcon from "./icons/LogInIcon";
import SettingsIcon from "./icons/SettingsIcon";

export default function QuickActions() {
  const logWaterIntake = () => {
    console.log("Water intake logged!");
    // In a real app, this would update the user's water intake state.
  };

  const startBreathingExercise = () => {
    console.log("Breathing exercise started!");
    // In a real app, this would navigate to a breathing exercise page or open a modal.
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
      <div className="flex flex-col gap-4">
        <button
          onClick={logWaterIntake}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg w-full"
        >
          <LogInIcon className="w-5 h-5" />
          Log Water Intake
        </button>
        <button
          onClick={startBreathingExercise}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg w-full"
        >
          <SettingsIcon className="w-5 h-5" />
          Start Breathing Exercise
        </button>
      </div>
    </div>
  );
}
