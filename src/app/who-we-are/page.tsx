import Image from "next/image";

export default function WhoWeAre() {
    const reasons = [
        {
          title: "We Understand",
          description: "We have our pulse on the ever-changing hospitality scene.",
          image: "/images/icon_brain-gold.png",
        },
        {
          title: "Long-Term Perspective",
          description: "We pride ourselves on being a relationship-based company.",
          image: "/images/icon_road-gold.png",
        },
        {
          title: "Industry Relationships",
          description: "We leverage long-standing relationships throughout the industry.",
          image: "/images/icon_handshake-gold.png",
        },
        {
          title: "Recruitment Expertise",
          description: "We execute effective recruitment strategies to build strong teams.",
          image: "/images/icon_recruit-gold.png",
        },
        {
          title: "Education & Communication",
          description: "We ensure the entire team is moving toward a common goal.",
          image: "/images/icon_education-gold.png",
        },
        {
          title: "End-to-End Service",
          description: "We provide comprehensive support from start to finish.",
          image: "/images/icon_service-gold.png",
        },
      ];
  return (
    <main className="min-h-screen bg-white">

      {/* Page Hero */}
      <section className="relative flex h-[450px] items-center justify-center">

        <Image
          src="/images/hospitality-stairs.jpg"
          alt="FiDi Hospitality"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 text-center text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em]">
            Get to Know Us
          </p>

          <h1 className="text-5xl font-semibold">
            Who We Are
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg">
            Discover the people, passion, and vision behind
            FiDi Hospitality.
          </p>
        </div>

      </section>

        {/* Meet FiDi Hospitality */}
    <section className="grid grid-cols-1 gap-12 px-10 py-24 md:grid-cols-2 md:px-16">

    {/* Text */}
    <div className="flex flex-col justify-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
        Meet FiDi Hospitality
        </p>

        <h2 className="mb-6 text-4xl font-semibold leading-tight text-slate-900">
        Experience. Expertise. Exceptional Hospitality.
        </h2>

        <p className="mb-6 leading-7 text-gray-600">
        FiDi Hospitality is a full-service event management,
        venue management, and hospitality agency dedicated
        to creating signature experiences for our clients.
        </p>

        <p className="leading-7 text-gray-600">
        With over 30 years of experience in the hospitality
        industry, we bring the knowledge, resources, and
        industry expertise needed to help venues succeed.
        Through comprehensive management and marketing
        strategies, we help our partners increase revenue,
        optimize operations, and reduce the cost of doing business.
        </p>
    </div>

    {/* Image */}
    <div className="relative min-h-[400px]">
        <Image
        src="/images/puzzle.png"
        alt="Hospitality venue"
        fill
        className="rounded-lg object-contain"
        />
    </div>
    </section>
    {/* Why Partner With Us */}
<section className="bg-slate-50 px-10 py-24 md:px-16">

  <div className="mx-auto max-w-6xl">

    {/* Section Heading */}
    <div className="mb-16 text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
        The FiDi Difference
      </p>

      <h2 className="text-4xl font-semibold text-slate-900">
        Why Partner With Us
      </h2>

      <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
        Our experience, industry knowledge, and commitment
        to relationships allow us to deliver exceptional
        results for our partners.
      </p>
    </div>

    {/* Reason Cards */}
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

      {reasons.map((reason) => (
        <div
          key={reason.title}
          className="border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
        <div className="mb-6 flex h-14 w-14 items-center justify-center">
            <Image
                src={reason.image}
                alt=""
                width={48}
                height={48}
                className="object-contain"
            />
            </div>

          <h3 className="mb-4 text-xl font-semibold text-slate-900">
            {reason.title}
          </h3>

          <p className="leading-7 text-gray-600">
            {reason.description}
          </p>
        </div>
      ))}

    </div>

  </div>

</section>
    </main>
  );
}