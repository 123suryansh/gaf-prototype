import { supabase } from "@/lib/supabaseClient";
import BookingForm from "./BookingForm";

export default async function BookingPage({ params }: { params: { slug: string } }) {
  const { slug } = await params; // 👉 correct slug extraction

  const { data: trek, error } = await supabase
    .from("treks")
    .select("id, title, price, duration, difficulty, trek_dates(id, start_date, end_date)")
    .eq("slug", slug)
    .single();

  if (error || !trek) {
    return <div className="p-10 text-center">Trek not found</div>;
  }

  return (
    <main className="min-h-screen p-8 bg-white">
      <div className="max-w-4xl mx-auto">

        <div className="p-6 rounded-xl bg-[#EAF6FF] border border-[#1E90FF] mb-6">
          <h1 className="text-3xl font-bold">{trek.title}</h1>
          <p className="mt-2">
            Duration: {trek.duration} • Difficulty: {trek.difficulty}
          </p>
          <p className="mt-3 font-bold text-xl">₹{trek.price}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <BookingForm trek={trek} dates={trek.trek_dates || []} />
          </div>

          <aside className="p-6 rounded-xl border bg-white">
            <h3 className="font-semibold mb-2">Before you go</h3>
            <ul className="list-disc ml-5 text-sm space-y-1 text-gray-700">
              <li>Carry original ID proof</li>
              <li>Bring warm clothing</li>
              <li>Inform us of medical conditions</li>
            </ul>
          </aside>
        </div>
      </div>
    </main>
  );
}
