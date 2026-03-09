import { useState } from 'react';
import TeamDisplay from '../components/TeamDisplay';
import DotGrid from '../components/DotGrid';
import darshan from '../assets/core25/darshan.jpg';
import krishna from '../assets/core25/krishna.jpg';
import sarthaki from '../assets/core25/sarthaki.jpg';
import divyang from '../assets/core25/divyang.jpg';
import yash from '../assets/core25/yash.jpg'
import nishant from '../assets/core25/nishant.jpg';
import unnati from '../assets/core25/unnati.jpg';
import sanika from '../assets/core24/sanika.jpg';
import devansh from '../assets/core24/devansh.jpg';
import aditya from '../assets/core24/aditya.jpg';
import hritik from '../assets/core24/hritik.jpg';
import sidd from '../assets/core24/sidd.jpg';
import jayesh from '../assets/core24/jayesh.jpg';
import pratik from '../assets/core23/partik.jpg';
import jenil from '../assets/core23/jenil.jpg';
import aryaman from '../assets/core23/aryaman.jpg';
import dhiraj from '../assets/core23/dhiraj.jpg';
import { motion, AnimatePresence } from "framer-motion";

const coreTeam2526 = [
  { name: "Darshan Rane", role: "President", imageUrl: darshan, featured: true },
  { name: "Krishna Sharma", role: "Managing Director", imageUrl: krishna },
  { name: "Sarthaki Jadhav", role: "General Secretary", imageUrl: sarthaki },
  { name: "Divyang Pawar", role: "Treasurer", imageUrl: divyang },
  { name: "Yash Todankar", role: "Vice President", imageUrl: yash },
  { name: "Nishant Salekar", role: "Joint General Secretary", imageUrl: nishant },
  { name: "Unnati Nashirkar", role: "Joint General Secretary", imageUrl: unnati },
];

const pastCore2425 = [
  { name: "Sanika Harad", role: "President", imageUrl: sanika, featured: true },
  { name: "Devansh Jadhav", role: "Managing Director", imageUrl: devansh },
  { name: "Aaditya Mohile", role: "General Secretary", imageUrl: aditya },
  { name: "Hritik Kanse", role: "Treasurer", imageUrl: hritik},
  { name: "Siddh Barbaya", role: "Vice President", imageUrl: sidd },
  { name: "Jayesh Shinde", role: "Joint General Secretary", imageUrl: jayesh },
];

const pastCore2324 = [
  { name: "Pratik Dave", role: "President", imageUrl: pratik, featured: true },
  { name: "Aaryaman Jha", role: "General Secretary", imageUrl: aryaman },
  { name: "Jenil Kumbhani", role: "Treasurer", imageUrl: jenil},
  { name: "Dhiraj Jadhav", role: "Vice President", imageUrl: dhiraj },
];




export default function OurTeam() {
  const [activeYear, setActiveYear] = useState(null);

  return (
    <div className="relative min-h-screen bg-gray-950 overflow-hidden">

      {/* Subtle Background Glow */}
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/10 blur-3xl rounded-full pointer-events-none" />

      {/* ===== PRESENT CORE ===== */}
      <section className="relative py-28 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="flex items-center justify-between mb-14 pb-6 border-b border-white/10">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
                Core 2025–2026
              </h2>
              <p className="text-gray-400 mt-2">
                Leadership · Execution · Excellence
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2">
              <div className="w-12 h-[2px] bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse" />
              <span className="text-sm text-gray-500 font-mono">
                Present Committee
              </span>
            </div>
          </div>

          {/* Premium Glass Container */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/70 to-slate-800/40 backdrop-blur-2xl p-10 shadow-2xl shadow-black/40"
          >
            {/* Accent Top Line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-40" />

            <TeamDisplay teamMembers={coreTeam2526} backgroundClass="bg-transparent" />
          </motion.div>

        </div>
      </section>


      {/* ===== PAST CORES ===== */}
      <section className="relative pb-32 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="mb-12">
            <h3 className="text-3xl font-semibold text-white">
              Past Core Committees
            </h3>
            <p className="text-gray-500 mt-2">
              The leadership that shaped our legacy
            </p>
          </div>

          {[
            { id: "2425", title: "Core 2024–2025", data: pastCore2425 },
            { id: "2324", title: "Core 2023–2024", data: pastCore2324 },
          ].map((team) => (
            <div key={team.id} className="mb-6">

              {/* Accordion Button */}
              <button
                onClick={() => setActiveYear(activeYear === team.id ? null : team.id)}
                className="w-full flex justify-between items-center py-6 px-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300"
              >
                <span className="text-xl font-semibold text-white tracking-wide">
                  {team.title}
                </span>

                <motion.span
                  animate={{ rotate: activeYear === team.id ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl text-gray-400"
                >
                  +
                </motion.span>
              </button>

              {/* Animated Expand */}
              <AnimatePresence>
                {activeYear === team.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.5 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-8">
                      <TeamDisplay teamMembers={team.data} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          ))}

        </div>
      </section>
    </div>
  );
}