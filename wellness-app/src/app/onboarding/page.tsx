"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingProvider, useOnboarding } from "@/contexts/OnboardingContext";
import Step1_Welcome from "./components/Step1_Welcome";
import Step2_Times from "./components/Step2_Times";
import Step3_Goals from "./components/Step3_Goals";
import Step4_Equipment from "./components/Step4_Equipment";
import Step5_Diet from "./components/Step5_Diet";

function OnboardingForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const { onboardingData } = useOnboarding();
  const router = useRouter();

  const steps = [
    <Step1_Welcome key={1} />,
    <Step2_Times key={2} />,
    <Step3_Goals key={3} />,
    <Step4_Equipment key={4} />,
    <Step5_Diet key={5} />,
  ];

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const finishOnboarding = () => {
    localStorage.setItem("onboardingData", JSON.stringify(onboardingData));
    router.push("/");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        {steps[currentStep - 1]}
        <div className="flex justify-between mt-8">
          {currentStep > 1 && (
            <button
              onClick={prevStep}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg"
            >
              Back
            </button>
          )}
          {currentStep < steps.length ? (
            <button
              onClick={nextStep}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg"
            >
              Next
            </button>
          ) : (
            <button
              onClick={finishOnboarding}
              className="px-4 py-2 bg-green-500 text-white rounded-lg"
            >
              Finish
            </button>
          )}
        </div>
        <div className="mt-4 text-center text-sm text-gray-500">
          Step {currentStep} of {steps.length}
        </div>
      </div>
    </div>
  );
}


export default function OnboardingPage() {
  return (
    <OnboardingProvider>
      <OnboardingForm />
    </OnboardingProvider>
  );
}
