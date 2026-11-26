import Image from "next/image";
export default function Catering() {
  return (
    <main>
      {/* Page Introduction */}
      <section className="bg-slate-900 px-10 py-20 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
          Our Partners
        </p>

        <h1 className="mb-4 text-4xl font-semibold text-white">
          Meet Our Food and Beverage Partners
        </h1>

        <h2 className="mb-6 text-xl font-medium text-white">
          Food and beverage options designed to delight every palate.
        </h2>

        <p className="mx-auto max-w-4xl leading-8 text-white">
          Our inspired food and beverage partners deliver a satisfying and fun
          dining experience for guests at both corporate and private events.
          Developing an exciting food and beverage component for our events
          requires much more than just satisfying an appetite. That's why we
          offer a variety of distinct culinary experiences. From our gourmet
          catering team—renowned for exquisite menus and impeccable
          presentation—to a mobile cannoli maker that adds a playful,
          interactive sweet touch, we've got every taste covered. And for an
          extra layer of personalization, our build-your-own charcuterie
          station invites guests to curate their own savory creations!
        </p>
      </section>
        {/* Tardi's Catering */}
        <section className="mx-10 my-12 rounded-lg border border-gray-200 px-10 py-16 shadow-sm md:mx-16 md:px-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
            <Image
                src="/images/tardis-logo-new.png"
                alt="Tardi's Catering"
                width={250}
                height={120}
                className="mb-8 h-24 w-auto object-contain"
            />

            <h2 className="mb-4 text-3xl font-semibold text-slate-900">
                Tardi's Catering
            </h2>

            <h3 className="mb-5 text-lg font-medium text-slate-700">
                Indulge in a Gourmet Dining Experience at Your Next Event
            </h3>

            <p className="mb-8 leading-7 text-gray-600">
                Tardi’s Catering combines creative menu planning with a passion
                for exceptional service to create exquisite dining experiences
                for all occasions. Our impeccable catering services will ensure
                that every aspect of your event is infused with culinary excellence.
            </p>

            <a
                href="https://www.tardiscatering.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded bg-amber-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-amber-800"
            >
                Visit Website
            </a>
            </div>
            <div className="relative h-[400px] w-full overflow-hidden rounded-lg">
            <Image
                src="/images/tardi-gallery-1wm.jpg"
                alt="Tardi's Catering"
                fill
                className="object-cover"
            />
            </div>

        </div>
        </section>
        {/* Holy Cannoli */}
        <section className="mx-10 my-12 rounded-lg border border-gray-200 px-10 py-16 shadow-sm md:mx-16 md:px-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="relative h-[400px] w-full overflow-hidden rounded-lg">
            <Image
                src="/images/holy-gallery-2.jpg"
                alt="Holy Cannoli"
                fill
                className="object-cover"
            />
            </div>
            <div>
            <Image
                src="/images/holycanoli.png"
                alt="Holy Cannoli"
                width={250}
                height={120}
                className="mb-8 h-24 w-auto object-contain"
            />

            <h2 className="mb-4 text-3xl font-semibold text-slate-900">
                Holy Cannoli
            </h2>

            <h3 className="mb-5 text-lg font-medium text-slate-700">
                Bringing a Taste of Italy to Your Next Event, One Fresh Cannoli at a Time!
            </h3>

            <p className="mb-8 leading-7 text-gray-600">
                Give your guests a memorable experience with Holy Cannoli! Their
                mobile cannoli station allows each person to choose their favorite
                toppings to create a unique and personalized dessert. Holy Cannoli
                brings the fun and sweetness to your celebration.
            </p>

            <a
                href="https://www.holycannoliusa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded bg-amber-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-amber-800"
            >
                Visit Website
            </a>
            </div>
        </div>
        </section>
        {/* Grazing With Grace */}
        <section className="mx-10 my-12 rounded-lg border border-gray-200 px-10 py-16 shadow-sm md:mx-16 md:px-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
            <Image
                src="/images/grazing-logo.png"
                alt="Grazing With Grace"
                width={250}
                height={120}
                className="mb-8 h-24 w-auto object-contain invert"
            />

            <h2 className="mb-4 text-3xl font-semibold text-slate-900">
                Grazing With Grace
            </h2>

            <h3 className="mb-5 text-lg font-medium text-slate-700">
                Elevate Your Celebration with Handcrafted Artisanal Charcuterie!
            </h3>

            <p className="mb-8 leading-7 text-gray-600">
                Make your event unforgettable with our custom charcuterie service.
                Our expert attendant crafts personalized boards with gourmet cheeses,
                cured meats, and fresh accompaniments. Add a touch of elegance and
                a unique experience that will leave your guests raving.
            </p>

            <a
                href="https://www.grazingwithgrace.co"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded bg-amber-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-amber-800"
            >
                Visit Website
            </a>
            </div>
            <div className="relative h-[400px] w-full overflow-hidden rounded-lg">
            <Image
                src="/images/grazing-gallery-2.jpg"
                alt="Grazing with Grace"
                fill
                className="object-cover"
            />
            </div>

        </div>
        </section>
        {/* Infuso Pops */}
        <section className="mx-10 my-12 rounded-lg border border-gray-200 px-10 py-16 shadow-sm md:mx-16 md:px-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="relative h-[400px] w-full overflow-hidden rounded-lg">
            <Image
                src="/images/infuso-gallery-2.jpg"
                alt="Infuso Pops"
                fill
                className="object-cover"
            />
            </div>
            <div>
            <Image
                src="/images/infuso.png"
                alt="Infuso Pops"
                width={250}
                height={120}
                className="mb-8 h-24 w-auto object-contain"
            />

            <h2 className="mb-4 text-3xl font-semibold text-slate-900">
                Infuso Pops
            </h2>

            <h3 className="mb-5 text-lg font-medium text-slate-700">
                Inspired Gourmet Alcohol Infused Desserts
            </h3>

            <p className="mb-8 leading-7 text-gray-600">
                America’s chillest dessert is brought to life by Infuso Pops. Their
                signature alcohol-infused pops go beyond ordinary gelato, offering
                a cool and laid-back indulgence. They also serve up delicious
                alcohol-infused cotton candy, adding a sweet and spirited twist to
                any occasion. Impress your guests with these one-of-a-kind treats,
                guaranteed to be a huge hit at your next event.
            </p>

            <a
                href="https://www.infusopops.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded bg-amber-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-amber-800"
            >
                Visit Website
            </a>
            </div>

        </div>
        </section>
        {/* Tardi's Coffee Cafe */}
        <section className="mx-10 my-12 rounded-lg border border-gray-200 px-10 py-16 shadow-sm md:mx-16 md:px-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
            <Image
                src="/images/tardis-cafe.png"
                alt="Tardi's Coffee Cafe"
                width={250}
                height={120}
                className="mb-8 h-24 w-auto object-contain"
            />

            <h2 className="mb-4 text-3xl font-semibold text-slate-900">
                Tardi's Coffee Cafe
            </h2>

            <h3 className="mb-5 text-lg font-medium text-slate-700">
                Local Food for Global Tastes
            </h3>

            <p className="mb-8 leading-7 text-gray-600">
                Experience the charm of our Tardi’s Piaggio Ape mobile coffee
                cafe—a unique culinary adventure on wheels. Savor the rich aroma
                of freshly brewed coffee, enjoy a curated selection of teas and
                refreshing drinks, and indulge in a menu that features everything
                from delicious breakfast sandwiches to tasty snacks throughout
                the day.
            </p>
            </div>
            <div className="relative h-[400px] w-full overflow-hidden rounded-lg">
            <Image
                src="/images/tardis-cart1n.jpg"
                alt="Tardi's Coffee Cafe"
                fill
                className="object-cover"
            />
            </div>

        </div>
        </section>
    </main>
  );
}