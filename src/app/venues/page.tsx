"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Venues() {
    const venueImages = [
        "/images/unique-venues-body.jpg",
        "/images/venue-1398x1049.jpg",
        "/images/48.avif",
        "/images/mezzanine.avif",
      ];
      
      const [currentImage, setCurrentImage] = useState(0);
      
      useEffect(() => {
        const interval = setInterval(() => {
          setCurrentImage((previousImage) =>
            (previousImage + 1) % venueImages.length
          );
        }, 5000);
      
        return () => clearInterval(interval);
      }, []);
      const venues = [
        {
          name: "48 Wall Street",
          logo: "/images/48-wall-logo.png",
          description: "Located in the heart of NYC’s Financial District, 48 Wall Street occupies three floors of a 1927 former historic bank.",
          website: "https://www.48wallnyc.com/",
        },
        {
          name: "FiDi Mezzanine",
          logo: "/images/FIDIMezzanine.avif",
          description: "Step into a space where industrial-chic design meets Financial District energy at The Mezzanine, FiDi’s most stylish event venue located at 55 Broadway.",
          website: "https://www.fidimezzanine.com/",
        },
        {
          name: "Artistry",
          logo: "/images/artistry.png",
          description: "The Artistry is situated on 145 acres and occupies an elegant Georgian style estate grounds.",
          website: "https://www.eventsatartistry.com/",
        },
        {
            name: "60 Pine",
            logo: "/images/60-pine-logo.svg",
            description: "Situated in the vibrant core of the Financial District, 60 Pine is a premier landmark venue radiating authentic historic charm.",
            website: "https://www.60pineevents.com/",
        },
        {
            name: "The 1912",
            logo: "/images/the-1912-logo.svg",
            description: "The 1912 is a hidden piece of Hudson Valley history. The building on Market Street and Church Street has retained much of its original architecture from the 1900s.",
            website: "https://www.1912events.com/",
        },
        {
            name: "Midtown Veranda",
            logo: "/images/midtown-veranda-logo.svg",
            description: "Midtown Veranda is an open-air rooftop event space with a 360-degree view of Miami.",
            website: "https://www.midtownveranda.com/",
        },
        {
            name: "The Loft",
            logo: "/images/loft-logo.svg",
            description: "The Loft is a unique space consisting of three loft spaces and a rooftop deck.",
            website: "https://www.lofteventsnyc.com/",
        },
        {
            name: "Corporate Conference Center",
            logo: "/images/con-logo.svg",
            description: "Well equipped conference center conveniently located in the heart of Times Square, NYC.",
            website: "https://www.corporateconferencecenter.com/",
        },
        {
            name: "The Studios",
            logo: "/images/daylight-studio-logo.svg",
            description: "With over 13,000 sq ft, in the heart of the vibrant Hudson Yards, The Studios is the perfect destination to host your next event.",
            website: "https://www.thestudiosevents.com/",
        },
        {
            name: "30 Wall Street",
            logo: "/images/30WallStreetLogo.svg",
            description: "30 Wall Street, once home to the US assay office and several banks, now offers over 25,000 sq ft of space for a wide variety of events.",
            website: "https://www.30wallnyc.com/",
        },
      ];
  return (
    <main>

      {/* Venue Management Introduction */}
      <section className="grid grid-cols-1 gap-12 px-10 py-24 md:grid-cols-2 md:px-16">

        {/* Text */}
        <div className="flex flex-col justify-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
            Venue Management
          </p>

          <h1 className="mb-6 text-4xl font-semibold leading-tight text-slate-900">
            Bringing Venues to Their Full Potential
          </h1>

          <p className="leading-7 text-gray-600">
          As a property owner and manager, FiDi Hospitality is renowned for its exceptional venue management services. 
          Whether it’s hosting global events or fulfilling special client requests, we leverage our expertise in facilities 
          and event management for numerous clients. Our key partnerships allow us to create a 
          special revenue-sharing platform for our partners, while creating a signature experience through fine 
          dining, celebrated spirits, ambiance, and entertainment.
          </p>
        </div>

        {/* Image Slideshow */}
        <div className="relative min-h-[400px] overflow-hidden rounded-lg">

        {venueImages.map((image, index) => (
            <Image
            key={image}
            src={image}
            alt="Hospitality venue"
            fill
            priority={index === 0}
            className={`object-cover transition-opacity duration-1000 ${
                currentImage === index ? "opacity-100" : "opacity-0"
            }`}
            />
        ))}

        </div>

      </section>

      {/* Our Venues Section */}
      <section className="bg-gray-50 px-10 py-24 md:px-16">

      {/* Heading and Description */}
      <div className="mx-auto mb-16 max-w-3xl text-center">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
          Our Portfolio
          </p>

          <h2 className="mb-6 text-4xl font-semibold text-slate-900">
          Our Venues
          </h2>

          <p className="leading-7 text-gray-600">
          We represent a collection of truly unique venues, each offering a
          distinct setting for your next event. Whether you're planning a
          small, intimate gathering or a major celebration, our portfolio
          includes a diverse range of styles and sizes. Our curated spaces,
          including historic landmarks, modern lofts, and contemporary
          galleries, are chosen to ensure every occasion is elevated and memorable.
          </p>

      </div>

        {/* Venue Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

        {venues.map((venue) => (

            <a
            key={venue.name}
            href={venue.website}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-64 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

            {/* Venue Logo */}
            <Image
                src={venue.logo}
                alt={venue.name}
                width={250}
                height={150}
                className="max-h-32 w-full object-contain transition duration-300 group-hover:scale-105"
            />

            {/* Hover Description */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 p-6 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">

                <h3 className="mb-3 text-xl font-semibold text-white">
                {venue.name}
                </h3>

                <p className="text-sm leading-6 text-gray-200">
                {venue.description}
                </p>

                <span className="mt-4 text-sm font-semibold uppercase tracking-wider text-amber-400">
                Visit Website →
                </span>

            </div>

            </a>

        ))}

        </div>

    </section>

    </main>
  );
}