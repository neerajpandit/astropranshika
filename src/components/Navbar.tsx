import { useState } from "react";
import { Link } from "@tanstack/react-router";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[oklch(0.1_0.03_270/0.95)] backdrop-blur-xl border-gold/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6 text-gold animate-twinkle"
            >
              <path d="M12 1.5l2.85 8.76h9.21l-7.45 5.41 2.85 8.76-7.46-5.42-7.46 5.42 2.85-8.76-7.45-5.41h9.21z" />
            </svg>

            <span className="font-cinzel text-xl md:text-2xl font-bold tracking-widest shimmer-text animate-shimmer">
              Pranshika
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="font-cinzel text-sm tracking-wider text-gold transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              to="/services"
              className="font-cinzel text-sm tracking-wider text-gold-light hover:text-gold transition-colors duration-200"
            >
              Services
            </Link>
          </nav>

          {/* Desktop Button */}
          <div className="hidden md:block">
            <a href="tel:+919506525505">
              <button className="font-cinzel text-sm text-black tracking-wider px-5 py-2.5 rounded-sm border border-gold bg-gold text-navy font-semibold hover:shadow-gold transition-all duration-300">
                Book Consultation
              </button>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-gold"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-6 h-6"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden py-4 space-y-4 border-t border-gold/20">
            <Link to="/" className="block text-gold font-cinzel text-sm">
              Home
            </Link>
            <Link
              to="/services"
              className="block text-gold-light font-cinzel text-sm"
            >
              Services
            </Link>
            <a href="tel:+919506525505" className="block w-full">
              <button className="w-full mt-3 font-cinzel text-sm px-5 py-2 rounded-sm border border-gold bg-gold text-navy font-semibold">
                Book Consultation
              </button>
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
