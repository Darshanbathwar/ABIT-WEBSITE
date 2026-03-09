import React from 'react';
import uptiq from '../assets/sponsor25/uptiq.jpg';
import hactify from '../assets/sponsor25/hactify.jfif';
import devfolio from '../assets/sponsor25/devfolio.png';
import techbairn from '../assets/sponsor25/techbairn.png';
import imperial from '../assets/sponsor25/imperial.jfif';
import leverage from '../assets/sponsor25/leverage.png';
import dominos from '../assets/sponsor25/dominos.png';
import belgian from '../assets/sponsor25/belgian.jfif';

const SponsorsSection = () => {
  const sponsors = [
    { name: 'Uptiq', logo: uptiq },
    { name: 'Hactify', logo: hactify },
    { name: 'Devfolio', logo: devfolio },
    { name: 'Techbairn', logo: techbairn },
    { name: 'Imperial', logo: imperial },
    { name: 'Leverage Edu', logo: leverage },
    { name: 'Domino`s Pizza', logo: dominos },
    { name: 'Belgian Waffle', logo: belgian },
    
  ];

  return (
    <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-b from-transparent via-black/50 to-transparent">
      
      <div className="relative max-w-7xl mx-auto">
        
         {/* Section Header */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            
            {/* Left side */}
            <div>
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-white/10 rounded-full text-sm font-semibold tracking-wider uppercase text-gray-300 mb-4">
                Sponsors
              </span>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
                Our Partners
              </h2>
              <p className="text-lg text-gray-400 max-w-2xl">
                Supporting innovation and excellence in technology education
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2">
            <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-blue-400 rounded-full" />
            <span className="text-sm text-gray-500 font-mono">ABIT</span>
          </div>
          </div>

          {/* Separator line */}
          <div className="mt-8 h-px bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-30" />
        </div>

        {/* Double Row Scrolling */}
        <div className="space-y-8">
          
          {/* First Row - Scroll Left to Right */}
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
            
            <div className="overflow-hidden">
              <div className="flex gap-4 animate-scroll-right">
                {[...sponsors, ...sponsors, ...sponsors, ...sponsors].map((sponsor, index) => (
                  <div
                    key={index}
                   className="group relative flex-shrink-0 w-64 h-40 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex items-center justify-center overflow-hidden transition-all duration-500 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/20">
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-600/0 group-hover:from-blue-500/10 group-hover:to-purple-600/10 transition-all duration-500" />
                    
                    <img
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className="relative z-10 max-w-full max-h-full object-contain filter brightness-90 group-hover:brightness-100 transition-all duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Second Row - Scroll Right to Left
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
            
            <div className="overflow-hidden">
              <div className="flex gap-6 animate-scroll-left">
                {[...sponsors, ...sponsors, ...sponsors, ...sponsors].map((sponsor, index) => (
                  <div
                    key={index}
                    className="group relative flex-shrink-0 w-56 h-32 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex items-center justify-center overflow-hidden transition-all duration-500 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/20"
                  >
                    {/* Glow effect on hover 
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-blue-600/0 group-hover:from-purple-500/10 group-hover:to-blue-600/10 transition-all duration-500" />
                    
                    <img
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className="relative z-10 max-w-full max-h-full object-contain filter brightness-90 group-hover:brightness-100 transition-all duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div> */}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6">
            Interested in partnering with us?
          </p>
          <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50">
            <span className="relative z-10 flex items-center gap-2">
              Become a Sponsor
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </div>

      {/* CSS for bidirectional infinite scroll */}
      <style jsx>{`
        @keyframes scroll-right {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }


        .animate-scroll-right {
          animation: scroll-right 40s linear infinite;
          display: flex;
          width: max-content;
        }


        .animate-scroll-right:hover,
        .animate-scroll-left:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default SponsorsSection;