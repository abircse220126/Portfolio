import React from "react";
import {
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#050b1f] text-gray-300 py-12 relative overflow-hidden">
      {/* Optional subtle glow */}
      <div className="absolute inset-0 bg-blue-500/5 blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Name / Role */}
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold text-white">Abir Hossen</h3>
          <p className="text-gray-400 mt-1 text-sm">
            Web Developer 
          </p>
        </div>

        {/* Contact Info with Icons */}
        <div className="flex flex-col items-center md:items-end gap-3 w-64">
          <div className="flex items-center gap-3 w-full">
            <FaEnvelope className="text-blue-400 text-xl flex-shrink-0" />
            <a
              href="mailto:abirhossen4352@gmail.com"
              className="hover:underline truncate"
            >
              abirhossen4352@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-3 w-full">
            <FaPhone className="text-green-400 text-xl flex-shrink-0" />
            <a href="tel:+880123456789" className="hover:underline truncate">
              +8801708954352
            </a>
          </div>
          <div className="flex items-center gap-3 w-full">
            <FaWhatsapp className="text-green-500 text-xl flex-shrink-0" />
            <a
              href="https://wa.me/880123456789"
              target="_blank"
              rel="noreferrer"
              className="hover:underline truncate"
            >
              +8801708954352
            </a>
          </div>
        </div>

        {/* Social Media Logos (official) */}
        <div className="flex gap-4 mt-4 md:mt-0">
          <a
            href="https://www.facebook.com/Abir.cse.pust"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
              alt="Facebook"
              className="w-6 h-6 hover:opacity-80 transition"
            />
          </a>
          <a href="https://www.linkedin.com/in/abir-hossen-3534813a2/" target="_blank" rel="noreferrer">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png"
              alt="LinkedIn"
              className="w-6 h-6 hover:opacity-80 transition"
            />
          </a>
          <a href="https://github.com/abircse220126" target="_blank" rel="noreferrer">
            <img
              src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
              alt="GitHub"
              className="w-6 h-6 hover:opacity-80 transition"
            />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Abir Hossen. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
