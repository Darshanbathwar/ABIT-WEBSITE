import React from "react";
import { motion } from "framer-motion";
import ankush from "../assets/ankush.png";
import sunil from "../assets/sunil.png"

/* ===============================
   DATA
================================= */

const headOfDepartment = {
  name: "Dr. Sunil B. Wankhade",
  title: "Professor & Head of Department",
  imageUrl:
    sunil,
};

const convenor = {
  name: "Prof. Ankush G. Hutke",
  title: "Convener & Asst. Professor",
  imageUrl:
    ankush,
};

const faculty = [
  { name: "Dr. Swati Narwane", title: "Associate Professor", imageUrl: "https://placehold.co/300x350" },
  { name: "Prof. Abhay E. Patil", title: "Asst. Professor", imageUrl: "https://placehold.co/300x350" },
  { name: "Prof. Rahul Jiwane", title: "Asst. Professor", imageUrl: "https://placehold.co/300x350" },
  { name: "Prof. Mrunalinee Soliv", title: "Asst. Professor", imageUrl: "https://placehold.co/300x350" },
  { name: "Prof. Snehal Bhure", title: "Asst. Professor", imageUrl: "https://placehold.co/300x350" },
  { name: "Prof. Pranoti Nage", title: "Asst. Professor", imageUrl: "https://placehold.co/300x350" },
  { name: "Prof. Renuka Nagpure", title: "Asst. Professor", imageUrl: "https://placehold.co/300x350" },
  { name: "Prof. Kiran Babar", title: "Asst. Professor", imageUrl: "https://placehold.co/300x350" },
];

const staff = [
  { name: "Santosh Sir", title: "Technical Staff", imageUrl: "https://placehold.co/300x350" },
  { name: "Omkar Sir", title: "Technical Staff", imageUrl: "https://placehold.co/300x350" },
];

/* ===============================
   COMPONENT
================================= */

export default function FacultyPage() {
  return (
    <div className="relative bg-gray-950 text-white min-h-screen overflow-hidden">

      {/* Ambient Glow */}
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white/5 blur-[200px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28">

        {/* ================= PAGE HEADER ================= */}
        <header className="text-center mb-24">
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">
            Faculty & Leadership
          </h1>
          <p className="text-gray-400 mt-6 text-lg">
            Academic excellence driven by experience, mentorship and innovation.
          </p>
        </header>

        {/* ================= HOD + CONVENOR SPOTLIGHT ================= */}
        <section className="grid lg:grid-cols-2 gap-20 mb-40">

          {[headOfDepartment, convenor].map((person, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-8 bg-white/5 blur-3xl rounded-3xl" />

              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-xl">

                <img
                  src={person.imageUrl}
                  alt={person.name}
                  className="w-full h-[520px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                <div className="absolute bottom-10 left-10">
                  <p className="uppercase text-xs tracking-[4px] text-gray-400 mb-3">
                    {person === headOfDepartment ? "Head of Department" : "Convenor"}
                  </p>
                  <h2 className="text-2xl font-semibold">
                    {person.name}
                  </h2>
                  <p className="text-gray-400 mt-2 text-sm">
                    {person.title}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}

        </section>

        {/* ================= FACULTY STRUCTURE ================= */}
        <section className="mb-32">

          <h2 className="text-3xl font-semibold text-center mb-16 tracking-tight">
            Faculty Members
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">

            {faculty.map((person, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-xl">

                  <img
                    src={person.imageUrl}
                    alt={person.name}
                    className="w-full h-[320px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-lg font-medium">
                      {person.name}
                    </h3>
                    <p className="text-gray-400 text-sm mt-1">
                      {person.title}
                    </p>
                  </div>

                </div>
              </motion.div>
            ))}

          </div>
        </section>

        {/* ================= STAFF ================= */}
        <section>

          <h2 className="text-3xl font-semibold text-center mb-16 tracking-tight">
            Technical Staff
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12 justify-center">

            {staff.map((person, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-xl">

                  <img
                    src={person.imageUrl}
                    alt={person.name}
                    className="w-full h-[320px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-lg font-medium">
                      {person.name}
                    </h3>
                    <p className="text-gray-400 text-sm mt-1">
                      {person.title}
                    </p>
                  </div>

                </div>
              </motion.div>
            ))}

          </div>

        </section>

      </div>
    </div>
  );
}
