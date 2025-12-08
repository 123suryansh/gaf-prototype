import { supabase } from "@/lib/supabaseClient";
import Image from "next/image";
import HeroCarousel from "@/app/components/HeroCarousel";
import Link from "next/link";


interface TrekPageProps {
  params: Promise<{ slug: string }>;
}

export default async function TrekDetailPage({ params }: TrekPageProps) {
  const { slug } = await params; // ⭐ IMPORTANT FIX

  console.log("Slug received:", slug);

  const { data: trek, error } = await supabase
    .from("treks")
    .select(`
      *,
      trek_dates(start_date, end_date),
      trek_images(image_url, is_primary),
      trek_banners(image_url, is_primary)
    `)
    .eq("slug", slug)
    .single();


  if (error || !trek) {
    return <div className="p-10 text-center">Trek not found.</div>;
  }

  const { title, long_description, duration, difficulty, price } = trek;

  const sortedDates = trek.trek_dates?.sort(
    (a: any, b: any) =>
      new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
  );

  const sortedBanners = trek.trek_banners?.sort(
    (a: any, b: any) => (b.is_primary === true) - (a.is_primary === true)
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-white text-[#0A3A60]">
      
      {/* HERO CAROUSEL */}
      <div className="w-full h-[70vh] relative">
        <HeroCarousel images={sortedBanners} />
      </div>

      {/* TITLE BELOW THE BANNER */}
      <h1 className="text-5xl font-bold text-center mt-10 mb-6 text-[#0A3A60]">
        {title}
      </h1>


      {/* CONTENT WRAPPER */}
      <div className="max-w-5xl mx-auto p-8">

        {/* QUICK FACTS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
          <div className="p-6 bg-[#EAF6FF] border border-[#1E90FF] rounded-xl shadow">
            <h3 className="font-semibold text-xl mb-2">⏳ Duration</h3>
            <p className="text-lg">{duration}</p>
          </div>

          <div className="p-6 bg-[#EAF6FF] border border-[#1E90FF] rounded-xl shadow">
            <h3 className="font-semibold text-xl mb-2">🧗 Difficulty</h3>
            <p className="text-lg">{difficulty}</p>
          </div>

          <div className="p-6 bg-[#EAF6FF] border border-[#1E90FF] rounded-xl shadow">
            <h3 className="font-semibold text-xl mb-2">💰 Cost</h3>
            <p className="text-lg font-bold">₹{price}</p>
          </div>
        </section>

        {/* UPCOMING DATES */}
        <section className="py-8">
          <h2 className="text-3xl font-bold mb-4">Upcoming Dates</h2>

          {sortedDates?.length > 0 ? (
            <ul className="space-y-2">
              {sortedDates.map((d: any, i: number) => (
                <li
                  key={i}
                  className="p-4 bg-[#EAF6FF] border border-[#1E90FF] rounded-lg shadow"
                >
                  📅 {formatDate(d.start_date)} – {formatDate(d.end_date)}
                </li>
              ))}
            </ul>
          ) : (
            <p>No dates available.</p>
          )}
        </section>

        {/* LONG DESCRIPTION */}
        <section className="py-10">
          <h2 className="text-3xl font-bold mb-4">About the Trek</h2>
          <p className="text-lg leading-relaxed text-gray-700 whitespace-pre-line">
            {long_description}
          </p>
        </section>

        {/* FIXED BOOKING BUTTON */}
        <div className="py-10 text-center">
          <Link
            href={`/treks/${slug}/book`}
            className="inline-block bg-[#1E90FF] hover:bg-[#0A75CC] text-white px-10 py-4 rounded-xl text-xl font-semibold transition shadow-lg">
            Book Now
          </Link>
        </div>
      </div>
    </main>
  );
}
