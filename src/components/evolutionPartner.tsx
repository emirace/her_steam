import { useState } from "react";

const pills = [
  "Host a workshop",
  "Sponsor participants",
  "Be a mentor",
  "Collaborate",
  "Media partnership",
];

const fieldClass =
  "bg-white/[.06] border border-white/15 rounded-[10px] py-3.5 px-4 text-white w-full placeholder:text-white/50 focus:outline-none focus:border-purple-400";

const EvolutionPartner = () => {
  const [enquiry, setEnquiry] = useState({
    organisation: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setEnquiry({ ...enquiry, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiry.organisation || !enquiry.email || !enquiry.message) {
      return setError("Please complete all fields.");
    }

    setLoading(true);
    setError("");
    try {
      // Shares the site's existing enquiry endpoint (see joinMovement.tsx).
      const body = new FormData();
      body.append("name", enquiry.organisation);
      body.append("email", enquiry.email);
      body.append("subject", "The Evolution — partnership enquiry");
      body.append("message", enquiry.message);

      const response = await fetch("https://julietibrahim.com/api/join", {
        method: "POST",
        body,
      });

      if (!response.ok) throw new Error("Request failed");

      setSent(true);
    } catch {
      setError("Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="partner"
      className="scroll-mt-24 bg-surface px-6 py-16 md:p-28"
    >
      <div className="relative overflow-hidden bg-background rounded-3xl p-8 md:p-[72px] flex flex-col lg:flex-row gap-10 lg:gap-[72px] items-center text-white">
        <div className="w-full lg:w-[55%] relative z-10">
          <h3 className="text-purple-400 text-sm leading-5 uppercase tracking-[.14em]">
            Partner With Us
          </h3>
          <h2 className="text-[32px] md:text-[44px] font-bold leading-[1.12] mt-4">
            Bring The Evolution to your city, school or team.
          </h2>
          <p className="mt-5 leading-[1.75] opacity-80 max-w-[34rem]">
            We work with schools, universities, companies, NGOs and government
            partners to host workshops, sponsor participants, provide venues,
            and mentor the next generation of African women leaders.
          </p>
          <div className="flex flex-wrap gap-3 mt-7">
            {pills.map((pill) => (
              <span
                key={pill}
                className="border border-white/20 rounded-full py-2 px-[18px] text-sm"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-[45%] relative z-10 bg-white/[.05] border border-white/10 rounded-2xl p-6 md:p-9">
          <h4 className="text-xl font-semibold">Start a conversation</h4>
          <p className="mt-2 text-[15px] leading-[1.6] opacity-70">
            Send us a note and our partnerships team will respond within two
            business days.
          </p>

          {sent ? (
            <p className="mt-6 leading-[1.7] text-purple-400 font-semibold">
              Thank you — your enquiry is with our partnerships team.
            </p>
          ) : (
            <form onSubmit={handleSend} className="flex flex-col gap-3.5 mt-6">
              <input
                type="text"
                name="organisation"
                value={enquiry.organisation}
                onChange={handleChange}
                placeholder="Organisation name"
                className={fieldClass}
              />
              <input
                type="email"
                name="email"
                value={enquiry.email}
                onChange={handleChange}
                placeholder="Work email"
                className={fieldClass}
              />
              <textarea
                name="message"
                value={enquiry.message}
                onChange={handleChange}
                placeholder="How would you like to partner?"
                className={`${fieldClass} h-[104px]`}
              />
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-blue-400 to-purple-400 text-white py-3.5 rounded-full font-bold w-full disabled:opacity-70"
              >
                {loading ? "Sending…" : "Send enquiry"}
              </button>
            </form>
          )}

          <p className="mt-4 text-[13px] opacity-60">
            Or email{" "}
            <span className="text-purple-400">
              foundation@hersteaminitiative.org
            </span>
          </p>
        </div>

        <div className="absolute -right-[8%] top-1/2 -translate-y-1/2 hidden md:block">
          <div className="bg-gradient-to-r from-purple-400 to-blue-400 h-72 w-52 -rotate-[30deg] opacity-20" />
          <div className="bg-gradient-to-r from-blue-400 to-purple-400 h-72 w-52 -rotate-[30deg] -mt-40 mr-5 opacity-20" />
        </div>
      </div>
    </section>
  );
};

export default EvolutionPartner;
