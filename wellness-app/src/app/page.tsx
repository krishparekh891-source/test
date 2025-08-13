"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DailyVitalsInput from "@/components/DailyVitalsInput";
import InteractiveTimeline from "@/components/InteractiveTimeline";
import ScheduleExport from "@/components/ScheduleExport";
import QuickActions from "@/components/QuickActions";
import UserIcon from "@/components/icons/UserIcon";

interface OnboardingData {
  name: string;
  wakeTime: string;
  sleepTime: string;
  goals: string[];
  equipment: string[];
  dietaryRestrictions: string[];
}

export default function DashboardPage() {
  const [userData, setUserData] = useState<OnboardingData | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedData = localStorage.getItem("onboardingData");
    if (storedData) {
      setUserData(JSON.parse(storedData));
    } else {
      router.push("/onboarding");
    }
  }, [router]);

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  const today = new Date();
  const dateOptions: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const formattedDate = today.toLocaleDateString("en-US", dateOptions);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Hello, {userData.name}!</h1>
            <p className="text-gray-500">
              "The greatest wealth is health." - Virgil
            </p>
          </div>
          <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
            <UserIcon className="w-10 h-10 text-gray-500" />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Today's Schedule</h2>
              <p className="text-gray-600">{formattedDate}</p>
              <div className="mt-4">
                <p>
                  <strong>Wake up:</strong> {userData.wakeTime}
                </p>
                <p>
                  <strong>Go to sleep:</strong> {userData.sleepTime}
                </p>
              </div>
            </div>
            <div className="mt-8">
              <InteractiveTimeline />
            </div>
          </div>
          <div>
            <DailyVitalsInput />
            <ScheduleExport />
            <QuickActions />
          </div>
        </div>
      </div>
    </div>
  );
}
