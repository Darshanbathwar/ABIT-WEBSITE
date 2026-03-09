import React from "react";
import { motion } from "framer-motion";

const pastEvents = [
  {
    title: "Programmer's Date",
    date: "July 2024",
    description:
      "A celebration of coding culture, collaboration and student-driven innovation inside RGIT.",
  },
  {
    title: "Junior Core Interview",
    date: "Aug 2024",
    description:
      "Selection process for next-generation leaders shaping ABIT’s future vision and execution.",
  },
  {
    title: "Teachers Day Celebration",
    date: "Sept 2024",
    description:
      "An appreciation ceremony honoring mentors who drive knowledge, discipline and growth.",
  },
];

export default function ArchiveEvents() {
  return (
    <div className="relative bg-gray-950 text-white overflow-hidden">

      {/* Giant Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[18vw] font-black text-white/[0.02] tracking-tight">
          ARCHIVE
        </h1>
      </div>

      {/* Ambient Glow */}
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-40">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-28"
        >
          <p className="uppercase tracking-[6px] text-xs text-gray-500 mb-6">
            Legacy & Milestones
          </p>

          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight">
            Event Archive
          </h1>

          <p className="text-gray-500 mt-6 max-w-2xl leading-relaxed">
            A curated collection of experiences that shaped our journey.
            Each event marks a milestone in ABIT’s evolution.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l border-white/10 ml-4 space-y-24">

          {pastEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative pl-10"
            >
              {/* Dot */}
              <div className="absolute -left-[9px] top-2 w-4 h-4 bg-white/70 rounded-full shadow-lg shadow-white/20" />

              {/* Card */}
              <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-10 hover:border-white/30 transition-all duration-500">

                <p className="text-sm tracking-[4px] text-gray-500 uppercase">
                  {event.date}
                </p>

                <h3 className="text-3xl font-semibold mt-6 tracking-tight">
                  {event.title}
                </h3>

                <p className="text-gray-400 mt-6 leading-relaxed max-w-xl">
                  {event.description}
                </p>

              </div>
            </motion.div>
          ))}

        </div>

      </div>

      {/* Film Grain */}
      <div className="pointer-events-none fixed inset-0 opacity-[0.03] mix-blend-overlay">
        <div className="w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

    </div>
  );
}
