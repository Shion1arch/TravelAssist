// src/sections/UnifiedHomeSearch.jsx
// This file merges SimpleSearchBar directly into Home, adds shared search state,
// enables instant-results-as-you-type + autocomplete suggestions.
// The design has been updated to match the rest of the site's centered, card-style sections

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { places as ALL_PLACES } from "../data/places";

const UnifiedHomeSearch = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showAutocomplete, setShowAutocomplete] = useState(false);

  // PRE-COMPUTED DATA FOR AUTOCOMPLETE
  const placeNames = useMemo(() => ALL_PLACES.map((p) => p.name), []);

  // SEARCH FUNCTION (LOCAL)
  const performSearch = (value) => {
    const normalized = value.toLowerCase().trim();
    if (!normalized) {
      setResults([]);
      return;
    }

    const matched = ALL_PLACES.filter((p) => {
      return (
        p.name.toLowerCase().includes(normalized) ||
        p.location.toLowerCase().includes(normalized) ||
        p.description.toLowerCase().includes(normalized)
      );
    });

    setResults(matched);
  };

  // INSTANT SEARCH AS USER TYPES (debounced)
  useEffect(() => {
    const delay = setTimeout(() => {
      performSearch(query);
    }, 250); // debounce

    return () => clearTimeout(delay);
  }, [query]);

  // AUTOCOMPLETE COMPUTATION
  const autocomplete = useMemo(() => {
    if (!query.trim()) return [];
    const lower = query.toLowerCase();
    return placeNames.filter((p) => p.toLowerCase().startsWith(lower)).slice(0, 5);
  }, [query, placeNames]);

  const handleSelectAutocomplete = (val) => {
    setQuery(val);
    performSearch(val);
    setShowAutocomplete(false);
  };

  return (
    <section id="home" className="py-16 flex justify-center">
      <div className="w-full max-w-3xl px-6">
        {/* Card container matching other sections */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="bg-white/80 backdrop-blur-md rounded-3xl border border-slate-200 p-8 shadow-xl"
        >
          {/* Header */}
          <div className="mb-4">
            <h1 className="text-3xl font-semibold text-slate-900">Plan smarter trips</h1>
            <p className="text-slate-600 mt-1 max-w-xl">Start typing a destination. Instant results and suggestions will appear.</p>
          </div>

          {/* SEARCH BAR (merged) */}
          <div className="relative">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                performSearch(query);
                setShowAutocomplete(false);
              }}
              className="flex flex-col sm:flex-row gap-3 bg-white rounded-2xl shadow-sm border border-slate-200 p-2.5"
            >
              <input
                type="text"
                placeholder="Search destinations (Goa, Jaipur, Manali...)"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowAutocomplete(true);
                }}
                onFocus={() => setShowAutocomplete(true)}
                onBlur={() => setTimeout(() => setShowAutocomplete(false), 120)}
                className="flex-1 px-3 py-2 rounded-xl outline-none text-sm bg-transparent placeholder:text-slate-400"
                aria-label="Search destinations"
              />

              <button
                type="submit"
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition"
              >
                Search
              </button>
            </form>

            {/* AUTOCOMPLETE DROPDOWN */}
            <AnimatePresence>
              {showAutocomplete && autocomplete.length > 0 && (
                <motion.ul
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="absolute z-20 mt-2 w-full bg-white border border-slate-200 rounded-2xl shadow-md overflow-hidden"
                >
                  {autocomplete.map((name) => (
                    <li
                      key={name}
                      onMouseDown={(e) => e.preventDefault()} // keep focus
                      onClick={() => handleSelectAutocomplete(name)}
                      className="px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      {name}
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* SEARCH RESULTS */}
          <div className="mt-6">
            <AnimatePresence>
              {results.length > 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="bg-white border border-slate-200 rounded-3xl shadow-sm p-4 space-y-3"
                >
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Search results</p>

                  <div className="space-y-3">
                    {results.map((place) => (
                      <motion.div
                        key={place.id}
                        layout
                        whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(2,6,23,0.12)" }}
                        className="flex gap-3 rounded-2xl border border-slate-200 p-3 bg-slate-50 hover:bg-white transition"
                      >
                        <div className="h-16 w-20 rounded-2xl overflow-hidden bg-slate-100">
                          <img src={place.image} alt={place.name} className="h-full w-full object-cover" loading="lazy" />
                        </div>

                        <div className="flex-1">
                          <h3 className="text-sm font-semibold text-slate-900">{place.name}</h3>
                          <p className="text-xs text-slate-500">{place.location}</p>
                          <p className="text-xs text-slate-500 mt-1">⭐ {place.rating}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : query.trim() !== "" ? (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-slate-500 mt-2">No places found for “{query}”.</motion.p>
              ) : null}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default UnifiedHomeSearch;