import Image from "next/image";

export default function Footer() {
    return (
      <footer className="bg-slate-950 px-10 py-12 text-white">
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
                <li><a href="/food" className="hover:text-white">Food and Beverage</a></li>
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
    );
  }