import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import TrekCarousel from "@/app/components/TrekCarousel";
import Link from "next/link";

export default async function Home() {
  const { data: treks, error } = await supabase
    .from("treks")
    .select(`
      *,
      trek_dates(start_date, end_date),
      trek_images(image_url, is_primary),
      trek_banners(image_url, is_primary)
    `)
    .order("start_date", { foreignTable: "trek_dates", ascending: true });

  if (error) {
    console.error("Error fetching treks:", error);
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-white text-[#0A3A60] p-10">
      <h1 className="text-4xl font-bold mb-8 text-center text-[#0A3A60]">
        Upcoming Treks
      </h1>

      {!treks || treks.length === 0 ? (
        <p className="text-center text-xl text-[#0A3A60]">
          No treks found. Add some in Supabase.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treks.map((trek) => {
            const sortedDates = trek.trek_dates?.sort(
              (a, b) =>
                new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
            );

            const sortedImages = trek.trek_images?.sort(
              (a, b) => (b.is_primary === true) - (a.is_primary === true)
            );

            return (
              <div
                key={trek.id}
                className="bg-[#EAF6FF] rounded-xl shadow-lg border border-[#1E90FF] overflow-hidden hover:scale-105 transition-transform duration-300"
              >
                {/* MULTIPLE IMAGES CAROUSEL */}
                <TrekCarousel images={sortedImages} />

                {/* Content */}
                <div className="p-6">
                  <h2 className="text-2xl font-semibold mb-3 text-[#0A3A60]">
                    {trek.title}
                  </h2>

                  {/* ALL DATES */}
                  {sortedDates && sortedDates.length > 0 ? (
                    <div className="mb-4 text-[#1E90FF] text-sm space-y-1">
                      {sortedDates.map((d, index) => (
                        <p key={index}>
                          📅 {formatDate(d.start_date)} – {formatDate(d.end_date)}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 mb-4">No upcoming dates</p>
                  )}

                  <p className="text-sm text-gray-600 mb-3">
                    {trek.short_description}
                  </p>

                  <div className="text-gray-700 text-sm space-y-1 mb-4">
                    <p>
                      <strong className="text-[#0A3A60]">Duration:</strong>{" "}
                      {trek.duration}
                    </p>
                    <p>
                      <strong className="text-[#0A3A60]">Difficulty:</strong>{" "}
                      {trek.difficulty}
                    </p>
                  </div>

                  <p className="text-[#0A3A60] font-bold text-xl mb-4">
                    ₹{trek.price}
                  </p>

                <Link href={`/treks/${trek.slug}`}>
                  <button className="w-full bg-[#1E90FF] hover:bg-[#0A75CC] text-white font-semibold py-2 rounded-lg transition">
                    View Details
                  </button>
                </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
