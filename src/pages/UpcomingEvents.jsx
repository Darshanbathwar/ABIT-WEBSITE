import React, { useRef } from "react";
import eventimg from "../assets/event.jpg";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";

const featuredEvent = {
  title: "Synergy 3.0",
  subtitle: "National Level Technical Fest",
  date: "20 Sept 2025",
  location: "RGIT, Mumbai",
  description:
    "A national-level technical fest bringing together innovation, competition, collaboration and future-ready technocrats.",
  imageUrl: eventimg,
};

const upcomingEvents = [
  {
    title: "AI Workshop",
    date: "25 Sept 2025",
    location: "RGIT",
    imageUrl: eventimg,
    description:
      "An intensive hands-on workshop covering real-world AI tools, model deployment and practical industry workflows.",
    registerLink: "#",
  },
  {
    title: "Web Dev Bootcamp",
    date: "10 Oct 2025",
    location: "RGIT",
    imageUrl: eventimg,
    description:
      "Full-stack development training with real-time project builds and production-ready deployment strategies.",
    registerLink: "#",
  },
  {
    title: "SE Interviews",
    date: "15 Oct 2025",
    location: "RGIT",
    imageUrl: eventimg,
    description:
      "Core technical and system design focused interviews for aspiring software engineers.",
    registerLink: "#",
  },
];

export default function UpcomingEvents() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();

  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  /* 3D Tilt */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-200, 200], [10, -10]),
    { stiffness: 120, damping: 20 }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-200, 200], [-10, 10]),
    { stiffness: 120, damping: 20 }
  );

  const handleMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const reset = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="relative bg-gray-950 text-white overflow-hidden">

      {/* Background Giant Typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.h1
          style={{ y: yParallax }}
          className="text-[20vw] font-black text-white/[0.02] tracking-tight"
        >
          SYNERGY
        </motion.h1>
      </div>

      {/* Floating Light Beam */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/5 blur-[180px] rounded-full pointer-events-none" />

      {/* HERO */}
      <motion.section
        style={{ opacity: opacityHero }}
        className="min-h-screen flex items-center px-6 relative z-10"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-32 items-center">

          {/* LEFT CONTENT */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="uppercase tracking-[6px] text-xs text-gray-500"
            >
              Flagship Event
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="text-6xl md:text-7xl font-extrabold mt-8 leading-[1.05]"
            >
              {featuredEvent.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl text-gray-400 mt-6"
            >
              {featuredEvent.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 text-gray-500 max-w-xl leading-relaxed"
            >
              {featuredEvent.description}
            </motion.p>

            <div className="mt-10 text-sm text-gray-400 tracking-wide">
              {featuredEvent.date} • {featuredEvent.location}
            </div>

            <button className="mt-12 px-10 py-4 border border-white/20 rounded-full text-xs tracking-[3px] uppercase hover:border-white hover:bg-white/5 transition-all duration-300">
              Register Now
            </button>
          </div>

          {/* RIGHT 3D IMAGE */}
          <motion.div
            ref={containerRef}
            onMouseMove={handleMove}
            onMouseLeave={reset}
            style={{ rotateX, rotateY }}
            className="relative perspective-1000"
          >
            <div className="absolute -inset-8 bg-white/5 blur-3xl rounded-3xl" />

            <div className="relative rounded-3xl overflow-hidden border border-white/10 backdrop-blur-xl">
              <img
                src={featuredEvent.imageUrl}
                alt="Synergy"
                className="w-full h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            </div>
          </motion.div>

        </div>
      </motion.section>

      {/* SCROLL STORY SECTION */}
      <section className="py-40 relative z-10 border-t border-white/5">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="text-5xl font-bold tracking-tight"
          >
            Beyond Events.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="text-gray-500 mt-8 text-lg max-w-3xl mx-auto"
          >
            A platform engineered for innovation, leadership and execution.
            Designed with precision. Delivered with intent.
          </motion.p>

        </div>

      </section>

     {/* ================= CINEMATIC HORIZONTAL UPCOMING ================= */}
<section className="relative border-t border-white/5 py-32 overflow-hidden">

  {/* Section Header */}
  <div className="max-w-7xl mx-auto px-6 mb-20">
    <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
      Upcoming Sessions
    </h2>
  </div>

  {/* Horizontal Scroll Wrapper */}
  <div className="relative">

    <div className="flex gap-12 px-6 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth">

      {upcomingEvents.map((event, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="snap-center flex-shrink-0 w-[85vw] md:w-[60vw] relative group"
        >

          {/* Ambient Glow */}
          <div className="absolute -inset-10 bg-white/5 blur-3xl opacity-0 group-hover:opacity-100 transition duration-700" />

          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-xl transition-all duration-700 group-hover:border-white/30">

            {/* Image */}
            <motion.img
              src={event.imageUrl}
              alt={event.title}
              className="w-full h-[520px] object-cover opacity-70 group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
            />

            {/* Cinematic Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

            {/* Hover Detail Overlay */}
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-center px-12">

              <h3 className="text-3xl font-semibold mb-6">
                {event.title}
              </h3>

              <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
                {event.description}
              </p>

              <div className="flex gap-6">
                <a
                  href={event.registerLink}
                  className="px-8 py-3 text-xs tracking-[3px] uppercase border border-white/20 rounded-full hover:border-white hover:bg-white/5 transition-all duration-300"
                >
                  Register
                </a>

                <button className="text-xs tracking-[3px] uppercase text-gray-400 hover:text-white transition">
                  Learn More →
                </button>
              </div>

            </div>

            {/* Default Visible Info */}
            <div className="absolute bottom-12 left-12 group-hover:opacity-0 transition duration-500">
              <h3 className="text-3xl font-semibold">
                {event.title}
              </h3>
              <p className="text-gray-400 mt-4 text-sm">
                {event.date} • {event.location}
              </p>
            </div>

          </div>

        </motion.div>
      ))}

    </div>

  </div>

  {/* Scroll Hint */}
  <div className="absolute bottom-8 right-12 text-xs tracking-[4px] text-gray-500 uppercase">
    Scroll →
  </div>

  {/* Hide Scrollbar */}
  <style>
    {`
      .no-scrollbar::-webkit-scrollbar {
        display: none;
      }
      .no-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
    `}
  </style>

</section>


      {/* Film Grain Overlay */}
      <div className="pointer-events-none fixed inset-0 opacity-[0.03] mix-blend-overlay">
        <div className="w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <style>
        {`
        .perspective-1000 {
          perspective: 1000px;
        }
        `}
      </style>

    </div>
  );
}
