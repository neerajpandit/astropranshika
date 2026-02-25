// import React from "react";

// const Navbar = () => {
//   return (
//     <nav className="w-full fixed z-40 bg-transparent px-6 py-5 flex items-center justify-between border-b border-white/5">
//       {/* Logo Section */}
//       <div className="flex items-center gap-3 cursor-pointer shrink-0">
//         <div className="text-[#D4AF37]">
//           <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
//             <path d="M12 1.5l2.85 8.76h9.21l-7.45 5.41 2.85 8.76-7.46-5.42-7.46 5.42 2.85-8.76-7.45-5.41h9.21z" />
//           </svg>
//         </div>
//         <h1 className="text-xl md:text-2xl font-['Cinzel'] tracking-[0.2em] uppercase text-white">
//           AstroVision
//         </h1>
//       </div>

//       {/* Navigation Links - Hidden on very small screens for better fit */}
//       <div className="hidden md:flex items-center gap-10">
//         <a
//           href="/"
//           className="text-[10px] tracking-[0.3em] uppercase hover:text-white transition-colors text-white"
//         >
//           Home
//         </a>
//         <a
//           href="services"
//           className="text-[10px] tracking-[0.3em] uppercase hover:text-white/60 transition-colors text-white/50"
//         >
//           Services
//         </a>
//       </div>

//       {/* CTA Button - Using your custom CSS class */}
//       <div className="shrink-0">
//   <button
//     className="font-cinzel text-sm tracking-wider px-5 py-3 rounded-sm border w-full transition-all duration-300"
//     style={{
//       background: "linear-gradient(135deg, oklch(0.78 0.12 75), oklch(0.65 0.1 60))",
//       color: "oklch(0.12 0.025 265)",
//       borderColor: "oklch(0.78 0.12 75)",
//       fontWeight: 600,
//     }}
//   >
//     Book Consultation
//   </button>

//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[oklch(0.1_0.03_270/0.95)] backdrop-blur-xl border-gold/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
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
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="/"
              className="font-cinzel text-sm tracking-wider text-gold transition-colors duration-200"
            >
              Home
            </a>

            <a
              href="/services"
              className="font-cinzel text-sm tracking-wider text-gold-light hover:text-gold transition-colors duration-200"
            >
              Services
            </a>
          </nav>

          {/* Desktop Button */}
          <div className="hidden md:block">
            <button className="font-cinzel text-sm text-black tracking-wider px-5 py-2.5 rounded-sm border border-gold bg-gold text-navy font-semibold hover:shadow-gold transition-all duration-300">
              Book Consultation
            </button>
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
            <a href="/" className="block text-gold font-cinzel text-sm">
              Home
            </a>
            <a
              href="/services"
              className="block text-gold-light font-cinzel text-sm"
            >
              Services
            </a>
            <button className="w-full mt-3 font-cinzel text-sm px-5 py-2 rounded-sm border border-gold bg-gold text-navy font-semibold">
              <a
                href="tel:+919506525505"
              >
                Book Consultation
              </a>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;