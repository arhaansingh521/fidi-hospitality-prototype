import Image from "next/image";
import Link from "next/link";

export default function Services() {
  return (
    <main>

      {/* Page Heading */}
      <section className="bg-slate-900 px-10 py-20 text-center">
        <h1 className="mb-4 text-4xl font-semibold text-white">
          Our Services
        </h1>

        <p className="mx-auto max-w-2xl leading-7 text-gray-300">
          Comprehensive hospitality, venue management, and event services
          designed to create exceptional experiences.
        </p>
      </section>

      {/* Services Sections */}
      <section className="px-10 py-16 md:px-16">

        {/* Venues */}
        <div className="grid grid-cols-1 items-center gap-12 py-12 md:grid-cols-2">

          <div className="relative min-h-[350px]">
            <Image
              src="/images/venue-1398x1049.jpg"
              alt="Venue management"
              fill
              className="rounded-lg object-cover"
            />
          </div>

          <div>
            <h2 className="mb-5 text-3xl font-semibold text-slate-900">
              Venues
            </h2>

            <p className="mb-6 leading-7 text-gray-600">
            As your creative partner, we will implement a hospitality and 
            management program that is designed specifically to match the needs of your 
            venue. Providing our partners with a turn-key food and beverage component, 
            along with an event team, allows us to maximize your ROI. Our exclusive venue 
            services include: sales and marketing, operations, and event management.
            Our key partnerships allow us to create a special revenue-sharing platform 
            for our partners, while creating a signature experience through fine dining, 
            celebrated spirits, ambiance, and entertainment.
            </p>

            <Link
              href="/venues"
              className="inline-block rounded bg-amber-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-800"
            >
              Explore Our Venues
            </Link>
          </div>

        </div>

        {/* Hospitality */}
        <div className="grid grid-cols-1 items-center gap-12 py-12 md:grid-cols-2">
        <div>
            <h2 className="mb-5 text-3xl font-semibold text-slate-900">
            Hospitality
            </h2>

            <p className="mb-5 leading-7 text-gray-600">
            We specialize in providing hospitality and event management services
            for both venues and high-profile events. Comprised of a dynamic team,
            our expertise and precision provide our partners with an efficient
            business model to increase revenue at their venues.
            </p>

            <p className="leading-7 text-gray-600">
            We provide the knowledge and experience needed to achieve your
            company's goals. Our hospitality team is supported directly by our
            event team, ensuring seamless execution of event services.
            </p>
        </div>

        {/* Image */}
        <div className="relative min-h-[350px]">
            <Image
            src="/images/hospitality-stairs.jpg"
            alt="Hospitality services"
            fill
            className="rounded-lg object-cover"
            />
        </div>

        </div>
        {/* Sales & Marketing */}
        <div className="grid grid-cols-1 items-center gap-12 py-12 md:grid-cols-2">

        {/* Image */}
        <div className="relative min-h-[350px]">
            <Image
            src="/images/marketing2.jpg"
            alt="Sales and marketing services"
            fill
            className="rounded-lg object-cover"
            />
        </div>
        <div>
            <h2 className="mb-5 text-3xl font-semibold text-slate-900">
            Sales & Marketing
            </h2>

            <p className="mb-5 leading-7 text-gray-600">
            We are equipped with an in-house team of talented graphic designers
            and skilled web developers. Our team offers a variety of marketing
            and event services, including web design, SEO, digital marketing,
            e-commerce, printing services, brochure design, event branding,
            photography, and video services.
            </p>

            <p className="leading-7 text-gray-600">
            Our team markets your venue through a blend of digital and print
            methods. From online advertising on platforms like Facebook,
            Instagram, and Google to developing dedicated websites for your
            venue, we use a variety of strategies to attract potential clients.
            We also utilize printed materials, including flyers, brochures,
            and postcards.
            </p>
        </div>

        </div>
        {/* Culinary Experience */}
        <div className="grid grid-cols-1 items-center gap-12 py-12 md:grid-cols-2">
        <div>
            <h2 className="mb-5 text-3xl font-semibold text-slate-900">
            Culinary Experience
            </h2>

            <p className="mb-5 leading-7 text-gray-600">
            Our inspired gourmet catering partner, Tardi's Catering, is a
            creative food studio that delivers a first-class dining experience
            for guests at both corporate and private events. Developing an
            exciting food experience for our guests requires much more than
            simply satisfying an appetite.
            </p>

            <p className="mb-6 leading-7 text-gray-600">
            The culinary team at Tardi's Catering specializes in designing
            menus that use the freshest ingredients and are accompanied by
            a variety of fun props and décor accents. Our catering services
            can accommodate any size, theme, or individual requirement,
            in virtually any location.
            </p>

            <Link
            href="/catering"
            className="inline-block rounded bg-amber-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-800"
            >
            Explore Catering
            </Link>
        </div>

        {/* Image */}
        <div className="relative min-h-[350px]">
            <Image
            src="/images/catering.jpg"
            alt="Catering and culinary experience"
            fill
            className="rounded-lg object-cover"
            />
        </div>

        </div>
        {/* Decor & Design */}
        <div className="grid grid-cols-1 items-center gap-12 py-12 md:grid-cols-2">

        {/* Image */}
        <div className="relative min-h-[350px]">
            <Image
            src="/images/design.jpg"
            alt="Event design and decor"
            fill
            className="rounded-lg object-cover"
            />
        </div>
        <div>
            <h2 className="mb-5 text-3xl font-semibold text-slate-900">
            Decor & Design
            </h2>

            <p className="mb-5 leading-7 text-gray-600">
            From event design and development to onsite coordination, we are
            devoted to producing highly successful and exciting events.
            Whether it's creating a vision or helping bring one to life,
            we work with our clients every step of the way.
            </p>

            <p className="leading-7 text-gray-600">
            Our design team specializes in creative floral design and unique
            décor elements. We fulfill a wide range of event needs through
            our variety of design services. Our exclusive inventory of décor
            and event rentals allows us to provide clients with a fresh look
            for their special events across a wide range of styles.
            </p>
        </div>

        </div>
      </section>

    </main>
  );
}