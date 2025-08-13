"use client";
import { useState } from "react";

interface TimelineEvent {
  id: number;
  time: string;
  title: string;
  description: string;
  completed: boolean;
}

const dummyEvents: TimelineEvent[] = [
  {
    id: 1,
    time: "07:00",
    title: "Wake up & Hydrate",
    description: "Drink a glass of water.",
    completed: true,
  },
  {
    id: 2,
    time: "07:15",
    title: "Morning Mobility",
    description: "15 minutes of light stretching.",
    completed: false,
  },
  {
    id: 3,
    time: "08:00",
    title: "Breakfast",
    description: "High-protein breakfast.",
    completed: false,
  },
  {
    id: 4,
    time: "12:00",
    title: "Lunch",
    description: "Balanced lunch with veggies and protein.",
    completed: false,
  },
  {
    id: 5,
    time: "18:00",
    title: "Workout",
    description: "30-minute cardio session.",
    completed: false,
  },
  {
    id: 6,
    time: "19:00",
    title: "Dinner",
    description: "Light dinner.",
    completed: false,
  },
  {
    id: 7,
    time: "22:00",
    title: "Wind down & Sleep",
    description: "Read a book, meditate, and go to sleep.",
    completed: false,
  },
];

export default function InteractiveTimeline() {
  const [events, setEvents] = useState<TimelineEvent[]>(dummyEvents);

  const toggleComplete = (id: number) => {
    setEvents(
      events.map((event) =>
        event.id === id ? { ...event, completed: !event.completed } : event
      )
    );
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Your Day at a Glance</h2>
      <div className="relative">
        {/* The vertical line */}
        <div className="absolute left-5 top-0 h-full w-0.5 bg-gray-200"></div>
        {events.map((event) => (
          <div key={event.id} className="flex items-start mb-8">
            <div className="flex-shrink-0">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center z-10 relative ${
                  event.completed ? "bg-green-500" : "bg-blue-500"
                }`}
              >
                <input
                  type="checkbox"
                  checked={event.completed}
                  onChange={() => toggleComplete(event.id)}
                  className="opacity-0 absolute w-full h-full cursor-pointer"
                />
                <span className="text-white font-bold">{event.time.split(":")[0]}</span>
              </div>
            </div>
            <div className="ml-4">
              <h3 className="font-bold">{event.title}</h3>
              <p className="text-sm text-gray-600">{event.description}</p>
              <p className="text-xs text-gray-400">{event.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
