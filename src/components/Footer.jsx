import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Youtube, Twitter, ChevronRight } from "lucide-react";

const LINKS = {
  Inventory: [
    "All Vehicles",
    "Sedans",
    "SUVs & Crossovers",
    "Under $15,000",
    "Certified Pre-Owned",
  ],
  Financing: [
    "Car Loan Calculator",
    "Credit Check",
    "Car Finder",
  ],
  Dealership: [
    "About Us",
    "Meet Our Team",
    "Testimonials",
    "Careers",
    "Contact Us",
  ],
};

const SOCIALS = [
  { Icon: Instagram, label: "Instagram", href: "#" },
  { Icon: Facebook,  label: "Facebook",  href: "#" },
  { Icon: Youtube,   label: "YouTube",   href: "#" },
  { Icon: Twitter,   label: "Twitter",   href: "#" },
];

const CONTACT = [
  {
    Icon: Phone,
    label: "Phone",
    value: "+1 (905) 555-0192",
    sub: "Mon–Sat · 9am to 7pm",
    href: "tel:+19055550192",
  },
  {
    Icon: Mail,
    label: "Email",
    value: "hello@secondstreetauto.ca",
    sub: "Reply within 24 hours",
    href: "mailto:hello@secondstreetauto.ca",
  },
  {
    Icon: MapPin,
    label: "Address",
    value: "42 Second Street, Toronto ON",
    sub: "M4E 1A1 · Get Directions",
    href: "#",
  },
  {
    Icon: Clock,
    label: "Hours",
    value: "Mon–Fri: 9am – 7pm",
    sub: "Sat: 10am–5pm · Sun: Closed",
    href: null,
  },
];

export default function Footer() {
  return (
    <footer
      className="relative text-[#111214] overflow-hidden"
      style={{ backgroundColor: "rgb(235, 238, 237)", fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

        /* Link arrow reveal */
        .footer-link .arrow-icon {
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .footer-link:hover .arrow-icon {
          opacity: 1;
          transform: translateX(0);
        }
        .footer-link .link-text {
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .footer-link:hover .link-text {
          transform: translateX(6px);
          color: #111214;
        }

        /* Contact card */
        .contact-icon-box {
          transition: transform 0.3s ease;
        }

        /* Social pop */
        .social-btn {
          transition: transform 0.25s cubic-bezier(.22,.68,0,1.4), background 0.2s ease, border-color 0.2s ease;
        }
        .social-btn:hover {
          transform: translateY(-4px) scale(1.15);
          background: #dc2626;
          border-color: #dc2626;
          color: white;
        }

        /* Bottom link underline */
        .bottom-link {
          position: relative;
        }
        .bottom-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: #dc2626;
          transition: width 0.25s ease;
        }
        .bottom-link:hover::after { width: 100%; }
        .bottom-link:hover { color: #111214; }

        /* Pulse dot */
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(1.5); }
        }
        .pulse-dot { animation: pulse-dot 2s ease-in-out infinite; }
      `}</style>

      {/* ── Static wavy top divider ── */}
      <div className="w-full overflow-hidden leading-none" style={{ marginTop: -2 }}>
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full block"
          style={{ height: 80 }}
        >
          {/* Wave shape: curves up from the section above (which is also white/light) */}
          <path
            d="M0,40 C200,80 400,0 600,40 C800,80 1000,10 1200,40 C1320,60 1400,30 1440,40 L1440,0 L0,0 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 pt-10 pb-10">

        {/* Top section: Brand + Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-10">

          {/* Brand — 2 cols on lg */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="mb-5">
              <img
                src="/media/logo.png"
                alt="Second Street Auto"
                className="h-20 w-auto object-contain"
              />
            </div>

            <p className="text-[#555555] text-sm leading-relaxed max-w-xs mb-5">
              Proudly Canadian. Family-owned for over 15 years. No hidden fees,
              no pressure — just honest deals on quality, inspected vehicles.
            </p>

            {/* Live indicator */}
            <div className="flex items-center gap-2 mb-5">
              <span className="pulse-dot w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              <span className="text-xs text-emerald-600 font-semibold">Open today · Closes 7pm</span>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2.5">
              {SOCIALS.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="social-btn w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center text-slate-500"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav link columns */}
          {Object.entries(LINKS).map(([heading, items]) => (
            <div key={heading} className="lg:col-span-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-4 flex items-center gap-2">
                <span className="w-4 h-px bg-red-600 inline-block" />
                {heading}
              </p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="footer-link flex items-center gap-1 group">
                      <ChevronRight size={12} className="arrow-icon text-red-500 shrink-0" />
                      <span className="link-text text-sm text-[#555555]">{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-200 mb-8" />

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {CONTACT.map(({ Icon, label, value, sub, href }) => {
            const inner = (
              <div className="contact-card flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all duration-300 h-full">
                <div className="contact-icon-box w-9 h-9 rounded-lg bg-slate-200 flex items-center justify-center shrink-0">
                  <Icon size={15} className="text-red-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-0.5 font-semibold">{label}</p>
                  <p className="text-sm font-semibold text-[#111214] leading-snug truncate">{value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
                </div>
              </div>
            );

            return href ? (
              <a key={label} href={href} className="block">
                {inner}
              </a>
            ) : (
              <div key={label}>{inner}</div>
            );
          })}
        </div>

        {/* Bottom policy links only — no copyright text */}
        <div className="h-px bg-slate-200 mb-6" />
        <div className="flex items-center flex-wrap justify-center sm:justify-end gap-4 sm:gap-5">
          {["Privacy Policy", "Terms of Use", "Cookie Settings", "Sitemap"].map((l) => (
            <a key={l} href="#" className="bottom-link text-xs text-slate-400 transition-colors duration-200">
              {l}
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
}