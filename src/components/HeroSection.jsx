import React, { useEffect, useState } from 'react';
import banner from "../assets/banner.png";
import { useNavigate } from 'react-router-dom';

function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
    const navigate = useNavigate();

  useEffect(() => {
    // Trigger animation on mount
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center pt-20 pb-12 px-4 md:px-8">
      
      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* LEFT SIDE - Text Content */}
        <div 
          className={`flex flex-col space-y-8 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-white">
            Empowering IT
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
              Students
            </span>
            <br />
            to Reach Their
            <br />
            <span className="relative inline-block">
              Potential
              <svg 
                className="absolute -bottom-2 left-0 w-full" 
                height="12" 
                viewBox="0 0 300 12" 
                fill="none"
              >
                <path 
                  d="M2 10C100 2 200 2 298 10" 
                  stroke="url(#gradient)" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="50%" stopColor="#a78bfa" />
                    <stop offset="100%" stopColor="#f472b6" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl">
            ABIT is a dynamic departmental committee that provides a platform
            for IT students to develop{' '}
            <span className="text-white font-semibold">technical and soft skills</span>,
            enabling them to excel in their chosen fields.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button  onClick={() => navigate("/events/archive")}
            className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold text-white text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50">
              <span className="relative z-10">Explore Events</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            
            <button className="group px-8 py-4 border-2 border-white/20 rounded-full font-semibold text-white text-lg backdrop-blur-sm transition-all duration-300 hover:border-purple-400 hover:bg-white/5 hover:scale-105">
              Join Our Team
              <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-2">→</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">500+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">50+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Events</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">5+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Years</div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Image/Visual */}
        <div 
          className={`relative transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Decorative Elements */}
          <div className="absolute -top-4 -right-4 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse delay-700" />
          
          {/* Main Image Container */}
          <div className="relative z-10 group">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
            
            {/* Image Card */}
            <div className="relative bg-black/40 backdrop-blur-sm border border-white/10 rounded-3xl p-6 md:p-8 overflow-hidden transition-all duration-500 group-hover:border-purple-500/50">
              {/* Grid Pattern Overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="w-full h-full" style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                                   linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                  backgroundSize: '20px 20px'
                }} />
              </div>
              
              {/* Actual Image */}
              <img 
                src={banner} 
                alt="ABIT Logo" 
                className="relative z-10 w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Floating Icons/Particles (Optional decorative elements) */}
              <div className="absolute top-10 right-10 w-16 h-16 border-2 border-purple-400/30 rounded-full animate-spin-slow" />
              <div className="absolute bottom-10 left-10 w-12 h-12 border-2 border-blue-400/30 rounded-lg animate-bounce-slow" />
            </div>
          </div>

          {/* Floating Card - Optional Feature Highlight */}
          <div className="absolute -bottom-8 -left-8 bg-gradient-to-br from-purple-500/90 to-blue-600/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/20 max-w-xs hidden lg:block animate-float">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <div className="text-white font-bold text-lg">Innovation First</div>
                <div className="text-white/70 text-sm">Cutting-edge tech solutions</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-gray-400 uppercase tracking-widest">Scroll Down</span>
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

export default HeroSection;