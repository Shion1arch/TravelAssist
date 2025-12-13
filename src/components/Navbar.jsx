import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({ onOpenAuth, onOpenContact }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
      <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <motion.div 
          whileHover={{ scale: 1.03 }}
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          TravelAssist
        </motion.div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
          {[
            { label: "Home", href: "#home" },
            { label: "Know Your Guides", href: "#assistants" },
            { label: "Book Now", href: "#book" },
            { label: "Popular Places", href: "#places" },
            { label: "About Us", href: "#about" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative group px-1 text-slate-600 hover:text-slate-900 transition"
            >
              {item.label}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-slate-900 group-hover:w-full transition-all duration-300 rounded-full"></span>
            </a>
          ))}

          {/* Contact Us → Opens Modal */}
          <button
            onClick={onOpenContact}
            className="relative group px-1 text-slate-600 hover:text-slate-900 transition"
          >
            Contact Us
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-slate-900 group-hover:w-full transition-all duration-300 rounded-full"></span>
          </button>
        </nav>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => onOpenAuth("login")}
            className="text-sm font-medium text-slate-700 hover:text-slate-900 transition"
          >
            Login
          </button>
          <button
            onClick={() => onOpenAuth("signup")}
            className="text-sm font-semibold px-4 py-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition shadow-sm"
          >
            Sign Up
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-slate-700"
          onClick={() => setMobileOpen(true)}
        >
          <span className="text-2xl">☰</span>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setMobileOpen(false)}
            />

            {/* Slide-in panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 w-64 h-full bg-white z-50 shadow-xl p-5 flex flex-col gap-6"
            >
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-slate-900">Menu</span>
                <button onClick={() => setMobileOpen(false)}>✕</button>
              </div>

              <div className="flex flex-col gap-5 text-slate-700 text-sm">
                <a href="#home" onClick={() => setMobileOpen(false)}>Home</a>
                <a href="#assistants" onClick={() => setMobileOpen(false)}>Know Your Guides</a>
                <a href="#book" onClick={() => setMobileOpen(false)}>Book Now</a>
                <a href="#places" onClick={() => setMobileOpen(false)}>Popular Places</a>
                <a href="#about" onClick={() => setMobileOpen(false)}>About Us</a>

                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenContact();
                  }}
                  className="text-left"
                >
                  Contact Us
                </button>

                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth("login");
                  }}
                  className="mt-2"
                >
                  Login
                </button>

                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth("signup");
                  }}
                  className="px-4 py-2 mt-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition"
                >
                  Sign Up
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
