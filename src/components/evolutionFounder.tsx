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
              src={IMAGES.founder}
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
            Juliet Ibrahim is an award-winning actress, filmmaker, author,
            entrepreneur, humanitarian and creative entrepreneur whose career has
            inspired millions across Africa and around the world.
          </p>
          <p className="mt-6 leading-[1.75] opacity-80">
            For more than twenty years, she has used storytelling not only to
            entertain but to spark conversations, challenge perceptions, and
            champion meaningful social change. Her work extends far beyond the
            screen, reflecting a lifelong commitment to empowering women,
            investing in young people, and creating opportunities where they are
            needed most.
          </p>
          <p className="mt-5 leading-[1.75] opacity-80">
            That commitment gave birth to HER STEAM Initiative—a platform
            dedicated to preparing girls and young women for the future through
            education, mentorship, leadership development, innovation, and
            entrepreneurship.
          </p>
          <p className="mt-5 leading-[1.75] opacity-80">
            Juliet believes that talent is universal, but opportunity is not.
            Through strategic partnerships, transformative programs, and
            community engagement, HER STEAM Initiative is helping bridge that gap
            by equipping the next generation of female innovators with the skills
            and confidence to lead in an increasingly technology-driven world.
          </p>
          <p className="mt-5 leading-[1.75] opacity-80">
            With every initiative, Juliet Ibrahim continues to prove that true
            success is measured not only by personal achievement but by the lives
            transformed along the way.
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
