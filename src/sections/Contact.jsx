// src/sections/Contact.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { guides } from "../data/guides.js";

const initial = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  tripDetails: "",
  selectedGuide: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (success) {
      const t = setTimeout(() => setSuccess(false), 3500);
      return () => clearTimeout(t);
    }
  }, [success]);

  const validate = (data) => {
    const e = {};
    if (!data.name.trim()) e.name = "Please enter your name.";
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Enter a valid email.";
    if (!data.phone.trim()) e.phone = "Enter a phone number.";
    if (!data.subject.trim()) e.subject = "Subject is required.";
    if (!data.tripDetails.trim()) e.tripDetails = "Please share trip details.";
    if (!data.message.trim()) e.message = "Message can't be empty.";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate(formData);
    setErrors(v);
    if (Object.keys(v).length) return;

    setSubmitting(true);
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setErrors({ submit: err.message || "Unable to send. Try again later." });
      } else {
        setSuccess(true);
        setFormData(initial);
      }
    } catch (err) {
      console.error("Server error:", err);
      setErrors({ submit: "Server error. Please try again later." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-14 flex justify-center">
      <div className="w-full max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="bg-white/80 backdrop-blur rounded-3xl border border-slate-200 p-6 shadow-xl"
        >
          <div className="mb-4">
            <h2 className="text-2xl font-semibold text-slate-900">Contact us</h2>
            <p className="text-slate-600 mt-1">Have a question about your trip or our assistants? Drop us a message and our team will reply soon.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Row 1 */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700">Name</label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className={`mt-1 w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 transition ${errors.name ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-white'}`}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                />
                {errors.name && <p id="err-name" className="text-xs text-rose-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className={`mt-1 w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 transition ${errors.email ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-white'}`}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                />
                {errors.email && <p id="err-email" className="text-xs text-rose-600 mt-1">{errors.email}</p>}
              </div>
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700">Phone number</label>
              <input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+91 9876543210"
                className={`mt-1 w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 transition ${errors.phone ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-white'}`}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'err-phone' : undefined}
              />
              {errors.phone && <p id="err-phone" className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
            </div>

            {/* Guide select */}
            <div>
              <label htmlFor="selectedGuide" className="block text-sm font-medium text-slate-700">Choose a guide (optional)</label>
              <select
                id="selectedGuide"
                name="selectedGuide"
                value={formData.selectedGuide}
                onChange={handleChange}
                className="mt-1 w-full px-4 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 transition"
              >
                <option value="">No preference</option>
                {guides.map((g) => (
                  <option key={g.id} value={g.name}>{g.name}</option>
                ))}
              </select>
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-slate-700">Subject</label>
              <input
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="e.g. Help planning a trip"
                className={`mt-1 w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 transition ${errors.subject ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-white'}`}
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'err-subject' : undefined}
              />
              {errors.subject && <p id="err-subject" className="text-xs text-rose-600 mt-1">{errors.subject}</p>}
            </div>

            {/* Trip details */}
            <div>
              <label htmlFor="tripDetails" className="block text-sm font-medium text-slate-700">Trip details</label>
              <textarea
                id="tripDetails"
                name="tripDetails"
                value={formData.tripDetails}
                onChange={handleChange}
                required
                placeholder="Travel dates, number of people, preferred guide, type of trip..."
                className={`mt-1 w-full px-4 py-2 h-24 rounded-xl border focus:outline-none focus:ring-2 transition ${errors.tripDetails ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-white'}`}
                aria-invalid={!!errors.tripDetails}
                aria-describedby={errors.tripDetails ? 'err-tripDetails' : undefined}
              />
              {errors.tripDetails && <p id="err-tripDetails" className="text-xs text-rose-600 mt-1">{errors.tripDetails}</p>}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Any additional information?"
                className={`mt-1 w-full px-4 py-2 h-32 rounded-xl border focus:outline-none focus:ring-2 transition ${errors.message ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-white'}`}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'err-message' : undefined}
              />
              {errors.message && <p id="err-message" className="text-xs text-rose-600 mt-1">{errors.message}</p>}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-4">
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
                className={`px-6 py-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition ${submitting ? 'opacity-80 cursor-wait' : ''}`}
                aria-busy={submitting}
              >
                {submitting ? 'Sending...' : 'Send message'}
              </button>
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
                Message sent! Our team will reply shortly.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
