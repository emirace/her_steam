import { useState } from "react";
import { BiCheckCircle } from "react-icons/bi";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import IMAGES from "../assets/images";
import {
  AGE_RANGES,
  CITIES,
  COUNTRIES,
  FOCUS_AREAS,
  OCCUPATIONS,
  SOURCES,
  STEP_NAMES,
  TOTAL_STEPS,
} from "../data/evolution";

const WAITLIST_ENDPOINT =
  "https://julietibrahim.com/api/evolution-waitlist";

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const benefits = [
  "Priority invitation to your city",
  "Free virtual masterclass alerts",
  "Mentorship and scholarship openings",
];

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  city: "",
  ageRange: "",
  occupation: "",
  organisation: "",
  preferredCity: "",
  source: "",
  consent: true,
};

const fieldClass =
  "border border-gray-200 rounded-[10px] py-3.5 px-4 w-full bg-white focus:outline-none focus:border-purple-400";
const labelClass = "flex flex-col gap-2";
const labelTextClass = "text-sm font-semibold text-gray-700";

const EvolutionWaitlist = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [form, setForm] = useState(emptyForm);
  // Honeypot — real people never see this, bots fill it in.
  const [website, setWebsite] = useState("");

  const percent = Math.round((step / TOTAL_STEPS) * 100);

  const set = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const toggleConsent = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, consent: e.target.checked }));
    setError("");
  };

  const toggleInterest = (name: string) => {
    setInterests((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name]
    );
    setError("");
  };

  const validate = () => {
    if (step === 1) {
      if (!form.firstName || !form.lastName || !form.email || !form.phone)
        return "Please complete all required fields.";
      if (!EMAIL_PATTERN.test(form.email))
        return "Please enter a valid email address.";
    }
    if (
      step === 2 &&
      (!form.country || !form.city || !form.ageRange || !form.occupation)
    )
      return "Please complete all required fields.";
    if (step === 3) {
      if (!interests.length)
        return "Please choose at least one area of interest.";
      if (!form.preferredCity || !form.source)
        return "Please complete all required fields.";
    }
    return "";
  };

  const submit = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          interests,
          website,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setSubmitted(true);
    } catch {
      setError("We could not submit your registration. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const next = () => {
    const message = validate();
    if (message) return setError(message);
    if (step < TOTAL_STEPS) return setStep(step + 1);
    submit();
  };

  const back = () => {
    setStep(Math.max(1, step - 1));
    setError("");
  };

  const reset = () => {
    setStep(1);
    setSubmitted(false);
    setInterests([]);
    setForm(emptyForm);
    setError("");
  };

  return (
    <section id="waitlist" className="scroll-mt-24 bg-white px-6 py-16 md:p-28">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-[72px] items-start">
        <div className="w-full lg:w-[36%] lg:sticky lg:top-[120px]">
          <h3 className="text-purple-500 text-sm leading-5 uppercase tracking-[.14em] mb-4">
            Waitlist Registration
          </h3>
          <h2 className="text-[32px] md:text-[44px] font-bold leading-[1.12] text-gray-900">
            Be first in the room.
          </h2>
          <p className="mt-5 text-gray-600 leading-[1.75]">
            Tell us a little about you and we will let you know the moment a
            workshop opens in your city — plus early access to masterclasses and
            the annual retreat.
          </p>
          <ul className="mt-8 flex flex-col gap-3.5 text-gray-700">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2.5">
                <BiCheckCircle size={20} className="flex-none text-blue-400" />
                {benefit}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl overflow-hidden">
            <img
              src={IMAGES.image3}
              alt="Participants at a Her STEAM event"
              loading="lazy"
              width={520}
              height={220}
              className="w-full h-[220px] object-cover block"
            />
          </div>
        </div>

        <div className="w-full lg:w-[64%] border border-gray-200 rounded-[20px] p-6 md:p-11 shadow-[0_10px_30px_-12px_rgba(8,11,51,.12)]">
          {submitted ? (
            <div className="text-center py-16 px-6">
              <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center mx-auto">
                <FaCheck size={26} className="text-white" />
              </div>
              <h3 className="text-[30px] font-bold text-gray-900 mt-7">
                You’re on the waitlist
              </h3>
              <p className="mt-3.5 text-gray-600 leading-[1.75] max-w-[30rem] mx-auto">
                A confirmation email is on its way to{" "}
                {form.email || "your inbox"}. Our team will be in touch as soon
                as dates for your preferred city are confirmed.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-7 border border-gray-200 bg-white py-3 px-6 rounded-full font-semibold text-gray-900"
              >
                Register someone else
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-4 mb-3.5">
                <div className="text-[13px] tracking-[.12em] uppercase text-gray-500">
                  Step {step} of {TOTAL_STEPS} · {STEP_NAMES[step - 1]}
                </div>
                <div className="text-[13px] text-gray-500 whitespace-nowrap">
                  {percent}% complete
                </div>
              </div>
              <div className="h-1.5 rounded-full bg-[#eeeef4] overflow-hidden mb-9">
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-purple-400 transition-[width] duration-[350ms]"
                  style={{ width: `${percent}%` }}
                />
              </div>

              {/* Honeypot — hidden from users and assistive tech. */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              {step === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <label className={labelClass}>
                    <span className={labelTextClass}>First name *</span>
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={set}
                      type="text"
                      placeholder="Ama"
                      className={fieldClass}
                    />
                  </label>
                  <label className={labelClass}>
                    <span className={labelTextClass}>Last name *</span>
                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={set}
                      type="text"
                      placeholder="Mensah"
                      className={fieldClass}
                    />
                  </label>
                  <label className={labelClass}>
                    <span className={labelTextClass}>Email address *</span>
                    <input
                      name="email"
                      value={form.email}
                      onChange={set}
                      type="email"
                      placeholder="you@email.com"
                      className={fieldClass}
                    />
                  </label>
                  <label className={labelClass}>
                    <span className={labelTextClass}>Phone number *</span>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={set}
                      type="tel"
                      placeholder="+233 20 000 0000"
                      className={fieldClass}
                    />
                  </label>
                </div>
              )}

              {step === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <label className={labelClass}>
                    <span className={labelTextClass}>Country *</span>
                    <select
                      name="country"
                      value={form.country}
                      onChange={set}
                      className={fieldClass}
                    >
                      <option value="">Select country</option>
                      {COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={labelClass}>
                    <span className={labelTextClass}>City *</span>
                    <input
                      name="city"
                      value={form.city}
                      onChange={set}
                      type="text"
                      placeholder="Accra"
                      className={fieldClass}
                    />
                  </label>
                  <label className={labelClass}>
                    <span className={labelTextClass}>Age range *</span>
                    <select
                      name="ageRange"
                      value={form.ageRange}
                      onChange={set}
                      className={fieldClass}
                    >
                      <option value="">Select age range</option>
                      {AGE_RANGES.map((range) => (
                        <option key={range.value} value={range.value}>
                          {range.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={labelClass}>
                    <span className={labelTextClass}>Occupation *</span>
                    <select
                      name="occupation"
                      value={form.occupation}
                      onChange={set}
                      className={fieldClass}
                    >
                      <option value="">Select occupation</option>
                      {OCCUPATIONS.map((occupation) => (
                        <option key={occupation} value={occupation}>
                          {occupation}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={`${labelClass} md:col-span-2`}>
                    <span className={labelTextClass}>
                      School / Organisation{" "}
                      <span className="text-gray-400 font-normal">
                        (optional)
                      </span>
                    </span>
                    <input
                      name="organisation"
                      value={form.organisation}
                      onChange={set}
                      type="text"
                      placeholder="University of Ghana"
                      className={fieldClass}
                    />
                  </label>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col gap-7">
                  <div>
                    <span className={labelTextClass}>
                      Areas of interest *{" "}
                      <span className="text-gray-400 font-normal">
                        (select all that apply)
                      </span>
                    </span>
                    <div className="flex flex-wrap gap-2.5 mt-3.5">
                      {FOCUS_AREAS.map((area) => {
                        const on = interests.includes(area.name);
                        return (
                          <button
                            key={area.name}
                            type="button"
                            aria-pressed={on}
                            onClick={() => toggleInterest(area.name)}
                            className={`border rounded-full py-2.5 px-[18px] min-h-[44px] text-[15px] transition-all duration-150 ${
                              on
                                ? "border-purple-500 bg-chip-active text-purple-800"
                                : "border-gray-200 bg-white text-gray-700"
                            }`}
                          >
                            {area.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <label className={labelClass}>
                      <span className={labelTextClass}>
                        Preferred workshop city *
                      </span>
                      <select
                        name="preferredCity"
                        value={form.preferredCity}
                        onChange={set}
                        className={fieldClass}
                      >
                        <option value="">Select a city</option>
                        {CITIES.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className={labelClass}>
                      <span className={labelTextClass}>
                        How did you hear about us? *
                      </span>
                      <select
                        name="source"
                        value={form.source}
                        onChange={set}
                        className={fieldClass}
                      >
                        <option value="">Select one</option>
                        {SOURCES.map((source) => (
                          <option key={source} value={source}>
                            {source}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="flex items-start gap-3 text-gray-600 text-sm leading-[1.6]">
                    <input
                      name="consent"
                      checked={form.consent}
                      onChange={toggleConsent}
                      type="checkbox"
                      className="mt-[3px] w-[18px] h-[18px] accent-purple-500"
                    />
                    <span>
                      Yes, email me about The Evolution workshops, masterclasses
                      and retreats. I can unsubscribe at any time.
                    </span>
                  </label>
                </div>
              )}

              {error && <p className="mt-5 text-red-600 text-sm">{error}</p>}

              <div className="flex items-center justify-between gap-4 mt-9 pt-7 border-t border-[#f1f1f6]">
                <button
                  type="button"
                  onClick={back}
                  disabled={step === 1}
                  className={`border border-gray-200 bg-white py-3.5 px-[26px] rounded-full font-semibold ${
                    step === 1 ? "text-ink-disabled" : "text-gray-900"
                  }`}
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={next}
                  disabled={loading}
                  className="bg-gradient-to-r from-blue-400 to-purple-400 text-white py-3.5 px-8 rounded-full font-bold flex items-center gap-2.5 disabled:opacity-70"
                >
                  {loading
                    ? "Submitting…"
                    : step === TOTAL_STEPS
                    ? "Join the waitlist"
                    : "Continue"}
                  {!loading && <FaArrowRight size={12} />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default EvolutionWaitlist;
