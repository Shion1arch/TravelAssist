// frontend/src/sections/PopularPlaces.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const places = [
  {
    name: "Shillong, Meghalaya",
    subtitle: "Hills · Cafés · Waterfalls",
    description:
      "Misty hills, cozy cafés and scenic road trips with local guides who know every corner.",
    image: "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg",
    duration: "3–4 days",
    rating: 4.8,
  },
  {
    name: "Goa, India",
    subtitle: "Beaches · Nightlife",
    description:
      "Sunset beaches, vibrant nightlife and handpicked stays away from the usual crowd.",
    image: "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg",
    duration: "4–5 days",
    rating: 4.7,
  },
  {
    name: "Darjeeling, West Bengal",
    subtitle: "Tea · Toy Train",
    description:
      "Tea gardens, toy train rides and calm mountain mornings curated by locals.",
    image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
    duration: "3 days",
    rating: 4.6,
  },
];

const Card = ({ place }) => (
  <motion.article
    layout
    whileHover={{ y: -6, boxShadow: "0 14px 32px rgba(0,0,0,0.15)" }}
    className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all"
  >
    {/* Image */}
    <div className="relative h-44 w-full overflow-hidden rounded-3xl rounded-b-none">
      <img
        src={place.image}
        alt={place.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />

      {/* Duration badge */}
      <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] bg-white/80 text-slate-700 backdrop-blur border border-slate-200/80">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
        {place.duration}
      </div>

      {/* Rating */}
      <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] bg-slate-900/90 text-white flex items-center gap-1">
        <span>★</span>
        {place.rating}
      </div>
    </div>

    {/* Content */}
    <div className="p-4 space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">{place.name}</h3>
        <p className="text-xs text-slate-500">{place.subtitle}</p>
      </div>

      <p className="text-xs text-slate-600 line-clamp-3">{place.description}</p>

      <div className="flex items-center justify-between pt-2 text-xs">
        <button className="px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition">
          Explore with a guide
        </button>
        <button className="text-slate-500 hover:text-slate-900">View trip details</button>
      </div>
    </div>

    {/* Hover glow */}
    <div className="pointer-events-none absolute inset-0 rounded-3xl border border-transparent group-hover:border-sky-200 group-hover:bg-gradient-to-br from-sky-50/70 via-transparent to-amber-50/70 transition-all" />
  </motion.article>
);

const PopularPlaces = ({ searchQuery = "" }) => {
  const normalized = searchQuery.toLowerCase();

  const visiblePlaces = normalized
    ? places.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.subtitle.toLowerCase().includes(normalized)
      )
    : places;

  return (
    <section id="popular" className="py-14 flex justify-center">
      <div className="w-full max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center justify-between gap-4 mb-6"
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
              Popular trips people love
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Handpicked routes with trusted local assistants in each destination.
            </p>
          </div>

          <span className="hidden sm:inline-flex text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            Solo · Couple · Group · Family
          </span>
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePlaces.length === 0 ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm text-slate-500 col-span-full"
              >
                No trips found for “{searchQuery}”. Try another place.
              </motion.p>
            ) : (
              visiblePlaces.map((place) => <Card key={place.name} place={place} />)
            )}
          </div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default PopularPlaces;
