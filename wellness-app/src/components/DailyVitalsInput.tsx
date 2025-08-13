"use client";
import { useState } from "react";

export default function DailyVitalsInput() {
  const [energy, setEnergy] = useState(5);
  const [soreness, setSoreness] = useState(5);
  const [workoutTime, setWorkoutTime] = useState(30);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Daily Vitals</h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="energy" className="block mb-2">
            Energy Level: {energy}
          </label>
          <input
            type="range"
            id="energy"
            min="1"
            max="10"
            value={energy}
            onChange={(e) => setEnergy(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label htmlFor="soreness" className="block mb-2">
            Soreness: {soreness}
          </label>
          <input
            type="range"
            id="soreness"
            min="1"
            max="10"
            value={soreness}
            onChange={(e) => setSoreness(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label htmlFor="workoutTime" className="block mb-2">
            Available Workout Time (minutes): {workoutTime}
          </label>
          <input
            type="range"
            id="workoutTime"
            min="10"
            max="120"
            step="5"
            value={workoutTime}
            onChange={(e) => setWorkoutTime(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
