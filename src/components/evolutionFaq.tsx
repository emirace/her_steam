import { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import { FAQS } from "../data/evolution";

const EvolutionFaq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) =>
    setOpenIndex(openIndex === index ? null : index);

  return (
    <section id="faq" className="scroll-mt-24 bg-white px-6 py-16 md:p-28">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
        <div className="w-full lg:w-[34%]">
          <h3 className="text-purple-500 text-sm leading-5 uppercase tracking-[.14em] mb-4">
            FAQ
          </h3>
          <h2 className="text-[32px] md:text-[44px] font-bold leading-[1.12] text-gray-900">
            Frequently asked questions
          </h2>
          <p className="mt-5 text-gray-600 leading-[1.75]">
            Still unsure about something? Email{" "}
            <span className="text-purple-500">
              foundation@hersteaminitiative.org
            </span>{" "}
            and a real person will reply.
          </p>
        </div>

        <div className="w-full lg:w-[66%] flex flex-col gap-3.5">
          {FAQS.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div
                key={faq.q}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={open}
                  className={`w-full flex items-center justify-between gap-6 py-[22px] px-[26px] text-left ${
                    open ? "bg-surface text-gray-900" : "bg-white text-gray-700"
                  }`}
                >
                  <span className="text-[17px] font-semibold">{faq.q}</span>
                  {open ? (
                    <FaMinus size={13} className="flex-none" />
                  ) : (
                    <FaPlus size={13} className="flex-none" />
                  )}
                </button>
                {open && (
                  <div className="px-[26px] pb-6 text-gray-600 leading-[1.75]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EvolutionFaq;
