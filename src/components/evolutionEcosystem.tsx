import { FaArrowRight } from "react-icons/fa";
import { ECOSYSTEM_TRACKS } from "../data/evolution";

const EvolutionEcosystem = () => {
  return (
    <section
      id="ecosystem"
      className="scroll-mt-24 relative overflow-hidden bg-background text-white px-6 py-16 md:p-28"
    >
      <div className="absolute -right-[10%] top-1/2 -translate-y-1/2 hidden md:block">
        <div className="bg-gradient-to-r from-purple-400 to-blue-400 h-72 w-52 -rotate-[30deg] opacity-35" />
        <div className="bg-gradient-to-r from-blue-400 to-purple-400 h-72 w-52 -rotate-[30deg] -mt-40 mr-5 opacity-35" />
      </div>

      <div className="relative flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
        <div className="w-full lg:w-[34%]">
          <h3 className="text-purple-400 text-sm leading-5 uppercase tracking-[.14em] mb-5">
            The Ecosystem
          </h3>
          <h2 className="text-[32px] md:text-[48px] font-bold leading-[1.1]">
            The Evolution Ecosystem
          </h2>
          <p className="mt-6 leading-[1.75] opacity-75">
            A connected ecosystem of programmes designed to empower girls and
            women at every stage of their journey — building skills, leadership,
            networks and opportunities for lasting impact across Africa.
          </p>
          <a
            href="#waitlist"
            className="inline-flex items-center gap-2.5 mt-8 text-purple-400 font-semibold"
          >
            Join the waitlist <FaArrowRight size={12} />
          </a>
        </div>

        <div className="w-full lg:w-[66%] flex flex-col gap-4">
          {ECOSYSTEM_TRACKS.map((track) => (
            <div
              key={track.track}
              className={`bg-white/[.04] border border-white/10 border-l-[3px] ${track.borderClass} ${track.indentClass} rounded-xl py-7 px-6 md:px-8 flex gap-5 md:gap-6 items-start`}
            >
              <div className="flex-none w-[52px] h-[52px] rounded-full border border-white/20 flex items-center justify-center">
                <track.icon className={track.iconClass} />
              </div>
              <div className="min-w-0">
                <h4 className="text-xl font-semibold">
                  <span className="text-purple-400">The Evolution</span>{" "}
                  {track.track}
                </h4>
                <p className="mt-2 leading-[1.7] opacity-80">{track.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EvolutionEcosystem;
