"use client";

import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-white/10 bg-[#050b14] py-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Main footer content */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Copyright section */}
          <div className="space-y-2">
            <p className="text-sm text-white/60">
              © {currentYear} Rahil Kunwar.
            </p>
            <p className="text-sm text-white/60">
              All rights reserved.
            </p>
          </div>

          {/* Contact section */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <div className="space-y-1">
              <a 
                href="mailto:rahilkunwar1@gmail.com"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <FaEnvelope className="w-3 h-3" />
                rahilkunwar1@gmail.com
              </a>
              <a 
                href="tel:+977XXXXXXXXX"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <FaPhone className="w-3 h-3" />
                +977 9825165681
              </a>
            </div>
          </div>

          {/* Social links section */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-white">Connect</h3>
            <div className="flex gap-4">
              <a 
                href="https://github.com/rahilkunwar3" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com/in/rahilkunwar3" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a 
                href="mailto:rahilkunwar1@gmail.com"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Email"
              >
                <FaEnvelope className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links section */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <div className="space-y-1">
              <a href="#top" className="block text-sm text-white/60 hover:text-white transition-colors">
                Home
              </a>
              <a href="#skills" className="block text-sm text-white/60 hover:text-white transition-colors">
                Skills
              </a>
              <a href="#projects" className="block text-sm text-white/60 hover:text-white transition-colors">
                Projects
              </a>
              <a href="#contact" className="block text-sm text-white/60 hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 text-center text-xs text-white/40 border-t border-white/5">
          <p>Built with Next.js, Tailwind CSS, and deployed on GitHub Pages</p>
        </div>
      </div>
    </footer>
  );
}