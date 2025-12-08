"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function WelcomePopup() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    city: "",
    email: "",
    phone: "",
  });

  // Show popup after 2 seconds IF not shown before
  useEffect(() => {
    const shown = sessionStorage.getItem("gaf_popup_shown");
    if (!shown) {
      setTimeout(() => setOpen(true), 2000);
    }
  }, []);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async () => {
    await supabase.from("visitor_leads").insert({
      name: form.name,
      city: form.city,
      email: form.email,
      phone: form.phone,
      source: "homepage-popup",
    });

    sessionStorage.setItem("gaf_popup_shown", "true");
    setOpen(false);
  };

  const skipPopup = () => {
    sessionStorage.setItem("gaf_popup_shown", "true");
    setOpen(false);
  };

  if (!open) return null;

  return (
    <>
      {/* Background Blur Overlay */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"></div>

      {/* Popup Container */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white/20 backdrop-blur-2xl border border-white/30 rounded-3xl shadow-2xl p-8 w-full max-w-lg text-white relative">

          {/* Close Button */}
          <button
            onClick={skipPopup}
            className="absolute right-4 top-4 text-white text-2xl"
          >
            ×
          </button>

          {/* Title */}
          <h2 className="text-3xl font-bold text-center mb-4 drop-shadow-lg">
            Namaste, Adventurer! 🙏⛰️
          </h2>

          {/* Subtitle */}
          <p className="text-center text-lg mb-6 text-white/90">
            Your next life-changing mountain experience starts here.  
            Share a few details so we can reach out with the best treks for you.
          </p>

          {/* Form Fields */}
          <div className="space-y-4">
            <input
              name="name"
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full p-3 rounded-xl bg-white/30 placeholder-white/80 text-white focus:bg-white/40 outline-none"
            />

            <input
              name="city"
              onChange={handleChange}
              placeholder="City"
              className="w-full p-3 rounded-xl bg-white/30 placeholder-white/80 text-white focus:bg-white/40 outline-none"
            />

            <input
              name="email"
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-3 rounded-xl bg-white/30 placeholder-white/80 text-white focus:bg-white/40 outline-none"
            />

            <input
              name="phone"
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full p-3 rounded-xl bg-white/30 placeholder-white/80 text-white focus:bg-white/40 outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-6">
            <button
              onClick={submitForm}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl font-semibold text-white shadow-lg transition"
            >
              Start My Journey
            </button>

            <button
              onClick={skipPopup}
              className="px-6 py-3 border border-white/50 rounded-xl text-white font-semibold hover:bg-white/20 transition"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
