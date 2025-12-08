"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookingForm({ trek, dates }: { trek: any; dates: any[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    trek_date_id: dates?.[0]?.id || "",
    name: "",
    email: "",
    phone: "",
    city: "",
    participants: 1,
    emergency_name: "",
    emergency_phone: "",
    notes: "",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // minimal validation
    if (!form.name || !form.email || !form.phone) {
      alert("Please enter name, email and phone");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trek_id: trek.id,
          trek_date_id: form.trek_date_id,
          name: form.name,
          email: form.email,
          phone: form.phone,
          city: form.city,
          participants: Number(form.participants),
          emergency_name: form.emergency_name,
          emergency_phone: form.emergency_phone,
          notes: form.notes,
        }),
      });

      const json = await res.json();
      if (res.ok && json.paymentUrl) {
        // Optionally show a success toast then redirect
        window.location.href = json.paymentUrl;
      } else {
        alert(json.error || "Payment initialization failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={submit}>
      {/* Date picker */}
      <label className="block">
        <span className="text-sm font-medium">Select Date</span>
        <select
          name="trek_date_id"
          value={form.trek_date_id}
          onChange={handleChange}
          className="mt-1 block w-full p-3 rounded-lg border"
        >
          {dates?.map((d: any) => (
            <option key={d.id} value={d.id}>
              {new Date(d.start_date).toLocaleDateString()} — {new Date(d.end_date).toLocaleDateString()}
            </option>
          ))}
        </select>
      </label>

      {/* Personal info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} className="p-3 rounded-lg border" />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="p-3 rounded-lg border" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} className="p-3 rounded-lg border" />
        <input name="city" placeholder="City" value={form.city} onChange={handleChange} className="p-3 rounded-lg border" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input type="number" min={1} name="participants" value={form.participants} onChange={handleChange} className="p-3 rounded-lg border" />
        <input name="emergency_name" placeholder="Emergency contact name" value={form.emergency_name} onChange={handleChange} className="p-3 rounded-lg border" />
      </div>

      <input name="emergency_phone" placeholder="Emergency contact phone" value={form.emergency_phone} onChange={handleChange} className="p-3 rounded-lg border w-full" />

      <textarea name="notes" placeholder="Notes (medical conditions, etc.)" value={form.notes} onChange={handleChange} className="p-3 rounded-lg border w-full" />

      <div className="flex gap-4 items-center">
        <button type="submit" disabled={loading} className="bg-[#1E90FF] hover:bg-[#0A75CC] text-white px-6 py-3 rounded-lg">
          {loading ? "Processing…" : "Proceed to Payment"}
        </button>
        <button type="button" onClick={() => router.back()} className="px-4 py-3 border rounded-lg">
          Cancel
        </button>
      </div>
    </form>
  );
}
