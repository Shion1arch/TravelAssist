import React from "react";

const Footer = ({ onJoinUs, onContact }) => {
  return (
    <footer className="bg-white border-t border-gray-200 py-6 mt-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
        <p>© 2025 TravelAssist. All rights reserved.</p>

        <div className="flex gap-6 mt-3 md:mt-0 items-center">
          <a href="#about" className="hover:text-blue-600">
            About
          </a>

          <button
            type="button"
            onClick={onJoinUs}
            className="hover:text-blue-600"
          >
            Join Us
          </button>

          <button
            type="button"
            onClick={onContact}
            className="hover:text-blue-600"
          >
            Contact Us
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
