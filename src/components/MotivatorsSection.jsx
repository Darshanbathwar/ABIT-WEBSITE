import React from 'react';
import sunil from '../assets/sunil.png';
import ankush from '../assets/ankush.png';
import sanjay from '../assets/sanjay.png';

// Data for the mentors
const mentorsData = [
  {
    name: 'Dr. Sanjay Bokade',
    title: 'Principal',
    quote: 'Leading with vision to empower students for a bright future in technology.',
    imageUrl: sanjay,
    accentColor: '#3B82F6',
  },
  {
    name: 'Dr. Sunil Wankhade',
    title: 'Head of Department',
    quote: 'Fostering an environment of continuous learning and technical excellence.',
    imageUrl: sunil,
    accentColor: '#3B82F6',
  },
  {
    name: 'Prof. Ankush Hutke',
    title: 'ABIT Convenor',
    quote: 'Guiding the next generation of innovators is our passion and privilege.',
    imageUrl: ankush,
    accentColor: '#3B82F6',
  },
];

const ExecutiveMentorCard = ({ name, title, quote, imageUrl, accentColor, index }) => (
  <div 
    className="group relative"
    style={{
      animation: `slideIn 0.8s ease-out ${index * 0.15}s both`
    }}
  >
    {/* Main Card */}
    <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:border-white/30 hover:shadow-2xl">
      
      {/* Top colored accent bar */}
      <div 
        className="absolute top-0 left-0 right-0 h-1"
        style={{ 
          background: `linear-gradient(90deg, ${accentColor}, transparent)` 
        }}
      />

      {/* Content */}
      <div className="p-8">
        
        {/* Image and Info Row */}
        <div className="flex items-start gap-6 mb-6">
          
          {/* Profile Image */}
          <div className="relative flex-shrink-0">
            <div 
              className="absolute -inset-2 rounded-2xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"
              style={{ backgroundColor: accentColor }}
            />
            <div 
              className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all duration-500 group-hover:scale-105"
              style={{ borderColor: accentColor }}
            >
              <img
                src={imageUrl}
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Status indicator */}
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900 animate-pulse" />
          </div>

          {/* Text Info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-2xl font-bold text-white mb-2 truncate">
              {name}
            </h3>
            <div 
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
              style={{ 
                backgroundColor: `${accentColor}20`,
                color: accentColor,
                border: `1px solid ${accentColor}40`
              }}
            >
              {title}
            </div>
          </div>
        </div>

        {/* Quote Section */}
        <div className="relative">
          {/* Quote icon */}
          <svg 
            className="absolute -top-2 -left-2 w-8 h-8 opacity-20"
            style={{ color: accentColor }}
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          
          <blockquote className="pl-6 text-gray-300 italic leading-relaxed text-sm group-hover:text-white transition-colors duration-300">
            {quote}
          </blockquote>
        </div>

        {/* Bottom stats/info
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/10">
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span>Mentor</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-gray-600" />
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Verified</span>
            </div>
          </div>
          
          <button 
            className="group/btn flex items-center gap-2 text-xs font-semibold transition-colors duration-300"
            style={{ color: accentColor }}
          >
            View Profile
            <svg className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button> *
        </div> */}
      </div>

      {/* Hover gradient overlay */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"
        style={{ 
          background: `radial-gradient(circle at bottom right, ${accentColor}, transparent)` 
        }}
      />
    </div>
  </div>
);

function MentorsSection() {
  return (
    <section className="relative py-20 px-4 overflow-hidden">
      
      <div className="relative max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            
            {/* Left side */}
            <div>
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-white/10 rounded-full text-sm font-semibold tracking-wider uppercase text-gray-300 mb-4">
                Leadership
              </span>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
                Our Mentors
              </h2>
              <p className="text-lg text-gray-400 max-w-2xl">
                Experienced professionals guiding students toward excellence and innovation
              </p>
            </div>

            {/* Right side - Stats */}
            <div className="flex gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-1">
                  03
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">
                  Mentors
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-1">
                  20+
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">
                  Years Exp
                </div>
              </div>
            </div>
          </div>

          {/* Separator line */}
          <div className="mt-8 h-px bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-30" />
        </div>

        {/* Mentors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentorsData.map((mentor, index) => (
            <ExecutiveMentorCard
              key={index}
              index={index}
              name={mentor.name}
              title={mentor.title}
              quote={mentor.quote}
              imageUrl={mentor.imageUrl}
              accentColor={mentor.accentColor}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}

export default MentorsSection;