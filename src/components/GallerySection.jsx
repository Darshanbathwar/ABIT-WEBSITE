import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const cards = [
  {
    url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1800&auto=format&fit=crop",
    title: "Hackathon 2024",
  },
  {
    url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1800&auto=format&fit=crop",
    title: "Tech Workshop",
  },
  {
    url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1800&auto=format&fit=crop",
    title: "Coding Sprint",
  },
  {
    url: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1800&auto=format&fit=crop",
    title: "Innovation Meet",
  },
];

export default function GallerySection() {
  const containerRef = useRef(null);

  // Mouse tilt motion
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [8, -8]);
  const rotateY = useTransform(x, [-100, 100], [-8, 8]);

  const smoothRotateX = useSpring(rotateX, { stiffness: 120, damping: 20 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[80vh] bg-black overflow-hidden perspective-1000"
    >

      {/* Giant Animated Background Text */}
    <h1
  style={{ rotateX: smoothRotateX, rotateY: smoothRotateY }}
  className="absolute inset-0 z-50 flex items-center justify-center text-[10vw] font-bold tracking-tight text-transparent stroke-text select-none pointer-events-none uppercase"
>

        ABIT MasterClass
      </h1>

      {/* Horizontal Scroll */}
      <div className="flex h-full overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth cursor-grab active:cursor-grabbing">

        {cards.map((card, i) => (
          <motion.div
            key={i}
            style={{ rotateX: smoothRotateX, rotateY: smoothRotateY }}
            className="
              snap-center
              flex-shrink-0
              w-[85vw]
              md:w-[55vw]
              h-full
              relative
              transition-transform duration-700
            "
          >

            {/* Image */}
            <motion.img
              src={card.url}
              alt={card.title}
              loading="lazy"
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            />

            {/* Cinematic Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />

            {/* Title */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="absolute bottom-12 left-12 text-white"
            >
              <h2 className="text-4xl md:text-6xl font-semibold tracking-wide">
                {card.title}
              </h2>
            </motion.div>

          </motion.div>
        ))}

      </div>

      {/* Drag Indicator */}
      <div className="absolute bottom-6 right-10 text-white/40 text-sm tracking-widest uppercase">
        Drag →
      </div>

      <style>
        {`
        .stroke-text {
  -webkit-text-stroke: 2px rgba(255,255,255,0.8);
}

        .perspective-1000 {
          perspective: 1000px;
        }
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
  );
}
