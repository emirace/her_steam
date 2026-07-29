import { FaArrowRight } from "react-icons/fa";
import IMAGES from "../assets/images";

const stats = [
  { value: "11", label: "Focus areas" },
  { value: "5", label: "Ecosystem tracks" },
  { value: "Africa", label: "Wide & growing" },
];

const EvolutionHero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-32 px-4 pb-16 md:pt-40 md:px-28 md:pb-24">
      {/* Rendered as an eager <img> rather than a CSS background so the browser
          can prioritise it — this is the LCP element. */}
      <img
        src={IMAGES.evolutionHero}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center brightness-[1.25] contrast-[1.03]"
      />
      {/* The overlay stays heavy on the left so the headline keeps its contrast,
          and clears almost entirely on the right so the room reads through. */}
      <div className="absolute inset-0 bg-background/85 md:bg-gradient-to-r md:from-[rgba(8,11,51,0.96)] md:via-[rgba(8,11,51,0.86)] md:to-[rgba(8,11,51,0.05)] md:via-45%" />

      <div className="absolute -left-[10%] top-1/2 -translate-y-1/2 hidden md:block">
        <div className="bg-gradient-to-r from-blue-400 to-purple-400 h-72 w-52 rotate-[30deg] opacity-90 relative z-10" />
        <div className="bg-gradient-to-r from-purple-400 to-blue-400 h-72 w-52 rotate-[30deg] -mt-40 ml-5 opacity-90" />
      </div>

      <div className="relative z-20 text-white w-full lg:w-[62%]">
        <div className="inline-flex items-center gap-2.5 border border-white/25 rounded-full py-2 px-[18px] text-xs uppercase tracking-[.18em] mb-8">
          <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400" />
          A Her STEAM Initiative Flagship Platform
        </div>

        <h1 className="text-[40px] md:text-[76px] font-bold leading-[1.05] tracking-[-0.02em]">
          The Evolution
          <br />
          Workshop
        </h1>

        <p className="text-2xl md:text-[32px] font-semibold leading-[1.3] mt-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Creating Tomorrow’s Women Leaders
        </p>

        <p className="text-base md:text-lg leading-[1.7] mt-6 max-w-[42rem] opacity-85">
          A transformational platform for African women and emerging leaders —
          year-round workshops, masterclasses and certification programmes
          across leadership, entrepreneurship, technology, wellness and purpose.
          Cities across Africa are being announced soon. Join the waitlist to be
          first in line.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <a
            href="#waitlist"
            className="bg-gradient-to-r from-blue-400 to-purple-400 text-white flex items-center justify-center gap-2.5 py-[18px] px-8 rounded-full font-bold text-lg hover:scale-105 transition"
          >
            Join the Waitlist <FaArrowRight size={14} />
          </a>
          <a
            href="#partner"
            className="border border-white/30 text-white flex items-center justify-center py-[18px] px-8 rounded-full font-bold text-lg hover:border-purple-400 transition"
          >
            Partner With Us
          </a>
        </div>

        <div className="grid grid-cols-3 gap-6 md:flex md:gap-14 mt-16 md:mt-[72px] pt-8 border-t border-white/15">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl md:text-4xl font-bold">{stat.value}</div>
              <div className="text-[13px] tracking-[.12em] uppercase opacity-65 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EvolutionHero;
