import React from "react";
import { motion } from "framer-motion";

export default function TeamDisplay({ teamMembers }) {
  const president = teamMembers.find(member => member.featured);
  const others = teamMembers.filter(member => !member.featured);

  return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

      {/* ================= PRESIDENT (LEFT BIG) ================= */}
      {president && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="lg:col-span-3"
        >
          <div className="relative bg-black/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:border-white/30">

            {/* Big Profile Image */}
            <div className="relative w-35 h-35 mx-auto rounded-full overflow-hidden border-4 border-blue-500/60 shadow-lg shadow-blue-500/20">
              <img
                src={president.imageUrl}
                alt={president.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>

            {/* Name + Role */}
            <div className="mt-8 text-center">
              <h3 className="text-2xl font-bold text-white">
                {president.name}
              </h3>
              <p className="text-sm text-blue-400 uppercase tracking-widest mt-2">
                {president.role}
              </p>
            </div>

          </div>
        </motion.div>
      )}

      {/* ================= OTHER MEMBERS (RIGHT GRID) ================= */}
      <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {others.map((member, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative"
          >

            <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 overflow-hidden transition-all duration-500 hover:border-white/30 hover:scale-[1.03]">

              {/* Profile Image */}
              <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden border-4 border-white/20">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Name + Role */}
              <div className="mt-6 text-center">
                <h3 className="text-lg font-semibold text-white">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-400 uppercase tracking-wide mt-1">
                  {member.role}
                </p>
              </div>

            </div>

          </motion.div>
        ))}
      </div>

    </div>
  );
}
