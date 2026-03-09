import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import logo_name from "../assets/logo_name.png";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isEventsActive = location.pathname.startsWith("/events");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Our Team", path: "/ourteam" },
      {
    name: "Events",
    dropdown: [
      { name: "Upcoming Events", path: "/events/upcoming" },
      { name: "Event Archive", path: "/events/archive" },
    ],
  },

    { name: "Faculty", path: "/faculty" },
  ];

  return (
    <header
      className={`sticky top-0 left-0 w-full z-50 transition-all duration-500 ease-out ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl shadow-lg shadow-black/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px:10 lg:px-6">
        
        {/* LEFT — Logo with hover effect */}
        <NavLink 
          to="/" 
          className="flex items-center gap-3 group transition-transform duration-100 hover:scale-105"
        >
          <img 
            src={logo} 
            alt="ABIT Symbol" 
            className={`transition-all duration-500 ${
              scrolled ? "h-6 w-auto" : "h-6 w-auto"
            }`}
          />
          <img
            src={logo_name}
            alt="ABIT Name"
            className={`hidden sm:block transition-all duration-500 ${
              scrolled ? "h-8 w-auto" : "h-11 w-auto"
            }`}
          />
        </NavLink>

        {/* CENTER — Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10 lg:gap-14">
            {navLinks.map((link, index) => {

    // Dropdown Case
    if (link.dropdown) {

      const isEventsActive = location.pathname.startsWith("/events");

      return (
        <div key={index} className="relative group py-2">

        <span
  className={`text-[14px] lg:text-[15px] tracking-wider font-semibold uppercase transition-all duration-300 cursor-pointer ${
    isEventsActive
      ? "text-white"
      : "text-gray-300/90 group-hover:text-white"
  }`}
>
  {link.name}
</span>


          {/* Underline */}
          <span
  className={`absolute left-0 -bottom-1 h-[2px] bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 ${
    isEventsActive
      ? "w-full"
      : "w-0 group-hover:w-full"
  }`}
/>

          {/* Dropdown Menu */}
           <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-56">
  <div className="bg-black/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">

            {link.dropdown.map((item, i) => (
              <NavLink
                key={i}
                to={item.path}
                className={({ isActive }) =>
                  `block px-6 py-3 text-sm tracking-wide transition-all duration-300 ${
                    isActive
                      ? "text-white bg-white/10"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

          </div>
          </div>
        </div>
      );
    }

    // Normal Link Case
    return (
      <NavLink key={index} to={link.path}>
        {({ isActive }) => (
          <div className="relative group py-2">
            <span
              className={`text-[14px] lg:text-[15px] tracking-wider font-semibold uppercase transition-all duration-300 ${
                isActive
                  ? "text-white"
                  : "text-gray-300/90 group-hover:text-white"
              }`}
            >
              {link.name}
            </span>

            <span
              className={`absolute left-0 -bottom-1 h-[2px] bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 ${
                isActive
                  ? "w-full"
                  : "w-0 group-hover:w-full"
              }`}
            />
          </div>
        )}
      </NavLink>
    );
  })}
  <div className="hidden md:flex items-center">
  <NavLink to="/synergy" className="synergy-glitch">
    Synergy 3.0
  </NavLink>

  <style>
    {`
    .synergy-glitch {
      position: relative;
      padding: 10px 32px;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: white;
      background: transparent;
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 9999px;
      cursor: pointer;
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .synergy-glitch::after {
      content: "Synergy 3.0";
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      clip-path: inset(50% 50% 50% 50%);
    }

    .synergy-glitch:hover {
      border-color: #3b82f6;
      box-shadow: 0 0 15px rgba(59,130,246,0.5);
    }

    .synergy-glitch:hover::after {
      animation: glitch-effect 0.8s steps(2,end);
      text-shadow: 
        -3px -3px 0px #3b82f6,
         3px  3px 0px #60a5fa;
    }

    @keyframes glitch-effect {
      0% {
        clip-path: inset(50% 50% 50% 50%);
        transform: translate(0,-5px);
      }
      20% {
        clip-path: inset(20% 0 60% 0);
        transform: translate(-5px,5px);
      }
      40% {
        clip-path: inset(40% 0 30% 0);
        transform: translate(5px,-5px);
      }
      60% {
        clip-path: inset(10% 0 70% 0);
        transform: translate(-5px,5px);
      }
      80% {
        clip-path: inset(30% 0 40% 0);
        transform: translate(5px,-5px);
      }
      100% {
        clip-path: inset(50% 50% 50% 50%);
        transform: translate(0);
      }
    }
    `}
  </style>
</div>


        </nav>

        {/* RIGHT — Mobile Toggle (Hamburger) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative w-8 h-6 flex flex-col justify-between items-end group"
          aria-label="Toggle menu"
        >
          <span
            className={`w-full h-[2px] bg-white rounded-full transition-all duration-300 origin-right ${
              isOpen ? "rotate-[-45deg] w-full" : ""
            }`}
          />
          <span
            className={`h-[2px] bg-white rounded-full transition-all duration-300 ${
              isOpen ? "w-0 opacity-0" : "w-6 opacity-100"
            }`}
          />
          <span
            className={`w-full h-[2px] bg-white rounded-full transition-all duration-300 origin-right ${
              isOpen ? "rotate-[45deg] w-full" : ""
            }`}
          />
        </button>
      </div>

      {/* MOBILE MENU — Slide down animation */}
      <div
        className={`md:hidden transition-all duration-500 ease-out ${
          isOpen 
            ? "max-h-[500px] opacity-100 translate-y-0" 
            : "max-h-0 opacity-0 -translate-y-4"
        } bg-black/95 backdrop-blur-xl border-t border-white/10 overflow-hidden`}
      >
        <div className="flex flex-col items-center py-8 space-y-6">
          {navLinks.map((link, index) => {

  if (link.dropdown) {
    return (
      <div key={index} className="flex flex-col items-center space-y-4">

        <span className="text-lg tracking-widest font-semibold uppercase text-gray-400">
          {link.name}
        </span>

        {link.dropdown.map((item, i) => (
          <NavLink
            key={i}
            to={item.path}
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `text-base transition-all duration-300 ${
                isActive
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}

      </div>
    );
  }

  return (
    <NavLink
      key={index}
      to={link.path}
      onClick={() => setIsOpen(false)}
      className={({ isActive }) =>
        `text-lg tracking-widest font-semibold uppercase transition-all duration-300 ${
          isActive
            ? "text-white"
            : "text-gray-300 hover:text-white"
        }`
      }
    >
      {link.name}
    </NavLink>
  );
})}

        </div>
      </div>

      {/* Keyframes for mobile menu items */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <style>
{`
@keyframes soft-pulse {
  0%,100% { box-shadow: 0 0 0px rgba(59,130,246,0.2); }
  50% { box-shadow: 0 0 15px rgba(59,130,246,0.35); }
}

.animate-soft-pulse {
  animation: soft-pulse 3s ease-in-out infinite;
}
`}
</style>

    </header>
  );
}

export default Navbar;