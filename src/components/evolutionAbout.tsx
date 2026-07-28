import { FaBullseye, FaRegEye, FaSeedling } from "react-icons/fa";
import IMAGES from "../assets/images";

const EvolutionAbout = () => {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-white px-6 py-16 md:p-28"
    >
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
        <div className="w-full lg:w-[42%] lg:sticky lg:top-[120px]">
          <h3 className="text-purple-500 text-sm leading-5 uppercase tracking-[.14em] mb-5">
            About the Workshop
          </h3>
          <h2 className="text-[32px] md:text-[48px] font-bold leading-[1.15] text-gray-900 text-pretty">
            Empowering women to evolve in leadership, career, business &
            purpose.
          </h2>
          <p className="mt-7 text-base md:text-lg leading-[1.75] text-gray-600">
            The Evolution is a flagship transformational platform under HER
            STEAM INITIATIVE, designed to empower African women and emerging
            leaders through leadership development, entrepreneurship, wellness,
            mentorship, innovation and personal growth experiences.
          </p>
          <p className="mt-5 text-base md:text-lg leading-[1.75] text-gray-600">
            Through retreats, workshops, fellowships, masterclasses and
            community engagement, participants are equipped with the tools,
            networks and opportunities needed to evolve personally, emotionally,
            professionally and financially.
          </p>
        </div>

        <div className="w-full lg:w-[58%] grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2 bg-background text-white rounded-2xl p-9">
            <FaRegEye size={22} className="text-blue-400" />
            <h4 className="text-[22px] font-semibold mt-5">Our Vision</h4>
            <p className="mt-3 leading-[1.7] opacity-80">
              An Africa where every woman has the skills, confidence and network
              to lead — in boardrooms, in businesses, in labs and in her
              community.
            </p>
          </div>

          <div className="border border-gray-200 rounded-2xl p-9">
            <FaBullseye size={22} className="text-purple-500" />
            <h4 className="text-[22px] font-semibold mt-5 text-gray-900">
              Our Mission
            </h4>
            <p className="mt-3 leading-[1.7] text-gray-600">
              To deliver practical, high-quality learning experiences that move
              women from ambition to action — in leadership, enterprise,
              technology and wellbeing.
            </p>
          </div>

          <div className="border border-gray-200 rounded-2xl p-9">
            <FaSeedling size={22} className="text-purple-500" />
            <h4 className="text-[22px] font-semibold mt-5 text-gray-900">
              Our Impact
            </h4>
            <p className="mt-3 leading-[1.7] text-gray-600">
              Skills that convert to jobs and businesses, mentors that stay long
              after the room empties, and a continent-wide network of women who
              open doors for each other.
            </p>
          </div>

          <div className="md:col-span-2 relative h-[280px] rounded-2xl overflow-hidden">
            <img
              src={IMAGES.image1}
              alt="The Evolution Workshop session"
              loading="lazy"
              width={880}
              height={280}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(8,11,51,0.85)] to-transparent to-65%" />
            <div className="absolute bottom-6 left-7 text-white text-sm uppercase tracking-[.12em]">
              Workshops · Masterclasses · Fellowships
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EvolutionAbout;
