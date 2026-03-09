import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import banner from "../assets/banner.png";

const Footer = () => {
  const socialLinks = [
    { icon: <FaFacebookF />, label: "Facebook", href: "#" },
    { icon: <FaInstagram />, label: "Instagram", href: "#" },
    { icon: <FaLinkedinIn />, label: "LinkedIn", href: "#" },
  ];

  const LinkSection = ({ title, links }) => (
    <div>
      <h3 className="text-white text-sm font-semibold tracking-widest uppercase mb-6">
        {title}
      </h3>
      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="text-gray-400 hover:text-white transition-all duration-300 text-base"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-24">

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-20">

          {/* LEFT SECTION */}
          <div className="space-y-10">

            <img
              src={banner}
              alt="ABIT Logo"
              className="h-24"
            />

            <p className="text-gray-400 text-base leading-relaxed max-w-lg">
              The Association of Budding Information Technocrats (ABIT) is the
              official IT departmental committee focused on fostering
              innovation, collaboration, technical excellence, and leadership
              among students.
            </p>

            <div className="text-gray-400 text-base leading-relaxed space-y-1">
              <p className="text-white font-medium">Address</p>
              <p>MCT's Rajiv Gandhi Institute Of Technology</p>
              <p>Juhu Versova Link Road, Andheri West</p>
              <p>Mumbai – 400053, Maharashtra, India</p>
            </div>

          </div>

          {/* RIGHT SECTION */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">

            <LinkSection
              title="About ABIT"
              links={[
                { name: "Faculty Members", href: "#" },
                { name: "Core Team", href: "#" },
                { name: "Our Vision", href: "#" },
              ]}
            />

            <LinkSection
              title="Explore"
              links={[
                { name: "Events", href: "#" },
                { name: "Synergy 3.0", href: "#" },
                { name: "Magazine", href: "#" },
              ]}
            />

            <LinkSection
              title="Connect"
              links={[
                { name: "Contact Us", href: "#" },
                { name: "Join ABIT", href: "#" },
                { name: "Collaborations", href: "#" },
              ]}
            />

          </div>

        </div>

        {/* Divider */}
        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">

          <p className="text-gray-500 text-base text-center md:text-left">
            © {new Date().getFullYear()} ABIT RGIT. All rights reserved.
          </p>

          <div className="flex items-center gap-8">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="text-gray-400 hover:text-white transition-all duration-300 text-xl"
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
