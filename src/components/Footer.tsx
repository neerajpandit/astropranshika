import { Link } from "@tanstack/react-router";
import { Star, Phone, Mail, MapPin } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-black/40 border-t border-gold/10 pt-16 pb-8">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        {/* Brand Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-gold fill-current" />
            <span className="font-cinzel text-lg font-bold tracking-widest uppercase">
              Pranshika
            </span>
          </div>
          <p className="font-cormorant italic text-white/50 text-lg leading-relaxed">
            "Guiding your destiny through the wisdom of the stars"
          </p>
          <p className="text-xs text-white/40 leading-relaxed max-w-xs">
            Pranshika Tripathi — Vedic Astrologer with 15+ years of experience
            helping thousands find clarity and purpose.
          </p>
        </div>

        {/* Quick Links Column */}
        <div className="md:pl-12">
          <h4 className="font-cinzel text-gold text-xs tracking-widest uppercase mb-6">
            Quick Links
          </h4>
          <ul className="space-y-4 font-cormorant text-white/60 text-lg">
            <li>
              <Link to="/" className="hover:text-gold transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="hover:text-gold transition-colors"
              >
                Services
              </Link>
            </li>
            <li>
              <button className="hover:text-gold transition-colors">
                Contact
              </button>
            </li>
          </ul>
        </div>

        {/* Connect Column */}
        <div>
          <h4 className="font-cinzel text-gold text-xs tracking-widest uppercase mb-6">
            Connect
          </h4>
          <ul className="space-y-4 text-xs text-white/60 tracking-wider">
            <li className="flex items-center gap-3">
              <SiWhatsapp className="text-gold w-4 h-4" /> +91 7408231501
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-gold w-4 h-4" /> +91 9506525505
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-gold w-4 h-4" /> pranshikatripathi@gmail.com
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="text-gold w-4 h-4" /> Sohawal, kaanta chauraha,
              ayodhya city 224123 India
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Line */}
      <div className="container mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/30 uppercase tracking-[0.3em]">
        <p>© 2026 Pranshika. All rights reserved.</p>
        <p className="text-sm text-white/60">
          Built with ✦ by{" "}
          <a
            href="https://www.linkedin.com/in/neeraj-pandey-/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:text-gold-light transition-colors duration-200 font-medium"
          >
            Neeraj Pandey
          </a>
        </p>
      </div>
    </footer>
  );
}
