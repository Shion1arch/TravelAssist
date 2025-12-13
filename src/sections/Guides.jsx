// frontend/src/sections/Guides.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import GuideProfile from "../components/GuideProfile"; // adjust path if needed

const StarIcon = ({ className = "h-3 w-3" }) => (
  <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.946a1 1 0 00.95.69h4.15c.969 0 1.371 1.24.588 1.81l-3.356 2.44a1 1 0 00-.364 1.118l1.286 3.945c.3.922-.755 1.688-1.538 1.118l-3.356-2.44a1 1 0 00-1.176 0l-3.356 2.44c-.783.57-1.838-.196-1.538-1.118l1.286-3.945a1 1 0 00-.364-1.118L2.075 9.373c-.783-.57-.38-1.81.588-1.81h4.15a1 1 0 00.95-.69L9.05 2.927z" />
  </svg>
);

const GUIDES = [
  {
    id: "g1",
    name: "Aisha Verma",
    subtitle: "Himalayan treks, safety-first multi-day treks, local homestays",
    rating: 4.9,
    reviews: 340,
    image: "https://images.pexels.com/photos/3778521/pexels-photo-3778521.jpeg",
    phone: "+919812345678",
    email: "aisha@example.com",
    avatar: "https://images.pexels.com/photos/3778521/pexels-photo-3778521.jpeg",
    bio: "I specialise in multi-day Himalayan treks with a focus on safety and local homestays.",
    areas: ["Shillong hills", "Garo Hills"],
    languages: ["English", "Hindi"],
    tripsHandled: 340,
  },
  {
    id: "g2",
    name: "Rahul Sharma",
    subtitle: "City culture walks, museums, and curated food trails",
    rating: 4.8,
    reviews: 210,
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    phone: "+919876543210",
    email: "rahul@example.com",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    bio: "City expert who loves to reveal hidden cafés and food trails.",
    areas: ["Shillong city", "Local museums"],
    languages: ["English", "Hindi", "Bengali"],
    tripsHandled: 210,
  },
  // ... add other guides same shape
];

const GuideCard = ({ guide, onViewProfile }) => {
  return (
    <motion.article
      whileHover={{ y: -6, boxShadow: "0 12px 30px rgba(2,6,23,0.12)" }}
      className="relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm group"
    >
      <div className="h-40 w-full overflow-hidden relative">
        <img
          src={guide.image}
          alt={guide.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-4 relative z-10">
        <h3 className="text-sm font-semibold text-slate-900">{guide.name}</h3>
        <p className="text-[13px] text-slate-500 mt-1 line-clamp-2">{guide.subtitle}</p>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2 text-[13px] text-slate-600">
            <span className="inline-flex items-center gap-1 text-slate-700">
              <StarIcon className="h-3 w-3 text-amber-500" />
              <strong className="text-sm">{guide.rating.toFixed(1)}</strong>
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-500">{guide.reviews}</span>
          </div>

          <button
            onClick={() => onViewProfile(guide)}
            className="px-3 py-1.5 bg-slate-900 text-white rounded-full text-xs hover:bg-slate-800 transition shadow-sm"
          >
            Contact  
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 rounded-2xl transition-all group-hover:border-sky-200 group-hover:bg-gradient-to-br from-sky-50/70 via-transparent to-amber-50/70"></div>
    </motion.article>
  );
};

const Guides = ({ guides = GUIDES }) => {
  const [selectedGuide, setSelectedGuide] = useState(null);

  return (
    <section className="py-12">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-6">Know your guides</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((g) => (
            <GuideCard key={g.id} guide={g} onViewProfile={(guide) => setSelectedGuide(guide)} />
          ))}
        </div>
      </div>

      {/* Controlled GuideProfile slide-over */}
      {selectedGuide && (
        <GuideProfile
          {...selectedGuide}
          open={true}
          onClose={() => setSelectedGuide(null)}
        />
      )}
    </section>
  );
};

export default Guides;
