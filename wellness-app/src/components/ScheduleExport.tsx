"use client";
import DownloadIcon from "./icons/DownloadIcon";

interface TimelineEvent {
  id: number;
  time: string;
  title: string;
  description: string;
  completed: boolean;
}

// This is the same dummy data from the timeline component.
// In a real app, this would be passed as a prop or fetched from a store.
const dummyEvents: TimelineEvent[] = [
    { id: 1, time: "07:00", title: "Wake up & Hydrate", description: "Drink a glass of water.", completed: true },
    { id: 2, time: "07:15", title: "Morning Mobility", description: "15 minutes of light stretching.", completed: false },
    { id: 3, time: "08:00", title: "Breakfast", description: "High-protein breakfast.", completed: false },
    { id: 4, time: "12:00", title: "Lunch", description: "Balanced lunch with veggies and protein.", completed: false },
    { id: 5, time: "18:00", title: "Workout", description: "30-minute cardio session.", completed: false },
    { id: 6, time: "19:00", title: "Dinner", description: "Light dinner.", completed: false },
    { id: 7, time: "22:00", title: "Wind down & Sleep", description: "Read a book, meditate, and go to sleep.", completed: false },
];


export default function ScheduleExport() {
  const exportToJson = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(dummyEvents, null, 2)
    )}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = "schedule.json";
    link.click();
  };

  const convertToCsv = (data: TimelineEvent[]) => {
    const headers = ["ID", "Time", "Title", "Description", "Completed"];
    const rows = data.map((event) =>
      [
        event.id,
        event.time,
        `"${event.title}"`,
        `"${event.description}"`,
        event.completed,
      ].join(",")
    );
    return [headers.join(","), ...rows].join("\n");
  };

  const exportToCsv = () => {
    const csvString = convertToCsv(dummyEvents);
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "schedule.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-xl font-bold mb-4">Export Your Schedule</h2>
      <div className="flex gap-4">
        <button
          onClick={exportToJson}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          <DownloadIcon className="w-5 h-5" />
          Export as JSON
        </button>
        <button
          onClick={exportToCsv}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg"
        >
          <DownloadIcon className="w-5 h-5" />
          Export as CSV
        </button>
      </div>
    </div>
  );
}
