import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  Star,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Heart,
  Briefcase,
  TrendingUp,
  Circle,
  Hash,
  Layers,
  Gem,
  Quote,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import CelestialBackground from "../components/CelestialBackground";
import StarRating from "../components/StarRating";
import pranshikaImg from "../assets/pranshika.jpeg";

const services = [
  {
    name: "Birth Chart Analysis",
    icon: Star,
    desc: "Decode your cosmic blueprint",
  },
  {
    name: "Marriage Compatibility",
    icon: Heart,
    desc: "Find your destined partner",
  },
  { name: "Career Guidance", icon: Briefcase, desc: "Align career with stars" },
  {
    name: "Business Astrology",
    icon: TrendingUp,
    desc: "Prosper with cosmic timing",
  },
  {
    name: "Horoscope Reading",
    icon: Circle,
    desc: "Daily & monthly forecasts",
  },
  { name: "Numerology", icon: Hash, desc: "Unlock the power of numbers" },
  { name: "Tarot Reading", icon: Layers, desc: "Reveal hidden truths" },
  {
    name: "Gemstone Consultation",
    icon: Gem,
    desc: "Harness gemstone energies",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    quote:
      "Pranshika's birth chart analysis was incredibly accurate. He predicted major life events with stunning precision.",
    service: "Birth Chart Analysis",
  },
  {
    name: "Amit Patel",
    location: "Ahmedabad",
    rating: 5,
    quote:
      "The marriage compatibility reading was eye-opening. Pranshika identified strengths and challenges we hadn't even noticed.",
    service: "Marriage Compatibility",
  },
  {
    name: "Sneha Reddy",
    location: "Hyderabad",
    rating: 5,
    quote:
      "The insights about my life path number were profound and the gemstone recommendation has brought positive changes.",
    service: "Numerology & Gemstone",
  },
];

export default function Home() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ── HERO SECTION (Updated to Match Image) ── */}
      <CelestialBackground
        variant="hero"
        className="min-h-screen flex items-center overflow-hidden"
      >
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-[90px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div className="order-2 lg:order-1 space-y-8">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-cinzel tracking-[0.3em] uppercase"
                style={{
                  borderColor: "oklch(0.55 0.08 75 / 0.5)",
                  color: "oklch(0.78 0.12 75)",
                  background: "oklch(0.78 0.12 75 / 0.08)",
                }}
              >
                <Star className="w-3 h-3 fill-current" />
                Vedic Astrology Expert
              </div>

              <h1 className="font-cinzel text-6xl sm:text-7xl lg:text-8xl font-bold leading-[0.85] tracking-tighter">
                <span className="shimmer-text">Pranshika</span>
                <br />
                <span className="shimmer-text">Tripathi</span>
              </h1>

              <p
                className="font-cormorant text-2xl italic pl-6 border-l-2"
                style={{
                  color: "oklch(0.78 0.12 75)",
                  borderColor: "oklch(0.78 0.12 75 / 0.3)",
                }}
              >
                "The stars do not lie — they guide those who seek"
              </p>

              <p
                className="text-lg leading-relaxed max-w-lg font-cinzel"
                style={{ color: "oklch(0.72 0.04 85)" }}
              >
                With{" "}
                <strong style={{ color: "oklch(0.92 0.02 85)" }}>
                  15+ years of experience
                </strong>{" "}
                in Vedic Astrology, Pranshika has guided over{" "}
                <strong style={{ color: "oklch(0.92 0.02 85)" }}>
                  10,000+ clients
                </strong>{" "}
                across India and abroad.
              </p>

              {/* Stats */}
              <div
                className="flex gap-10 py-6 border-y"
                style={{ borderColor: "oklch(0.55 0.08 75 / 0.2)" }}
              >
                {[
                  { value: "15+", label: "Years Experience" },
                  { value: "10K+", label: "Clients Guided" },
                  { value: "98%", label: "Satisfaction Rate" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="font-cinzel text-2xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div
                      className="text-[10px] tracking-widest uppercase opacity-50"
                      style={{ color: "oklch(0.78 0.12 75)" }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={scrollToContact}
                  className="font-cinzel text-xs font-bold tracking-widest px-10 py-4 transition-all duration-300 shadow-lg hover:brightness-110"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.78 0.12 75), oklch(0.65 0.10 60))",
                    color: "oklch(0.12 0.025 265)",
                  }}
                >
                  Book Consultation
                </button>
                <Link
                  to="/services"
                  className="font-cinzel text-xs tracking-widest px-10 py-4 border transition-all duration-300 flex items-center gap-2 hover:bg-white/5"
                  style={{
                    borderColor: "oklch(0.55 0.08 75 / 0.5)",
                    color: "white",
                  }}
                >
                  View Services <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Portrait - Updated to match Image frame and badge */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end pr-8">
              <div className="relative group">
                {/* Background Orbit Circles */}

                {/* Image Frame */}
                <div
                  className="absolute -inset-3 rounded-full border-2 opacity-40 animate-float"
                  style={{ borderColor: "oklch(0.78 0.12 75 / 0.5)" }}
                />
                <div className="relative p-3 border border-white/10">
                  <div className="relative w-72 h-96 sm:w-80 sm:h-[450px] lg:w-[420px] lg:h-[550px] border border-gold/30 bg-black overflow-hidden rounded-2xl">
                    <img
                      src={pranshikaImg}
                      alt="Pranshika Tripathi - Vedic Astrologer"
                      className="relative z-10 w-full h-full object-cover rounded-2xl border-2"
                      style={{
                        borderColor: "oklch(0.55 0.08 75 / 0.6)",
                        boxShadow:
                          "0px 0px 40px oklch(0.78 0.12 75 / 0.2), 0px 20px 60px oklch(0.08 0.04 275 / 0.8)",
                      }}
                    />

                    {/* Slanted Overlapping Badge */}
                    <div
                      className="absolute bottom-10 -left-6 px-6 py-2 shadow-2xl transform -rotate-3 z-20 font-cinzel font-bold text-[10px] tracking-widest"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.78 0.12 75), oklch(0.65 0.10 60))",
                        color: "oklch(0.12 0.025 265)",
                      }}
                    >
                      {/* ✦ Certified Jyotish Acharya */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </CelestialBackground>

      {/* ── SERVICES SECTION ── */}
      <CelestialBackground variant="section">
        <section className="container mx-auto px-4 py-24">
          <div className="text-center mb-16 space-y-4">
            <Star
              className="w-6 h-6 mx-auto mb-2 opacity-50"
              style={{ color: "oklch(0.78 0.12 75)" }}
            />
            <h2 className="font-cinzel text-4xl font-bold tracking-widest uppercase text-white">
              Sacred <span className="shimmer-text">Services</span>
            </h2>
            <div className="w-24 h-px bg-gold/30 mx-auto" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.name}
                className="card-mystical p-8 rounded-none border border-white/5 hover:border-gold/30 transition-all group text-center"
              >
                <s.icon
                  className="w-8 h-8 mx-auto mb-4 transition-transform group-hover:scale-110"
                  style={{ color: "oklch(0.78 0.12 75)" }}
                />
                <h3 className="font-cinzel text-xs font-bold tracking-widest uppercase text-white mb-2">
                  {s.name}
                </h3>
                <p className="text-[10px] font-cormorant italic opacity-60">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </CelestialBackground>

      {/* ── TESTIMONIALS ── */}
      <CelestialBackground variant="dark" className="border-y border-white/5">
        <section className="container mx-auto px-4 py-24">
          <h2 className="font-cinzel text-3xl text-center mb-16 tracking-[0.2em] uppercase text-white">
            Voices of Transformation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="p-10 border border-white/10 bg-white/5 relative"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 opacity-10 text-gold" />
                <StarRating rating={t.rating} />
                <p className="font-cormorant text-xl italic leading-relaxed text-white/80 my-6">
                  "{t.quote}"
                </p>
                <div className="pt-6 border-t border-white/10">
                  <p className="font-cinzel text-sm font-bold text-gold uppercase tracking-widest">
                    {t.name}
                  </p>
                  <p className="text-[10px] uppercase opacity-40 mt-1">
                    {t.location} · {t.service}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </CelestialBackground>

      {/* ── CONTACT SECTION ── */}
      <section
        id="contact"
        className="container mx-auto px-4 py-24 text-center"
      >
        <h2 className="font-cinzel text-4xl font-bold mb-12 uppercase tracking-widest text-white">
          Begin Your Journey
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <a
            href="https://wa.me/917408231501"
            className="flex flex-col items-center p-8 border border-white/10 hover:bg-gold/5 transition-all"
          >
            <SiWhatsapp className="w-8 h-8 mb-4 text-green-500" />
            <span className="font-cinzel text-sm tracking-widest text-white">
              WhatsApp
            </span>
            <span className="text-xs opacity-50 mt-2">+91 7408231501</span>
          </a>
          <a
            href="tel:+919506525505"
            className="flex flex-col items-center p-8 border border-white/10 hover:bg-gold/5 transition-all"
          >
            <Phone className="w-8 h-8 mb-4 text-gold" />
            <span className="font-cinzel text-sm tracking-widest text-white">
              Call Us
            </span>
            <span className="text-xs opacity-50 mt-2">Mon–Sat, 9am–7pm</span>
          </a>
          <div className="flex flex-col items-center p-8 border border-white/10 hover:bg-gold/5 transition-all">
            <MapPin className="w-8 h-8 mb-4 text-gold" />
            <span className="font-cinzel text-sm tracking-widest text-white">
              Location
            </span>
            <span className="text-xs opacity-50 mt-2">
              Sohawal, kaanta chauraha, ayodhya city 224123
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
