"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
export default function Home() {
  const venues = [
    {
      name: "Corporate Conference Center",
      category: "Corporate Event Space",
      description: "A Well Equipped Conference Center in the Heart of Times Square, NYC.",
      image: "/images/ccc.jpg"
    },
    {
      name: "48 Wall Street Events",
      category: "Private Events",
      description: "Historic Event Venue in Lower Manhattan.",
      image: "/images/48.avif"
    },
    {
      name: "FiDi Mezzanine",
      category: "Private Events",
      description: "Manhattan's Premier Event Venue in the Financial District.",
      image: "/images/mezzanine.avif"
    }
  ];
  const heroImages = [
    "/images/catering.jpg",
    "/images/design.jpg",
    "/images/unique-venues-body.jpg",
    "/images/venue-1398x1049.jpg",
  ];
  const [currentImage, setCurrentImage] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((previousImage) =>
        (previousImage + 1) % heroImages.length
      );
    }, 5000);
  
    return () => clearInterval(interval);
  }, [heroImages.length]);
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-10 py-3">
        <Image
        src="/images/logo.png"
        alt="FiDi Hospitality"
        width={180}
        height={60}
        className="h-auto w-[110px]"
        />

        <div className="flex gap-8 text-sm">
          <a href="#">Home</a>
          <a href="#">Who We Are</a>
          <a href="#">Services</a>
          <a href="#">Venues</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      {/* Hero */}
<section className="relative flex min-h-[600px] items-center justify-center overflow-hidden">

{/* Background slideshow */}
{heroImages.map((image, index) => (
  <Image
    key={image}
    src={image}
    alt="FiDi Hospitality venue"
    fill
    priority={index === 0}
    className={`object-cover transition-opacity duration-1000 ${
      currentImage === index ? "opacity-100" : "opacity-0"
    }`}
  />
))}

{/* Dark overlay */}
<div className="absolute inset-0 bg-black/50"></div>

{/* Hero content */}
<div className="relative z-10 px-6 text-center text-white">
  <h1 className="text-5xl font-bold">
    Elevating Spaces. Creating Experiences.
  </h1>

  <p className="mt-6 text-lg">
    Thoughtful hospitality management and unforgettable experiences.
  </p>

  <a href="#services" className="mt-8 inline-block bg-white px-8 py-3 text-black">
    Explore Our Services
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

<div className="relative h-[400px] w-full">
<Image
  src="/images/hospitality-stairs.jpg"
  alt="FiDi Hospitality"
  fill
  className="object-cover rounded-lg"
/>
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
{/* Venues Section */}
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
          {/* Venue Image */}
          <div className="relative h-64 overflow-hidden">
          <Image
            src={venue.image}
            alt={venue.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
         />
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
      <Image
      src="/images/logo-white-200h.png"
      alt="FiDi Hospitality"
      width={180}
      height={60}
      className="h-auto w-[110px]"
      />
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
