import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import eventimg from "../assets/event.jpg";

export default function SynergyPage() {

  const { scrollYProgress } = useScroll();
  const fadeOut = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const [timeLeft, setTimeLeft] = React.useState({});


React.useEffect(() => {
  const target = new Date("2026-03-16T00:00:00");

  const interval = setInterval(() => {
    const now = new Date();
    const difference = target - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / 1000 / 60) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    setTimeLeft({ days, hours, minutes, seconds });
  }, 1000);

  return () => clearInterval(interval);
}, []);

  return (
<div className="relative min-h-screen text-white overflow-hidden bg-black">
  
  {/* Global Background Layer */}
  <div className="fixed inset-0 -z-20 bg-gradient-to-b from-black via-[#0b0f1a] to-black" />

      {/* ================= HERO ================= */}
      <motion.section
  style={{ opacity: fadeOut }}
  className="min-h-screen flex items-center justify-center relative bg-[#0b0f1a]"
>
  <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0b0f1a] to-black" />

  {/* Subtle Spotlight Glow */}
  <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-indigo-600/10 blur-[180px]" />

  <div className="relative text-center px-6">

 <motion.h1
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
  className="relative text-[14vw] font-black tracking-tight text-white/90"
>
  SYNERGY 3.0

  <motion.span
    initial={{ opacity: 0 }}
    animate={{ opacity: [0, 1, 0] }}
    transition={{ duration: 0.3, delay: 0.4 }}
    className="absolute inset-0 text-indigo-500/40 mix-blend-screen"
  >
    SYNERGY 3.0
  </motion.span>
</motion.h1>



    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6 }}
      className="mt-8 text-lg tracking-[6px] uppercase text-gray-500"
    >
      Something Massive is Coming
    </motion.p>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="mt-6 text-sm text-gray-600 tracking-widest"
    >
      Launching in a Few Days
    </motion.div>
    <div className="mt-20 flex justify-center gap-12 text-center">

  {["days","hours","minutes","seconds"].map((unit, i) => (
    <motion.div
      key={unit}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2 + i * 0.2 }}
      className="flex flex-col"
    >
      <span className="text-5xl font-semibold tracking-wide">
        {timeLeft[unit] ?? "00"}
      </span>
      <span className="text-xs uppercase tracking-[4px] text-gray-500 mt-3">
        {unit}
      </span>
    </motion.div>
  ))}

</div>

  </div>
</motion.section>

<section className="py-60 text-center">

  <motion.p
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 2 }}
    className="text-3xl text-gray-500 tracking-[8px]"
  >
    THE WAIT ENDS SOON
  </motion.p>

</section>

      {/* ================= CINEMATIC IMAGE BLOCK ================= */}
     <motion.section
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 2 }}
  className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
  <div className="absolute inset-0 bg-black/90" />

  <div className="relative text-center">
    <h2 className="text-6xl font-semibold text-white/90">
      This Is Not An Event.
    </h2>
    <p className="text-gray-500 mt-10 text-xl">
      It’s A Statement.
    </p>
  </div>

</motion.section>

      {/* ================= FINAL CTA ================= */}
   <section className="py-60 text-center">

  <motion.h2
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 2 }}
    className="text-[8vw] font-black tracking-tight text-white/90"
  >
    ARE YOU READY?
  </motion.h2>

</section>

      {/* Film Grain Overlay */}
      <div className="pointer-events-none fixed inset-0 opacity-[0.03] mix-blend-overlay">
        <div className="w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

    </div>
  );
}
