import { AUDIENCE_CARDS } from "../data/evolution";

const EvolutionWho = () => {
  return (
    <section id="who" className="scroll-mt-24 bg-white px-6 py-16 md:p-28">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-12 mb-14">
        <div>
          <h3 className="text-purple-500 text-sm leading-5 uppercase tracking-[.14em] mb-4">
            Who Should Join
          </h3>
          <h2 className="text-[32px] md:text-[48px] font-bold leading-[1.1] text-gray-900">
            Built for women at every stage
          </h2>
        </div>
        <p className="max-w-[26rem] text-gray-600 leading-[1.75]">
          Whether you are still in a classroom or already running a team, there
          is a track for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
        {AUDIENCE_CARDS.map((card) => (
          <div
            key={card.title}
            className="border border-gray-200 rounded-2xl py-8 px-7 flex flex-col gap-4 hover:border-purple-400 transition-colors"
          >
            <card.icon size={24} className={card.iconClass} />
            <h4 className="text-[19px] font-semibold leading-[1.3] text-gray-900">
              {card.title}
            </h4>
            <p className="text-gray-500 text-[15px] leading-[1.6]">
              {card.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EvolutionWho;
