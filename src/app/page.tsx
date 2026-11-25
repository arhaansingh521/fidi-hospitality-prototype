
export default function Home() {
  const venues = [
    {
      name: "Corporate Conference Center",
      category: "Corporate Event Space",
      description: "A Well Equipped Conference Center in the Heart of Times Square, NYC."
    },
    {
      name: "48 Wall Street Events",
      category: "Private Events",
      description: "Historic Event Venue in Lower Manhattan."
    },
    {
      name: "FiDi Mezzanine",
      category: "Private Events",
      description: "Manhattan's Premier Event Venue in the Financial District."
    }
  ];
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

{/* About Section */}
<section className="grid grid-cols-1 md:grid-cols-2 gap-12 px-10 md:px-16 py-24">
  <div className="flex flex-col justify-center">
    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
      Who We Are
    </p>

    <h2 className="mb-6 text-4xl font-semibold leading-tight text-slate-900">
      Bringing exceptional hospitality to every space.
    </h2>

    <p className="mb-6 leading-7 text-gray-600">
      FiDi Hospitality works with venues to create memorable
      experiences through thoughtful management, innovative
      concepts, and exceptional service.
    </p>

    <a
      href="#about"
      className="w-fit border-b-2 border-amber-600 pb-2
      text-sm font-semibold text-slate-900
      transition hover:text-amber-700"
    >
      LEARN MORE ABOUT US →
    </a>
  </div>

  <div className="flex min-h-[350px] items-center justify-center bg-slate-200">
    <p className="text-sm uppercase tracking-widest text-slate-500">
      About Image Placeholder
    </p>
  </div>
</section>

{/* Services Section */}
<section id="services" className="bg-slate-50 px-10 py-24 md:px-16">
  <div className="mx-auto max-w-6xl">
    <div className="mb-12 text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
        What We Do
      </p>

      <h2 className="text-4xl font-semibold text-slate-900">
        Our Services
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-gray-600">
        From daily operations to long-term strategy, we help
        venues reach their full potential.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      {[
        {
          title: "Venue Management",
          description:
            "Comprehensive operational management tailored to each venue."
        },
        {
          title: "Hospitality & Events",
          description:
            "Creating memorable guest experiences through exceptional service."
        },
        {
          title: "Marketing & Strategy",
          description:
            "Building venue identity and driving business growth."
        }
      ].map((service) => (
        <div
          key={service.title}
          className="border border-gray-200 bg-white p-8
          transition hover:-translate-y-1 hover:shadow-lg"
        >
          <h3 className="mb-4 text-xl font-semibold text-slate-900">
            {service.title}
          </h3>

          <p className="leading-7 text-gray-600">
            {service.description}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>
<section className="px-10 py-24 md:px-16">
  <div className="mx-auto max-w-6xl">
    <div className="mb-12">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
        Our Portfolio
      </p>

      <h2 className="text-4xl font-semibold text-slate-900">
        Discover Our Venues
      </h2>

      <p className="mt-4 max-w-2xl leading-7 text-gray-600">
        Every space has a story. Explore the venues where we
        bring hospitality, creativity, and exceptional experiences together.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      {venues.map((venue) => (
        <div
          key={venue.name}
          className="group overflow-hidden border border-gray-200 bg-white"
        >
          {/* Image Placeholder */}
          <div className="flex h-64 items-center justify-center bg-slate-200 transition group-hover:bg-slate-300">
            <span className="text-sm uppercase tracking-widest text-slate-500">
              Venue Image
            </span>
          </div>

          {/* Venue Information */}
          <div className="p-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              {venue.category}
            </p>

            <h3 className="mb-3 text-2xl font-semibold text-slate-900">
              {venue.name}
            </h3>

            <p className="mb-6 leading-7 text-gray-600">
              {venue.description}
            </p>

            <a
              href="#contact"
              className="text-sm font-semibold text-slate-900 transition hover:text-amber-700"
            >
              LEARN MORE →
            </a>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* Contact Section */}
<section id="contact" className="bg-slate-800 px-10 py-24 text-white md:px-16">
  <div className="mx-auto max-w-4xl text-center">
    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
      Let's Work Together
    </p>

    <h2 className="mb-6 text-4xl font-semibold md:text-5xl">
      Ready to elevate your venue?
    </h2>

    <p className="mx-auto mb-10 max-w-2xl leading-7 text-gray-300">
      Whether you're looking to transform a space, enhance operations,
      or create unforgettable guest experiences, we'd love to hear from you.
    </p>

    <a
      href="/contact"
      className="inline-block bg-amber-300 px-8 py-4
      text-sm font-semibold text-slate-900
      transition hover:bg-amber-400"
    >
      GET IN TOUCH
    </a>
  </div>
</section>

{/* Footer */}
<footer className="bg-slate-950 px-10 py-12 text-white md:px-16">
  <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row">
    <div>
      <h2 className="mb-4 text-xl font-bold tracking-widest">
        FiDi HOSPITALITY
      </h2>

      <p className="max-w-sm text-sm leading-6 text-gray-400">
        Creating exceptional hospitality experiences through
        thoughtful venue management and service.
      </p>
    </div>

    <div>
      <h3 className="mb-4 font-semibold">Explore</h3>

      <ul className="space-y-2 text-sm text-gray-400">
        <li><a href="/" className="hover:text-white">Home</a></li>
        <li><a href="/about" className="hover:text-white">Who We Are</a></li>
        <li><a href="/services" className="hover:text-white">Services</a></li>
        <li><a href="/venues" className="hover:text-white">Venues</a></li>
        <li><a href="/contact" className="hover:text-white">Contact</a></li>
      </ul>
    </div>
  </div>

  <div className="mx-auto mt-10 max-w-6xl border-t border-gray-800 pt-6">
    <p className="text-xs text-gray-500">
      © {new Date().getFullYear()} FiDi Hospitality. All rights reserved.
    </p>
  </div>
</footer>
    </main>
  );
}
