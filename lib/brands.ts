// Media kit copy for /brands. Numbers live in lib/instagram.ts.
import { profile } from "./content";

export const brandsHero = {
  label: "For brands",
  title: ["A real story,", "an audience that trusts it."],
  sub: "I live with cerebral palsy and a stammer, and I train. I share this honestly on Instagram. People do not only watch. They see themselves in it. Here, your brand is part of a story that people believe.",
};

export const whyMe = [
  {
    t: "Trust, not only reach",
    d: "People follow me because I am honest. My recommendation feels like advice from a friend, not like an ad.",
  },
  {
    t: "A niche that few creators have",
    d: "Disability, stammering and fitness in one voice. Your brand reaches people that large fitness pages do not reach.",
  },
  {
    t: "Inclusion that people can see",
    d: "This partnership shows that your product works for all bodies, not only the bodies in typical ads.",
  },
  {
    t: "I make all of it",
    d: "Idea, script, shoot and edit. One person, fast delivery, and the content sounds like me, not like a brief.",
  },
];

export const brandFits = [
  "Fitness & gym gear",
  "Supplements & nutrition",
  "Activewear & footwear",
  "Health & wellness apps",
  "Accessibility & adaptive products",
  "Physiotherapy & recovery",
  "Speech & confidence",
  "Tech & productivity",
];

export const offers = [
  { t: "Dedicated Reel", d: "A Reel about your product, in my voice, as part of my training or my story." },
  { t: "Story mentions", d: "Short, direct story sets with a link. Good for launches and offers." },
  { t: "Honest review", d: "I use the product in my real life. I tell people what works for a body like mine." },
  { t: "Long-term partner", d: "Content for many months. This gives the most trust, because the audience sees me use the product." },
];

export function brandHref() {
  const subject = "Brand collaboration with @akshaay.lifts";
  const body = [
    "Hi Akshay,",
    "",
    "I'm reaching out from [brand]. We'd like to work with you on:",
    "",
    "Timeline / budget:",
    "",
  ].join("\n");
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
