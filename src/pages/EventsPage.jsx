import React, { useState } from "react";
import eventimg from "../assets/event.jpg";

/* ===============================
   EVENT DATA
================================= */

const featuredEvent = {
  title: "Synergy 3.0",
  subtitle: "National Level Technical Fest",
  date: "20 Sept 2025",
  location: "RGIT, Mumbai",
  description:
    "A national-level technical fest bringing together innovation, competition and collaboration.",
  imageUrl: eventimg,
};

const upcomingEvents = [
  {
    title: "AI Workshop",
    date: "25 Sept 2025",
    location: "RGIT",
    imageUrl: eventimg,
  },
  {
    title: "Web Dev Bootcamp",
    date: "10 Oct 2025",
    location: "RGIT",
    imageUrl: eventimg,
  },
  {
    title: "SE Interviews",
    date: "15 Oct 2025",
    location: "RGIT",
    imageUrl: eventimg,
  },
];

const pastEvents = [
  { title: "Programmer's Date", date: "July 2024" },
  { title: "Junior Core Interview", date: "Aug 2024" },
  { title: "Teachers Day Celebration", date: "Sept 2024" },
];

/* ===============================
   COMPONENT
================================= */

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState("upcoming");

  return (
    <div className="min-h-screen bg-black text-white">

      {/* ================= HEADER ================= */}
      <div className="pt-32 pb-16 text-center">
        <h1 className="text-6xl font-bold tracking-tight">
          Events
        </h1>

        {/* TAB SWITCHER */}
        <div className="mt-10 flex justify-center">
          <div className="relative flex bg-white/5 backdrop-blur-xl border border-white/10 rounded-full p-1">

            {/* Sliding Indicator */}
            <div
              className={`absolute top-1 bottom-1 w-1/2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500 ${
                activeTab === "upcoming"
                  ? "left-1"
                  : "left-1/2"
              }`}
            />

            <button
              onClick={() => setActiveTab("upcoming")}
              className={`relative z-10 px-8 py-3 rounded-full font-medium transition ${
                activeTab === "upcoming"
                  ? "text-white"
                  : "text-gray-400"
              }`}
            >
              Upcoming
            </button>

            <button
              onClick={() => setActiveTab("archive")}
              className={`relative z-10 px-8 py-3 rounded-full font-medium transition ${
                activeTab === "archive"
                  ? "text-white"
                  : "text-gray-400"
              }`}
            >
              Archive
            </button>
          </div>
        </div>
      </div>

      {/* ================= UPCOMING VIEW ================= */}
      {activeTab === "upcoming" && (
        <div className="animate-fadeIn">

          {/* Flagship Hero */}
          <section className="relative h-[70vh] flex items-center overflow-hidden mb-24">

            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${featuredEvent.imageUrl})` }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60" />

            <div className="relative z-10 max-w-7xl mx-auto px-6">
              <span className="uppercase tracking-widest text-blue-400 text-sm">
                Flagship Event
              </span>

              <h2 className="text-6xl font-bold mt-6">
                {featuredEvent.title}
              </h2>

              <p className="text-gray-300 mt-4">
                {featuredEvent.subtitle}
              </p>

              <p className="mt-6 max-w-xl text-gray-400">
                {featuredEvent.description}
              </p>

              <div className="mt-8 text-sm text-gray-300">
                {featuredEvent.date} • {featuredEvent.location}
              </div>
            </div>
          </section>

          {/* Upcoming Horizontal */}
          <section className="max-w-7xl mx-auto px-6 pb-28">

            <h3 className="text-3xl font-semibold mb-12">
              More Upcoming
            </h3>

            <div className="flex gap-10 overflow-x-auto snap-x snap-mandatory no-scrollbar">

              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className="snap-start min-w-[380px] h-[450px] relative rounded-3xl overflow-hidden border border-white/10 group"
                >
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                  <div className="absolute bottom-10 left-10">
                    <h4 className="text-2xl font-bold">
                      {event.title}
                    </h4>
                    <p className="text-gray-300 text-sm mt-2">
                      {event.date} • {event.location}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </section>
        </div>
      )}

      {/* ================= ARCHIVE VIEW ================= */}
      {activeTab === "archive" && (
        <div className="animate-fadeIn pb-32">

          <div className="max-w-6xl mx-auto px-6">

            <h2 className="text-4xl font-semibold mb-16">
              Event Archive
            </h2>

            <div className="grid md:grid-cols-3 gap-10">

              {pastEvents.map((event, index) => (
                <div
                  key={index}
                  className="p-10 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300"
                >
                  <h3 className="text-xl font-semibold">
                    {event.title}
                  </h3>
                  <p className="text-gray-400 mt-4 text-sm">
                    {event.date}
                  </p>
                </div>
              ))}

            </div>
          </div>
        </div>
      )}

      {/* Utility Styles */}
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { scrollbar-width: none; }
          .animate-fadeIn {
            animation: fadeIn 0.6s ease forwards;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

    </div>
  );
}
