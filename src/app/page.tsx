
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-10 py-6">
        <h1 className="text-xl font-bold tracking-widest">
          FiDi HOSPITALITY
        </h1>

        <div className="flex gap-8 text-sm">
          <a href="#">Home</a>
          <a href="#">Who We Are</a>
          <a href="#">Services</a>
          <a href="#">Venues</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex min-h-[600px] items-center bg-slate-800 px-16 text-white">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-amber-300">
            Hospitality · Venue Management · Events
          </p>

          <h2 className="mb-6 text-6xl font-semibold leading-tight">
            Elevating Spaces.
            <br />
            Creating Experiences.
          </h2>

          <p className="mb-8 max-w-lg text-lg text-gray-200">
            Comprehensive hospitality and venue management
            solutions designed to maximize your space's potential.
          </p>

          <a
            href="#services"
            className="inline-block bg-amber-300 px-8 py-4
            text-sm font-semibold text-slate-900
            transition hover:bg-amber-400"
          >
            EXPLORE OUR SERVICES
          </a>
        </div>
      </section>
    </main>
  );
}
