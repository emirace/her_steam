import IMAGES from "../assets/images";

const stats = [
  { value: "20+", label: "Years on screen" },
  { value: "100+", label: "Projects completed" },
  { value: "4", label: "Countries reached" },
];

const EvolutionFounder = () => {
  return (
    <section
      id="founder"
      className="scroll-mt-24 relative overflow-hidden bg-background text-white px-6 py-16 md:p-28"
    >
      <div className="relative z-10 flex flex-col lg:flex-row gap-10 lg:gap-20 items-center">
        <div className="w-full max-w-md lg:max-w-none lg:w-[38%] relative">
          <div className="rounded-full border border-white/20 p-6">
            <img
              src={IMAGES.about}
              alt="Juliet Ibrahim"
              loading="lazy"
              width={520}
              height={520}
              className="rounded-full w-full aspect-square object-cover block"
            />
          </div>
          <div className="absolute bottom-6 left-0 bg-gradient-to-r from-blue-400 to-purple-400 text-white py-3.5 px-6 rounded-full font-semibold text-[15px]">
            Founder, Her STEAM Initiative
          </div>
        </div>

        <div className="w-full lg:w-[62%]">
          <h3 className="text-purple-400 text-sm leading-5 uppercase tracking-[.14em]">
            Meet the Founder
          </h3>
          <h2 className="text-[32px] md:text-[44px] font-semibold leading-[1.2] mt-5">
            Juliet Ibrahim
          </h2>
          <p className="text-xl md:text-2xl leading-[1.4] mt-4 opacity-90">
            From the heart of <span className="text-blue-400">Accra</span> to the
            global stage of <span className="text-purple-400">Nollywood</span>{" "}
            and beyond, Juliet Ibrahim’s journey is nothing short of
            extraordinary.
          </p>
          <p className="mt-6 leading-[1.75] opacity-80">
            Her rise from humble beginnings to becoming one of the most
            celebrated figures in African cinema is a testament to passion,
            perseverance, and authentic artistry. With over two decades of
            captivating performances, every role she takes on tells a story of
            triumph and transformation.
          </p>
          <p className="mt-5 leading-[1.75] opacity-80">
            Juliet Ibrahim, a dedicated advocate for women's empowerment, is on a
            mission to bridge the opportunity gap for young women in West Africa.
            Through this initiative, she is turning that vision into action —
            creating pathways for education, mentorship, and innovation that
            empower the next generation of female leaders.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 md:flex md:gap-14">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-[30px] font-bold">{stat.value}</div>
                <div className="text-[13px] tracking-[.12em] uppercase opacity-65 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EvolutionFounder;
