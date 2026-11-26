import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-3">
        
        <Link href="/">
            <Image
                src="/images/logo.png"
                alt="FiDi Hospitality"
                width={180}
                height={60}
                className="h-auto w-[110px]"
        />
        </Link>

      <div className="flex gap-8 text-sm">
        <a href="/">Home</a>
        <a href="/who-we-are">Who We Are</a>
        <a href="/services">Services</a>
        <a href="/venues">Venues</a>
        <a href="/food">Food and Beverage</a>
        <a href="/contact">Contact</a>
      </div>
    </nav>
  );
}