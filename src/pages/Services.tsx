import {
  Star,
  Heart,
  Briefcase,
  TrendingUp,
  Circle,
  Hash,
  Layers,
  Gem,
} from "lucide-react";

const allServices = [
  {
    icon: Star,
    name: "Birth Chart Analysis",
    desc: "Decode your cosmic blueprint",
  },
  {
    icon: Heart,
    name: "Marriage Compatibility",
    desc: "Find your destined partner",
  },
  { icon: Briefcase, name: "Career Guidance", desc: "Align career with stars" },
  {
    icon: TrendingUp,
    name: "Business Astrology",
    desc: "Prosper with cosmic timing",
  },
  {
    icon: Circle,
    name: "Horoscope Reading",
    desc: "Daily & monthly forecasts",
  },
  { icon: Hash, name: "Numerology", desc: "Unlock the power of numbers" },
  { icon: Layers, name: "Tarot Reading", desc: "Reveal hidden truths" },
  {
    icon: Gem,
    name: "Gemstone Consultation",
    desc: "Harness gemstone energies",
  },
];

export default function Services() {
  return (
    <section className="py-24 cosmic-stars min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <Star className="w-5 h-5 text-gold mx-auto mb-4 fill-current opacity-70" />
          <h2 className="text-4xl md:text-5xl font-cinzel uppercase tracking-[0.3em] text-white">
            Our <span className="text-gold">Sacred</span> Services
          </h2>
          <p className="text-white/50 max-w-xl mx-auto mt-6 italic font-cormorant text-lg">
            Ancient wisdom meets modern guidance — discover the cosmic path
            meant for you
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {allServices.map((s, i) => (
            <div
              key={i}
              className="p-10 gold-border bg-navy-light/50 backdrop-blur-sm text-center group hover:bg-gold/10 transition-all duration-500 cursor-pointer"
            >
              <s.icon className="w-7 h-7 text-gold mx-auto mb-6 group-hover:scale-110 transition-transform duration-500" />
              <h3 className="font-cinzel text-[13px] text-white uppercase tracking-widest mb-3 leading-tight">
                {s.name}
              </h3>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-medium">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <button className="border gold-border px-12 py-4 font-cinzel text-[10px] text-gold uppercase tracking-[0.4em] hover:bg-gold hover:text-navy transition-all duration-700">
            View All Services
          </button>
        </div>
      </div>
    </section>
  );
}
