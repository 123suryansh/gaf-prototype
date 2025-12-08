import Link from "next/link";
import WelcomePopup from "@/app/components/WelcomePopup";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-[#0A3A60]">
      <WelcomePopup />

      {/* HERO SECTION */}
      <section className="h-[80vh] flex flex-col justify-center items-center text-center bg-[url('/banner-1.webp')] bg-cover bg-center bg-no-repeat">
        <div className="bg-white/40 p-6 rounded-xl backdrop-blur-md shadow-md">
          <h1 className="text-5xl font-bold mb-4 text-[#0A3A60]">
            Explore. Experience. Evolve.
          </h1>

          <p className="text-lg text-gray-700 max-w-xl">
            Join Giripremi Adventure Foundation on life-changing treks
            and outdoor experiences that challenge your limits and expand your horizons.
          </p>

          <div className="flex gap-4 justify-center mt-6">
            <Link
              href="/treks"
              className="bg-[#1E90FF] hover:bg-[#0A75CC] text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              View Treks
            </Link>
            <Link
              href="/about"
              className="border border-[#1E90FF] text-[#1E90FF] hover:bg-[#1E90FF] hover:text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              About Us
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 px-10 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-10 text-[#0A3A60]">
          Why Trek With Us?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-gray-700">

          <div className="p-6 bg-[#EAF6FF] rounded-xl border border-[#1E90FF] shadow">
            <h3 className="text-2xl font-semibold mb-3 text-[#0A3A60]">
              🧭 Experienced Leaders
            </h3>
            <p>
              Our certified trek leaders ensure safety, expertise, and a memorable experience on every trail.
            </p>
          </div>

          <div className="p-6 bg-[#EAF6FF] rounded-xl border border-[#1E90FF] shadow">
            <h3 className="text-2xl font-semibold mb-3 text-[#0A3A60]">
              🏕️ Unmatched Logistics
            </h3>
            <p>
              From permits to campsites—our planning and execution make every trek smooth and hassle-free.
            </p>
          </div>

          <div className="p-6 bg-[#EAF6FF] rounded-xl border border-[#1E90FF] shadow">
            <h3 className="text-2xl font-semibold mb-3 text-[#0A3A60]">
              🌄 Transformational Journeys
            </h3>
            <p>
              Our treks go beyond mountains—they help you grow mentally, emotionally, and physically.
            </p>
          </div>

        </div>

        <div className="mt-14">
          <Link
            href="/treks"
            className="bg-[#1E90FF] hover:bg-[#0A75CC] text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Explore All Treks →
          </Link>
        </div>
      </section>
    </main>
  );
}
