/**
 * All page copy and data lives here so it can be edited without touching
 * components.
 *
 * IMPORTANT: the statistics and stories below are PLACEHOLDERS for layout.
 * Replace them with verified ASK Foundation figures and real, consented
 * stories before launch. The `isPlaceholder` flags render a small notice
 * on the page until you set them to false.
 */

export const site = {
  name: "ASK Foundation",
  shortName: "ASK",
  url: "https://www.example.org", // TODO: replace with the live domain
  description:
    "ASK Foundation funds the everyday essentials of a good life — education, health, food and community — and walks alongside the people building it.",
  email: "hello@askfoundation.org", // TODO: confirm
  phone: "+000 000 000 0000", // TODO: confirm
  address: "Street, City, Country", // TODO: confirm
};

export const navLinks = [
  { label: "Mission", href: "#mission" },
  { label: "What we do", href: "#work" },
  { label: "Stories", href: "#stories" },
  { label: "Get involved", href: "#involved" },
] as const;

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/a.s.k.foundation" },
  { label: "LinkedIn", href: "#" }, // TODO
  { label: "YouTube", href: "#" }, // TODO
] as const;

export const hero = {
  eyebrow: "The ASK Foundation",
  title: "Together, we can make tomorrow brighter.",
  body: "We fund the everyday essentials of a good life school, care, food and community  and walk alongside the people building it.",
  image: {
    src: "/images/hero1.jpg",
    alt: "A family and volunteers sharing a meal together outdoors",
  },
};

export type Stat = { value: number; suffix?: string; label: string };

export const stats: { isPlaceholder: boolean; items: Stat[] } = {
  isPlaceholder: true,
  items: [
    { value: 48000, label: "Lives touched by our programmes" },
    { value: 120, label: "Communities reached" },
    { value: 340, label: "Projects completed" },
    { value: 2600, label: "Volunteers giving their time" },
  ],
};

export const mission = {
  eyebrow: "Our mission",
  title: "Every person deserves a fair start and someone in their corner.",
  paragraphs: [
    "We began with a simple belief: the things that make life good learning, health, a full table, people who show up shouldn’t depend on where you were born.",
    "So we listen first, fund local leaders, and stay for the long haul.",
  ],
  image: {
    src: "/images/mission1.jpg",
    alt: "A grandmother reading a book with her grandchild",
  },
};

export type ProgramKey = "education" | "health" | "community" | "food";

export const programs: { key: ProgramKey; title: string; text: string }[] = [
  {
    key: "education",
    title: "Education & opportunity",
    text: "Classrooms, scholarships and mentors that open doors.",
  },
  {
    key: "health",
    title: "Health & wellbeing",
    text: "Clinics, clean water and care close to home.",
  },
  {
    key: "community",
    title: "Community development",
    text: "Local leaders, shared spaces and lasting projects.",
  },
  {
    key: "food",
    title: "Food & essentials",
    text: "Nourishing meals and the basics, when they matter most.",
  },
];

export type Story = {
  category: string;
  title: string;
  text: string;
  image: { src: string; alt: string };
};

export const stories: { isPlaceholder: boolean; items: Story[] } = {
  isPlaceholder: true,
  items: [
    {
      category: "Education",
      title: "Amara’s first library card",
      text: "A reading room in her village turned a shy student into its loudest storyteller.",
      image: { src: "/images/story-education1.jpg", alt: "A girl reading in a sunlit classroom" },
    },
    {
      category: "Health",
      title: "A clinic ten minutes away",
      text: "Mothers no longer walk half a day for a check-up.",
      image: { src: "/images/story-health.jpg", alt: "A nurse with a mother and her baby" },
    },
    {
      category: "Community",
      title: "The garden that feeds a street",
      text: "Neighbours planted it together. Now it feeds forty families.",
      image: { src: "/images/story-community.jpg", alt: "Neighbours harvesting vegetables together" },
    },
    {
      category: "Food",
      title: "Breakfast before the bell",
      text: "A morning meal programme means fuller bellies and fuller classrooms.",
      image: { src: "/images/story-food.jpg", alt: "Children sharing breakfast at school" },
    },
  ],
};

export const involvement = {
  title: "There’s a place for you here.",
  body: "Give, show up, or build with us. Every way in matters.",
  options: [
    {
      title: "Donate",
      text: "One-off or monthly gifts that go straight to the field.",
      cta: "Give today",
      href: "#donate",
      tone: "coral",
    },
    {
      title: "Volunteer",
      text: "Lend your time and skills, locally or remotely.",
      cta: "Join a team",
      href: "#involved",
      tone: "green",
    },
    {
      title: "Partner",
      text: "Companies and foundations working toward shared goals.",
      cta: "Let’s talk",
      href: "#involved",
      tone: "ink",
    },
  ],
} as const;

export const finalCta = {
  title: "Hope grows when we give together.",
  body: "Your gift today becomes someone’s better tomorrow.",
};
