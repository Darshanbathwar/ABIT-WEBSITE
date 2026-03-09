import React from "react";
import darshan from '../assets/core25/darshan.jpg';
import krishna from '../assets/core25/krishna.jpg';
import sarthaki from '../assets/core25/sarthaki.jpg';
import divyang from '../assets/core25/divyang.jpg';
import yash from '../assets/core25/yash.jpg'

function CoreTeam() {
  const items = [
    {
      image: darshan,
      title: "Darshan Rane",
      subtitle: "President",
      borderColor: "#3B82F6",
      gradient: "linear-gradient(145deg, #3B82F6, #000)",
    },
     {
      image: krishna,
      title: "Krishna Sharma",
      subtitle: "Managing Director",
      borderColor: "#3B82F6",
      gradient: "linear-gradient(145deg, #3B82F6, #000)",
    },
    {
      image: sarthaki,
      title: "Sarthaki Jadhav",
      subtitle: "General Secretary",
      borderColor: "#3B82F6",
      gradient: "linear-gradient(145deg, #3B82F6, #000)",
    },
    {
      image: divyang,
      title: "Divyang Pawar",
      subtitle: "Treasurer",
      borderColor: "#3B82F6",
      gradient: "linear-gradient(145deg, #3B82F6, #000)",
    },
    {
      image: yash,
      title: "Yash Todankar",
      subtitle: "Vice President",
      borderColor: "#3B82F6",
      gradient: "linear-gradient(145deg, #3B82F6, #000)",
    },
  ];

  return (
    <div className="coreteam w-screen flex flex-col mt-20">
      
      {/* ========== HORIZONTAL TEAM GRID DESIGN ========== */}
      <div className="w-full px-4 md:px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          
          {/* Minimalist Header */}
          <div className="flex items-center justify-between mb-12 pb-6 border-b border-white/10">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-2">
                Core Team
              </h2>
              <p className="text-gray-400">
                Leadership · Innovation · Excellence
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
              <span className="text-sm text-gray-500 font-mono">2024-25</span>
            </div>
          </div>

          {/* Sleek Team Container */}
          <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-xl">
            
            {/* Subtle top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />
            
            {/* Horizontal Team Cards Area */}
            <div className="p-8 md:p-12">
              
              {/* Horizontal Grid - 4x1 Layout */}
        {/* President Section */}
<div className="grid md:grid-cols-2 gap-8 mb-10 items-center">


  {/* President Image Card (same style logic) */}
{/* President Image Card */}
<div className="group relative">

  <div className="relative bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden h-[360px]">

    {/* Portrait Image */}
    <img
      src={items[0].image}
      alt={items[0].title}
      className="absolute inset-0 w-full h-full object-cover"
    />

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

    {/* Fixed Name Overlay */}
    <div className="absolute bottom-6 left-6 z-10">
      <h3 className="text-xl text-white tracking-wide">
        {items[0].title}
      </h3>
      <p className="text-l font-semibold uppercase tracking-widest text-gray-300 mt-1">
        {items[0].subtitle}
      </p>
    </div>

  </div>

</div>


  {/* President Message */}
  <div>
    <h3 className="text-2xl font-semibold text-white mb-4">
      President’s Desk
    </h3>

    <p className="text-gray-300 text-sm leading-relaxed">
      ABIT has always been built on the belief that ideas gain value only through execution.
      Over the years, we’ve grown into a committee known for an IT-first mindset,
      thoughtful planning, and the ability to deliver events of any scale with consistency and purpose.
      <br /><br />
      Driven entirely by students, ABIT focuses on creating experiences beyond routine activities —
      legacy flagship events, meaningful collaborations, and initiatives that genuinely contribute to student growth.
      <br /><br />
      As we move forward, our vision is to strengthen this legacy, deepen industry connections,
      and continue raising the standard of student-led initiatives.
      <br /><br />
      <span className="text-white font-medium">— Mr. Darshan Rane</span>
    </p>
  </div>

</div>


{/* Remaining 4 Members (UNCHANGED UI) */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">

  {items.slice(1).map((member, index) => (
    <div key={index} className="group relative">
      <div className="relative bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6 overflow-hidden transition-all duration-500 hover:border-white/30 hover:bg-black/60 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">

        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
          style={{ background: member.gradient }}
        />

        <div className="relative z-10 flex flex-col items-center text-center space-y-4">

          <div className="relative">
            <div
              className="absolute -inset-2 rounded-full blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-500"
              style={{ backgroundColor: member.borderColor }}
            />

            <div
              className="relative w-32 h-32 rounded-full overflow-hidden border-4 transition-all duration-500"
              style={{ borderColor: member.borderColor }}
            >
              <img
                src={member.image}
                alt={member.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>

          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-500 transition-all duration-300">
              {member.title}
            </h3>
            <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">
              {member.subtitle}
            </p>
          </div>

          <div
            className="w-16 h-1 rounded-full transition-all duration-500"
            style={{ backgroundColor: member.borderColor }}
          />
        </div>

        <div
          className="absolute bottom-0 right-0 w-20 h-20 opacity-20 group-hover:opacity-40 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at bottom right, ${member.borderColor}, transparent)`
          }}
        />
      </div>
    </div>
  ))}

</div>

            </div>

            {/* Bottom Info Strip */}
            <div className="border-t border-white/5 bg-black/20 px-8 py-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    <span className="text-sm text-gray-400">4 Members</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-400" />
                    <span className="text-sm text-gray-400">Executive Board</span>
                  </div>
                </div>
                <button className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-300">
                  View All Members
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
      {/* ========== END HORIZONTAL TEAM GRID ========== */}

      {/* Original About Section - UNCHANGED */}
      <div className="relative p-3 z-10 grid md:grid-cols-2 gap-2 items-center md:py-10 md:px-20 m-auto">
        
        <div className="absolute inset-0 z-0 w-full h-full opacity-90">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="lines" patternUnits="userSpaceOnUse" width="100" height="100">
                <path d="M-50 50 L50 0 L150 50" stroke="rgba(100, 116, 139, 0.4)" strokeWidth="1" fill="none" />
                <path d="M0 100 L100 0" stroke="rgba(100, 116, 139, 0.2)" strokeWidth="1" fill="none" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#lines)" />
          </svg>
        </div>

        <div className="flex flex-col">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-400">
            Unleashing the Potential of Budding Technocrats
          </h1>
          <p className="text-lg text-gray-300 max-w-lg">
            ABIT (Association of Budding Information Technocrats) is dedicated to providing a platform for students to develop and enhance their technical and soft skills.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex sm:flex-col-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold mb-2 text-white">Our mission</h2>
              <p className="text-gray-400">
                To be a catalyst for growth and innovation in the IT industry.
              </p>
              <button className="mt-6 bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300">
                Explore Us
              </button>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-2 text-white">Our Values</h2>
              <p className="text-gray-400">
                Integrity, Excellence, Collaboration and Continuous Learning.
              </p>
              <button className="bg-black/20 border mt-6 border-white/20 hover:bg-white/10 text-white font-semibold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300">
                Our mentors
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoreTeam;