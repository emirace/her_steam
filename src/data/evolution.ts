import type { IconType } from "react-icons";
import {
  FaBriefcase,
  FaChalkboardTeacher,
  FaCoins,
  FaCrown,
  FaFingerprint,
  FaGraduationCap,
  FaHandHoldingHeart,
  FaHandsHelping,
  FaLightbulb,
  FaMicrochip,
  FaMicrophoneAlt,
  FaNetworkWired,
  FaRocket,
  FaSpa,
  FaStore,
  FaUserFriends,
  FaUserGraduate,
  FaUsers,
} from "react-icons/fa";

/**
 * Every repeating block of content on /TheEvolution lives here so copy edits
 * never touch JSX, and new sections can be added without a redesign.
 */

/* ------------------------------------------------------------------ wizard */

export const TOTAL_STEPS = 3;

export const STEP_NAMES = ["Your details", "Where you are", "Your interests"];

/* ------------------------------------------------------------- focus areas */

export type FocusArea = { name: string; note: string; icon: IconType };

/** Drives both the Focus Areas grid and the "Areas of interest" chips. */
export const FOCUS_AREAS: FocusArea[] = [
  { name: "Leadership", note: "Lead with clarity", icon: FaCrown },
  { name: "Entrepreneurship", note: "Build and scale", icon: FaLightbulb },
  { name: "AI & Technology", note: "Tools of the future", icon: FaMicrochip },
  { name: "Financial Literacy", note: "Money that works", icon: FaCoins },
  { name: "Career Development", note: "Your next move", icon: FaBriefcase },
  { name: "Personal Branding", note: "Be known for it", icon: FaFingerprint },
  { name: "Public Speaking", note: "Command a room", icon: FaMicrophoneAlt },
  { name: "Mentorship", note: "Guided growth", icon: FaHandsHelping },
  { name: "Innovation", note: "Solve real problems", icon: FaRocket },
  { name: "Wellness", note: "Sustain the pace", icon: FaSpa },
  { name: "Networking", note: "Rooms that open doors", icon: FaNetworkWired },
];

/* --------------------------------------------------------------- ecosystem */

export type EcosystemTrack = {
  /** The word that follows "The Evolution" in the card title. */
  track: string;
  body: string;
  icon: IconType;
  /** Left rule colour. */
  borderClass: string;
  iconClass: string;
  /** Staggered indent — the visual signature of the section. */
  indentClass: string;
};

export const ECOSYSTEM_TRACKS: EcosystemTrack[] = [
  {
    track: "Workshop",
    body: "Year-round workshops, masterclasses, certification programmes and virtual learning experiences.",
    icon: FaChalkboardTeacher,
    borderClass: "border-l-blue-400",
    iconClass: "text-blue-400",
    indentClass: "lg:ml-0",
  },
  {
    track: "Table",
    body: "An intimate leadership and conversation series bringing together women leaders, entrepreneurs, creatives, executives and changemakers.",
    icon: FaUsers,
    borderClass: "border-l-midpurple",
    iconClass: "text-midpurple",
    indentClass: "lg:ml-8",
  },
  {
    track: "Retreat",
    body: "The annual flagship transformational retreat hosted in different African countries, combining leadership, wellness, culture, networking, mentorship and business opportunities.",
    icon: FaSpa,
    borderClass: "border-l-purple-500",
    iconClass: "text-purple-500",
    indentClass: "lg:ml-16",
  },
  {
    track: "Men as Allies",
    body: "A selective track for young men focused on leadership, emotional intelligence, respectful partnerships, entrepreneurship and gender equity.",
    icon: FaUserFriends,
    borderClass: "border-l-purple-400",
    iconClass: "text-purple-400",
    indentClass: "lg:ml-8",
  },
  {
    track: "Impact Fund",
    body: "A future initiative supporting women-led businesses, social enterprises and community projects through grants, mentorship and investment readiness.",
    icon: FaHandHoldingHeart,
    borderClass: "border-l-blue-400",
    iconClass: "text-blue-400",
    indentClass: "lg:ml-0",
  },
];

/* ------------------------------------------------------------ who can join */

export type AudienceCard = {
  title: string;
  body: string;
  icon: IconType;
  iconClass: string;
};

export const AUDIENCE_CARDS: AudienceCard[] = [
  {
    title: "Secondary school students",
    body: "Early exposure to leadership, STEAM and confidence-building.",
    icon: FaGraduationCap,
    iconClass: "text-blue-400",
  },
  {
    title: "University students",
    body: "Career direction, internships, mentors and employable skills.",
    icon: FaUserGraduate,
    iconClass: "text-blue-400",
  },
  {
    title: "Young professionals",
    body: "Moving from doing the work to leading the work.",
    icon: FaBriefcase,
    iconClass: "text-purple-500",
  },
  {
    title: "Entrepreneurs",
    body: "Business models, funding readiness and market access.",
    icon: FaStore,
    iconClass: "text-purple-500",
  },
  {
    title: "Emerging women leaders",
    body: "Visibility, influence and a peer network across Africa.",
    icon: FaCrown,
    iconClass: "text-purple-400",
  },
];

/* --------------------------------------------------------------- workshops */

export type Workshop = {
  city: string;
  country: string;
  dates: string;
  venue?: string;
  status: "Announced" | "Registration open" | "Sold out";
};

/**
 * Announced workshop dates. Empty until the client confirms cities — the
 * section renders nothing while this is empty.
 */
export const WORKSHOPS: Workshop[] = [];

/* --------------------------------------------------------------- form data */

export const COUNTRIES = [
  "Algeria",
  "Angola",
  "Benin",
  "Botswana",
  "Burkina Faso",
  "Burundi",
  "Cameroon",
  "Cape Verde",
  "Chad",
  "Côte d’Ivoire",
  "DR Congo",
  "Egypt",
  "Eswatini",
  "Ethiopia",
  "Gabon",
  "The Gambia",
  "Ghana",
  "Guinea",
  "Kenya",
  "Lesotho",
  "Liberia",
  "Libya",
  "Madagascar",
  "Malawi",
  "Mali",
  "Mauritania",
  "Mauritius",
  "Morocco",
  "Mozambique",
  "Namibia",
  "Niger",
  "Nigeria",
  "Republic of Congo",
  "Rwanda",
  "Senegal",
  "Seychelles",
  "Sierra Leone",
  "Somalia",
  "South Africa",
  "South Sudan",
  "Sudan",
  "Tanzania",
  "Togo",
  "Tunisia",
  "Uganda",
  "Zambia",
  "Zimbabwe",
  "United Kingdom",
  "United States",
  "Canada",
  "Other",
];

export const CITIES = [
  "Accra, Ghana",
  "Kumasi, Ghana",
  "Takoradi, Ghana",
  "Tamale, Ghana",
  "Lagos, Nigeria",
  "Abuja, Nigeria",
  "Port Harcourt, Nigeria",
  "Ibadan, Nigeria",
  "Kano, Nigeria",
  "Enugu, Nigeria",
  "Abidjan, Côte d’Ivoire",
  "Dakar, Senegal",
  "Bamako, Mali",
  "Ouagadougou, Burkina Faso",
  "Lomé, Togo",
  "Cotonou, Benin",
  "Conakry, Guinea",
  "Freetown, Sierra Leone",
  "Monrovia, Liberia",
  "Banjul, The Gambia",
  "Douala, Cameroon",
  "Yaoundé, Cameroon",
  "Libreville, Gabon",
  "Kinshasa, DR Congo",
  "Luanda, Angola",
  "Nairobi, Kenya",
  "Mombasa, Kenya",
  "Kampala, Uganda",
  "Dar es Salaam, Tanzania",
  "Arusha, Tanzania",
  "Kigali, Rwanda",
  "Addis Ababa, Ethiopia",
  "Juba, South Sudan",
  "Khartoum, Sudan",
  "Mogadishu, Somalia",
  "Johannesburg, South Africa",
  "Cape Town, South Africa",
  "Durban, South Africa",
  "Pretoria, South Africa",
  "Gaborone, Botswana",
  "Windhoek, Namibia",
  "Lusaka, Zambia",
  "Harare, Zimbabwe",
  "Lilongwe, Malawi",
  "Blantyre, Malawi",
  "Maputo, Mozambique",
  "Antananarivo, Madagascar",
  "Port Louis, Mauritius",
  "Cairo, Egypt",
  "Alexandria, Egypt",
  "Casablanca, Morocco",
  "Rabat, Morocco",
  "Marrakech, Morocco",
  "Tunis, Tunisia",
  "Algiers, Algeria",
  "Diaspora / Virtual",
  "Other — I’ll travel",
];

export const AGE_RANGES = [
  { value: "13-17", label: "13 – 17" },
  { value: "18-24", label: "18 – 24" },
  { value: "25-34", label: "25 – 34" },
  { value: "35-44", label: "35 – 44" },
  { value: "45+", label: "45+" },
];

export const OCCUPATIONS = [
  "Secondary school student",
  "University student",
  "Young professional",
  "Entrepreneur / business owner",
  "Educator",
  "Job seeking",
  "Other",
];

export const SOURCES = [
  "Instagram",
  "Facebook",
  "X / Twitter",
  "LinkedIn",
  "TikTok",
  "WhatsApp",
  "Friend or family",
  "School or university",
  "Employer or organisation",
  "Radio or TV",
  "Newsletter or email",
  "Google search",
  "Event or conference",
  "Other",
];

/* --------------------------------------------------------------------- faq */

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "What exactly is The Evolution Workshop?",
    a: "It is the year-round learning arm of The Evolution — in-person workshops, masterclasses, certification programmes and virtual sessions covering leadership, entrepreneurship, technology, finance, wellness and personal growth.",
  },
  {
    q: "Who can attend?",
    a: "Secondary school and university students, young professionals, entrepreneurs and emerging women leaders. Some tracks are age-banded, and the Men as Allies track is open to young men by selection.",
  },
  {
    q: "Where and when are the next workshops?",
    a: "Cities and dates are being confirmed now and will be announced across Africa. Everyone on the waitlist is notified first, in order of registration and preferred city.",
  },
  {
    q: "Is there a fee?",
    a: "Fees vary by programme. Many community workshops are free or heavily subsidised through our partners, and scholarship places are reserved for students at every event.",
  },
  {
    q: "Will there be an online option?",
    a: "Yes. Selected masterclasses run virtually so participants outside host cities and in the diaspora can take part.",
  },
  {
    q: "Do I receive a certificate?",
    a: "Certification programmes carry a certificate of completion. Single-day workshops and Table sessions come with a certificate of participation.",
  },
  {
    q: "How do organisations get involved?",
    a: "Schools, companies, NGOs and government partners can host a workshop, sponsor participants, provide mentors or partner on media. Use the Partner With Us form and our team will respond within two business days.",
  },
];
