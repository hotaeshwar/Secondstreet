import { useEffect, useRef } from "react";

const injectStyles = () => {
  if (document.getElementById("about-styles")) return;
  const s = document.createElement("style");
  s.id = "about-styles";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

    @keyframes slideInLeft {
      from { opacity: 0; transform: translateX(-40px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(26px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes barGrow {
      from { transform: scaleX(0); opacity: 0; }
      to   { transform: scaleX(1); opacity: 1; }
    }

    /* Hidden state — default before animation triggers */
    .about-img,
    .about-s1,
    .about-bar,
    .about-s2,
    .about-s3,
    .about-s4,
    .about-s5 {
      opacity: 0;
    }

    /* When parent gets .is-visible class, fire animations */
    .about-section.is-visible .about-img {
      animation: slideInLeft 0.9s cubic-bezier(.22,.68,0,1.05) 0.05s both;
    }
    .about-section.is-visible .about-s1 {
      animation: fadeUp 0.6s ease 0.15s both;
    }
    .about-section.is-visible .about-bar {
      animation: barGrow 0.5s cubic-bezier(.4,0,.2,1) 0.28s both;
      transform-origin: left;
    }
    .about-section.is-visible .about-s2 {
      animation: fadeUp 0.6s ease 0.38s both;
    }
    .about-section.is-visible .about-s3 {
      animation: fadeUp 0.6s ease 0.50s both;
    }
    .about-section.is-visible .about-s4 {
      animation: fadeUp 0.6s ease 0.62s both;
    }
    .about-section.is-visible .about-s5 {
      animation: fadeUp 0.6s ease 0.72s both;
    }
  `;
  document.head.appendChild(s);
};

export default function AboutUs() {
  const sectionRef = useRef(null);

  useEffect(() => {
    injectStyles();

    const section = sectionRef.current;
    if (!section) return;

    // Use a simple scroll listener — no IntersectionObserver
    const checkVisibility = () => {
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      // Trigger when top of section is within viewport
      if (rect.top < windowHeight * 0.92) {
        section.classList.add("is-visible");
        // Once visible, no need to keep checking
        window.removeEventListener("scroll", checkVisibility);
      }
    };

    // Check immediately on mount (handles refresh / already in view)
    checkVisibility();
    window.addEventListener("scroll", checkVisibility, { passive: true });

    return () => window.removeEventListener("scroll", checkVisibility);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-section bg-white text-[#111214] py-14 sm:py-20"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">

        {/* ── Two-column: image left | text right ── */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* LEFT: Image */}
          <div className="about-img w-full lg:w-1/2 flex-shrink-0">
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <img
                src="/media/ciaz.png"
                alt="Second Street Auto"
                className="w-full block object-cover object-center"
                style={{ height: "clamp(240px, 32vw, 420px)" }}
                loading="eager"
              />
            </div>
          </div>

          {/* RIGHT: Text */}
          <div className="w-full lg:w-1/2">

            <h2 className="about-s1 text-[26px] sm:text-[30px] font-bold text-[#111214] mb-1 leading-tight">
              About Us
            </h2>

            <div className="about-bar h-[3px] w-14 bg-[#dc2626] rounded-full mb-5" style={{ transformOrigin: 'left' }} />

            <h3 className="about-s2 text-[18px] sm:text-[21px] font-semibold text-[#111214] mb-4 leading-snug">
              Your trusted Canadian car dealership.
            </h3>

            <p className="about-s3 text-[#333333] text-[15px] sm:text-[16px] leading-relaxed mb-4">
              Second Street Auto is a proudly Canadian, family-owned used car dealership.
              For over 15 years we have helped thousands of Canadians find reliable,
              affordable vehicles with no hidden fees and no pressure — just honest deals.
            </p>

            <p className="about-s4 text-[#333333] text-[15px] sm:text-[16px] leading-relaxed mb-4">
              Every vehicle on our lot is inspected, CarFax verified, and fairly priced.
              We offer flexible financing for all credit profiles, making car ownership
              accessible to every Canadian family.
            </p>

            <p className="about-s5 text-[#555555] text-[15px] sm:text-[16px] leading-relaxed">
              Visit us today and drive away with confidence. Our knowledgeable team is
              here to assist you every step of the way — from browsing our inventory
              to driving off the lot.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}