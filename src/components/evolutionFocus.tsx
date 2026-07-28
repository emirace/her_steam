import { FOCUS_AREAS } from "../data/evolution";

const EvolutionFocus = () => {
  return (
    <section id="focus" className="scroll-mt-24 bg-surface px-6 py-16 md:p-28">
      <div className="text-center max-w-[44rem] mx-auto mb-14">
        <h3 className="text-purple-500 text-sm leading-5 uppercase tracking-[.14em] mb-4">
          Workshop Focus Areas
        </h3>
        <h2 className="text-[32px] md:text-[48px] font-bold leading-[1.1] text-gray-900">
          Eleven areas. One evolution.
        </h2>
        <p className="mt-5 text-gray-600 leading-[1.75]">
          Every workshop draws from these tracks, delivered by practitioners who
          have done the work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {FOCUS_AREAS.map((area) => (
          <div
            key={area.name}
            className="bg-white border border-hairline rounded-[14px] p-7 flex items-center gap-[18px] hover:border-purple-400 transition-colors"
          >
            <div className="flex-none w-12 h-12 rounded-xl bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white">
              <area.icon />
            </div>
            <div className="min-w-0">
              <h4 className="text-[17px] font-semibold text-gray-900">
                {area.name}
              </h4>
              <p className="text-sm text-gray-500 mt-0.5">{area.note}</p>
            </div>
          </div>
        ))}

        <div className="bg-background rounded-[14px] p-7 flex flex-col justify-center text-white">
          <p className="text-[15px] leading-[1.6] opacity-85">
            More tracks are added each season as new cities join.
          </p>
          <a
            href="#waitlist"
            className="mt-3 text-purple-400 font-semibold text-[15px]"
          >
            Get notified →
          </a>
        </div>
      </div>
    </section>
  );
};

export default EvolutionFocus;
