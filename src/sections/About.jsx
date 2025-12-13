// src/sections/About.jsx
import React from "react";
import { motion } from "framer-motion";

const info = [
  {
    title: "Why we started",
    text: "Planning trips can be overwhelming. We wanted to make it as simple as texting a local friend who knows every good stay, café and viewpoint.",
  },
  {
    title: "How it works",
    text: "You share your dates and preferences. We match you with a local assistant who builds a plan, helps with bookings and stays in touch during your trip.",
  },
  {
    title: "Our focus",
    text: "We care about safe, slow and meaningful travel. Small stays, verified partners and experiences that respect local communities.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-14 flex justify-center">
      <div className="w-full max-w-5xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">About TravelAssist</h2>
          <p className="text-sm text-slate-600 max-w-2xl mt-2">
            TravelAssist is a travel startup that connects travellers with reliable local assistants in different cities. Instead of juggling dozens of apps, you get one human point of contact who helps plan, book and support your entire trip.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {info.map((block, i) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 * i }}
              whileHover={{ y: -4, boxShadow: "0 10px 26px rgba(2,6,23,0.12)" }}
              className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm"
            >
              <h3 className="text-sm font-semibold text-slate-900">{block.title}</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{block.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
