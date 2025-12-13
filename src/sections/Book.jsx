// frontend/src/sections/Book.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TripIcon = ({ className = "h-4 w-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path d="M3 7h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7 11h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 15h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const initialForm = {
  destination: "",
  startDate: "",
  endDate: "",
  people: "",
  tripType: "solo",
};

const Book = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (success) {
      const t = setTimeout(() => setSuccess(false), 3500);
      return () => clearTimeout(t);
    }
  }, [success]);

  const validate = (values) => {
    const e = {};
    if (!values.destination.trim()) e.destination = "Please enter a destination.";
    if (!values.startDate) e.startDate = "Start date is required.";
    if (!values.endDate) e.endDate = "End date is required.";
    if (values.startDate && values.endDate && values.startDate > values.endDate)
      e.endDate = "End date must be the same or after start date.";
    if (!values.people || Number(values.people) < 1) e.people = "Enter number of travellers.";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) return;

    setSubmitting(true);

    try {
      // replace the fetch below with your real API endpoint when ready
      // const res = await fetch('/api/book', { method: 'POST', body: JSON.stringify(form) })
      // const data = await res.json();

      // simulate network delay
      await new Promise((r) => setTimeout(r, 900));

      setSuccess(true);
      setForm(initialForm);
    } catch (err) {
      console.error(err);
      setErrors({ submit: "Unable to submit. Please try again later." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="book" className="min-h-[60vh] flex items-center py-12">
      <div className="mx-auto w-full max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/80 backdrop-blur rounded-3xl border border-slate-200 p-8 shadow-xl"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="inline-flex items-center justify-center p-2 rounded-xl bg-sky-50">
              <TripIcon className="h-5 w-5 text-sky-600" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">Plan your next trip</h2>
              <p className="text-sm text-slate-500 max-w-xl">
                Share your basic details and we’ll match you with a local travel assistant who’ll create a customised itinerary and help with bookings.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="destination" className="text-xs font-medium text-slate-700">Destination</label>
              <input
                id="destination"
                name="destination"
                type="text"
                required
                value={form.destination}
                onChange={handleChange}
                placeholder="e.g. Shillong, Goa, Darjeeling"
                className={`w-full text-sm px-3 py-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-sky-300 transition ${errors.destination ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50/60'}`}
                aria-invalid={!!errors.destination}
                aria-describedby={errors.destination ? 'err-destination' : undefined}
              />
              {errors.destination && (
                <p id="err-destination" className="text-xs text-rose-600 mt-1">{errors.destination}</p>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="startDate" className="text-xs font-medium text-slate-700">Start date</label>
                <input
                  id="startDate"
                  name="startDate"
                  type="date"
                  required
                  value={form.startDate}
                  onChange={handleChange}
                  className={`w-full text-sm px-3 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${errors.startDate ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50/60'}`}
                  aria-invalid={!!errors.startDate}
                  aria-describedby={errors.startDate ? 'err-startDate' : undefined}
                />
                {errors.startDate && <p id="err-startDate" className="text-xs text-rose-600 mt-1">{errors.startDate}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="endDate" className="text-xs font-medium text-slate-700">End date</label>
                <input
                  id="endDate"
                  name="endDate"
                  type="date"
                  required
                  value={form.endDate}
                  onChange={handleChange}
                  className={`w-full text-sm px-3 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${errors.endDate ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50/60'}`}
                  aria-invalid={!!errors.endDate}
                  aria-describedby={errors.endDate ? 'err-endDate' : undefined}
                />
                {errors.endDate && <p id="err-endDate" className="text-xs text-rose-600 mt-1">{errors.endDate}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="people" className="text-xs font-medium text-slate-700">Number of travellers</label>
                <input
                  id="people"
                  name="people"
                  type="number"
                  min="1"
                  required
                  value={form.people}
                  onChange={handleChange}
                  className={`w-full text-sm px-3 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${errors.people ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50/60'}`}
                  placeholder="e.g. 2"
                  aria-invalid={!!errors.people}
                  aria-describedby={errors.people ? 'err-people' : undefined}
                />
                {errors.people && <p id="err-people" className="text-xs text-rose-600 mt-1">{errors.people}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="tripType" className="text-xs font-medium text-slate-700">Trip type</label>
                <select
                  id="tripType"
                  name="tripType"
                  value={form.tripType}
                  onChange={handleChange}
                  className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:outline-none focus:ring-2 transition"
                >
                  <option value="solo">Solo</option>
                  <option value="couple">Couple</option>
                  <option value="family">Family</option>
                  <option value="friends">Friends / Group</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <p className="text-[11px] text-slate-400">A local assistant will contact you on email/WhatsApp with a draft plan within 24 hours.</p>

              <div className="flex items-center gap-3">
                <AnimatePresence>
                  {errors.submit && (
                    <motion.p
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      className="text-xs text-rose-600"
                      role="alert"
                    >
                      {errors.submit}
                    </motion.p>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={submitting}
                  className={`inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition shadow-sm ${submitting ? 'opacity-80 cursor-wait' : ''}`}
                  aria-busy={submitting}
                >
                  {submitting ? 'Requesting...' : 'Request trip plan'}
                </button>
              </div>
            </div>
          </form>

          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm"
                role="status"
                aria-live="polite"
              >
                Your trip request has been submitted. We’ll assign a guide soon!
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Book;
