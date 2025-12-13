// src/components/GuideProfile.jsx
import React, { useState, useEffect } from "react";

/**
 * GuideProfile
 * Props:
 *  - name, location, avatar, bio, areas, languages, rating, tripsHandled
 *  - phone (string)  (E.164)
 *  - email (string)
 *  - open (optional boolean) -> controlled open state
 *  - onClose (optional function) -> called when user closes the slide-over
 */
const GuideProfile = ({
  name = "Rahul Sen",
  location = "Shillong · Northeast India",
  avatar = "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg",
  phone = "+919876543210",
  email = "guide@example.com",
  // control props:
  open: controlledOpen,
  onClose,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [callRequest, setCallRequest] = useState({ name: "", preferredTime: "" });

  // decide whether we are controlled from parent or using internal state
  const isControlled = typeof controlledOpen === "boolean";
  const open = isControlled ? controlledOpen : internalOpen;

  // helper to toggle (respects controlled mode)
  const toggleOpen = () => {
    if (isControlled) {
      if (onClose && controlledOpen) onClose(); // toggle in controlled mode -> close
      return;
    }
    setInternalOpen((v) => !v);
  };

  useEffect(() => {
    if (open === false && !isControlled) {
      // reset call form when closed (internal mode)
      setCallRequest({ name: "", preferredTime: "" });
    }
  }, [open, isControlled]);

  const handleCallChange = (e) => {
    const { name, value } = e.target;
    setCallRequest((p) => ({ ...p, [name]: value }));
  };

  const handleRequestCall = (e) => {
    e.preventDefault();
    // implement API call here if you have one
    alert(
      `Call request sent:\nGuide: ${name}\nContact: ${phone}\nFrom: ${callRequest.name}\nPreferred time: ${callRequest.preferredTime}`
    );
    setCallRequest({ name: "", preferredTime: "" });
    // close
    if (isControlled) {
      if (onClose) onClose();
    } else {
      setInternalOpen(false);
    }
  };

  // Build whatsapp link; remove non-digit chars for wa.me
  const cleanPhoneForWhatsApp = (phone || "").replace(/[^\d+]/g, "");
  const waText = encodeURIComponent(
    `Hi ${name.split(" ")[0]}, I found you on TravelAssist and would like to connect about a trip.`
  );
  const waLink = `https://wa.me/${cleanPhoneForWhatsApp.replace(/^\+/, "")}?text=${waText}`;

  const mailSubject = encodeURIComponent(`Trip enquiry for ${name}`);
  const mailBody = encodeURIComponent(
    `Hi ${name.split(" ")[0]},%0D%0A%0D%0AI'd like to discuss a trip. Could you please get in touch?%0D%0A%0D%0AThanks.`
  );
  const mailTo = `mailto:${email}?subject=${mailSubject}&body=${mailBody}`;

  // If not open, render nothing (parent will mount/unmount as needed)
  if (!open) return null;

  return (
    <>
      {/* backdrop */}
      <div
        onClick={() => (isControlled ? onClose && onClose() : setInternalOpen(false))}
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        className="fixed right-4 bottom-6 z-50 w-full max-w-sm rounded-2xl bg-white border border-slate-200 shadow-2xl p-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl overflow-hidden bg-slate-100">
              <img src={avatar} alt={name} className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">{name}</p>
              <p className="text-xs text-slate-500">{location}</p>
            </div>
          </div>

          <button
            onClick={() => (isControlled ? onClose && onClose() : setInternalOpen(false))}
            className="inline-flex items-center justify-center h-8 w-8 rounded-full text-slate-600 hover:bg-slate-100"
            aria-label="Close contact panel"
          >
            ✕
          </button>
        </div>

        <div className="mt-3 space-y-3 text-sm">
          <div className="text-xs text-slate-500">Contact</div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] text-slate-500">Phone</div>
                <div className="mt-1 font-medium text-slate-800">{phone}</div>
              </div>
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-xs px-3 py-1 rounded-full border border-slate-200 hover:bg-slate-100"
              >
                WhatsApp
              </a>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-slate-500">Email</div>
                <div className="mt-1 font-medium text-slate-800 truncate">{email}</div>
              </div>
              <a
                href={mailTo}
                className="inline-flex items-center text-xs px-3 py-1 rounded-full border border-slate-200 hover:bg-slate-100"
              >
                Email
              </a>
            </div>
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => {
                const el = document.getElementById("call-name");
                if (el) el.focus();
              }}
              className="col-span-2 inline-flex items-center justify-center text-xs px-3 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition"
            >
              Request a call
            </button>

            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center text-xs px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50"
            >
              Message
            </a>
          </div>

          {/* mini call request form */}
          <form onSubmit={handleRequestCall} className="mt-1 space-y-2">
            <input
              id="call-name"
              name="name"
              value={callRequest.name}
              onChange={handleCallChange}
              placeholder="Your name"
              required
              className="w-full text-sm px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none"
            />
            <input
              name="preferredTime"
              value={callRequest.preferredTime}
              onChange={handleCallChange}
              placeholder="Preferred time (e.g. Tomorrow 10am)"
              required
              className="w-full text-sm px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none"
            />

            <div className="flex items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs hover:bg-emerald-500 transition"
              >
                Send request
              </button>
              <button
                type="button"
                onClick={() => {
                  window.location.href = waLink;
                }}
                className="inline-flex items-center justify-center px-3 py-2 rounded-xl text-xs border border-slate-200 hover:bg-slate-50"
              >
                Or message on WhatsApp
              </button>
            </div>
          </form>
        </div>
      </aside>
    </>
  );
};

export default GuideProfile;
