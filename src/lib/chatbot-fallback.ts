import { achievements, education, profile } from "@/data/profile";
import { projectOverrides } from "@/data/project-overrides";
import { publications, statusText } from "@/data/publications";
import { programmingLanguages, skillGroups } from "@/data/skills";
import type { Project } from "@/types";

/**
 * Local intent responder used when Gemini is unavailable (no key, quota,
 * network). Answers come only from the verified data files.
 */

type Lang = "en" | "bn" | "banglish";

interface Intent {
  id: string;
  keywords: string[];
  answer: (ctx: Ctx) => string;
}

interface Ctx {
  lang: Lang;
  projects: Project[];
}

const BENGALI = /[\u0980-\u09FF]/;
const BANGLISH_HINTS = /\b(ki|kemon|koro|kore|ache|achhe|tumi|apni|amake|bolo|bolen|ar|naki|kothay|kivabe|keno|onar|tar|uni|vai|bhai|kon|koyta|janao|jante|chai)\b/i;

function detectLang(text: string): Lang {
  if (BENGALI.test(text)) return "bn";
  if (BANGLISH_HINTS.test(text)) return "banglish";
  return "en";
}

const repoLink = (name: string, owner: string = profile.githubUser) => `[${name}](https://github.com/${owner}/${name})`;
const pub = (id: string) => publications.find((p) => p.id === id)!;
const override = (repo: string) => projectOverrides.find((o) => o.repo.toLowerCase() === repo.toLowerCase())!;

function projectAnswer(repo: string, linkRepo = true): string {
  const o = override(repo);
  const link = linkRepo && !o.curatedKind ? ` Code: ${repoLink(o.repo, o.owner)}.` : o.curatedKind === "private" ? " The repository is private." : o.curatedKind === "research" ? " The code is not public yet." : "";
  const demo = o.demoUrl ? ` Demo: [${o.demoLabel ?? "live demo"}](${o.demoUrl}).` : "";
  return `**${o.title}**: ${o.summary}\n\n${o.highlights.slice(0, 3).map((h) => `- ${h}`).join("\n")}\n\n${link}${demo}`.trim();
}

const intents: Intent[] = [
  {
    id: "papers",
    keywords: ["paper", "papers", "publication", "publications", "iccit", "ieee", "research", "manuscript", "accepted", "published", "gobeshona", "গবেষণা", "পেপার", "প্রকাশনা"],
    answer: () => {
      const iccit = publications.filter((p) => p.venue);
      const review = publications.filter((p) => !p.venue);
      return [
        `Nahid is first author on **${iccit.length} IEEE ICCIT 2026 papers**:`,
        ...iccit.map((p) => `- **${p.short}** (${statusText(p)}): ${p.metrics[0]}.`),
        "",
        `He also has ${review.length} manuscripts under review: ${review.map((p) => `**${p.short}**`).join(", ")}.`,
      ].join("\n");
    },
  },
  {
    id: "truststream",
    keywords: ["truststream", "c2pa", "hls", "provenance", "news", "streaming", "thesis"],
    answer: () =>
      `${projectAnswer("TrustStream")}\n\nThe paper version, TrustStream-Fabric, is **${statusText(pub("truststream-fabric"))}**.`,
  },
  {
    id: "ccrm",
    keywords: ["ccrm", "gossip", "revocation", "credential", "cross-chain", "crosschain", "besu", "merkle"],
    answer: () => `${projectAnswer("CCRM")}\n\nStatus: **${statusText(pub("ccrm"))}**.`,
  },
  {
    id: "rag",
    keywords: ["rag", "bengali", "bangla", "retrieval", "citation", "tydi", "xlm", "nlp", "বাংলা"],
    answer: () => `${projectAnswer("bengali-rag")}\n\nStatus: **${statusText(pub("bengali-rag"))}**.`,
  },
  {
    id: "triage",
    keywords: ["triage", "clinical", "agent", "agents", "agentclinic", "qwen", "phi", "trajectory", "llm"],
    answer: () => `${projectAnswer("TRIAGE")}\n\nStatus: **Under Review**.`,
  },
  {
    id: "sentinelveil",
    keywords: ["sentinelveil", "sentinel", "surveillance", "post-quantum", "quantum", "zk", "snark", "rollup"],
    answer: () => `${projectAnswer("SentinelVeil")}\n\nStatus: **Under Review**.`,
  },
  {
    id: "cpc",
    keywords: ["cpc", "causal", "prnu", "gyroscope", "dempster", "shafer", "sensor", "tps"],
    answer: () => `${projectAnswer("CPC")}\n\nStatus: **Under Review**.`,
  },
  {
    id: "vintbd",
    keywords: ["vintbd", "ecommerce", "e-commerce", "clothing", "shop", "store", "prisma"],
    answer: () => projectAnswer("VintBD"),
  },
  {
    id: "trackbangla",
    keywords: ["trackbangla", "travel", "flutter", "mobile", "app", "tourism", "firebase"],
    answer: () => projectAnswer("trackbangla"),
  },
  {
    id: "skills",
    keywords: ["stack", "skill", "skills", "tech", "technology", "technologies", "language", "languages", "tools", "framework", "fullstack", "full-stack", "frontend", "backend", "ai", "ml", "blockchain"],
    answer: () =>
      [
        `**Languages:** ${programmingLanguages.slice(0, 6).join(", ")} and more.`,
        ...skillGroups.map((g) => `- **${g.title}:** ${g.core.slice(0, 6).join(", ")}`),
      ].join("\n"),
  },
  {
    id: "education",
    keywords: ["education", "study", "studies", "university", "aust", "cgpa", "gpa", "degree", "graduate", "graduation", "hsc", "course", "coursework", "porashona", "পড়াশোনা"],
    answer: () =>
      `Nahid is doing a **${education.degree}** at ${education.school}, ${education.period}, with a CGPA of **${education.cgpa}/${education.cgpaScale}** (${education.cgpaNote}). His thesis is **${education.thesis.name}**. Before that he completed ${education.hsc.title} at ${education.hsc.school} with GPA ${education.hsc.gpa}.`,
  },
  {
    id: "contact",
    keywords: ["contact", "hire", "hiring", "email", "mail", "reach", "phone", "linkedin", "available", "availability", "job", "opportunity", "collaborate", "collaboration", "jogajog", "যোগাযোগ", "ইমেইল"],
    answer: ({ lang }) =>
      lang === "bn"
        ? `নাহিদের সাথে যোগাযোগ করতে ইমেইল করুন **${profile.email}** ঠিকানায়। এছাড়া [LinkedIn](${profile.linkedin}) এবং [GitHub](${profile.github}) এও পাবেন। তিনি Software Engineering, Blockchain এবং AI/ML সুযোগ ও গবেষণা সহযোগিতার জন্য আগ্রহী।`
        : lang === "banglish"
          ? `Nahid er sathe jogajog korte email korun **${profile.email}** e. [LinkedIn](${profile.linkedin}) ar [GitHub](${profile.github}) eo paben. Uni Software Engineering, Blockchain ar AI/ML opportunity ebong research collaboration er jonno open.`
          : `The best way to reach Nahid is email: **${profile.email}**. You can also find him on [LinkedIn](${profile.linkedin}) and [GitHub](${profile.github}). He is ${profile.availability.charAt(0).toLowerCase()}${profile.availability.slice(1)}.`,
  },
  {
    id: "achievements",
    keywords: ["award", "awards", "achievement", "achievements", "carnival", "club", "pubg", "efootball", "competition", "hackathon", "olympiad"],
    answer: () => `Highlights from Nahid's activities:\n${achievements.map((a) => `- ${a.title} (${a.context})`).join("\n")}`,
  },
  {
    id: "location",
    keywords: ["where", "location", "based", "live", "dhaka", "bangladesh", "country", "kothay"],
    answer: () => `Nahid is based in **${profile.location}**.`,
  },
  {
    id: "spoken",
    keywords: ["speak", "spoken", "english", "hindi", "bengali", "native"],
    answer: () => `Nahid speaks ${profile.languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}.`,
  },
  {
    id: "github",
    keywords: ["github", "repo", "repos", "repository", "repositories", "projects", "project", "code", "open source"],
    answer: ({ projects }) => {
      const live = projects.filter((p) => p.githubUrl).slice(0, 5);
      return [
        `Nahid's code is on [GitHub](${profile.github}). Some public repositories:`,
        ...live.map((p) => `- [${p.title}](${p.githubUrl}): ${p.headline}`),
      ].join("\n");
    },
  },
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "salam", "assalamualaikum", "kemon", "হ্যালো", "আসসালামু"],
    answer: ({ lang }) =>
      lang === "bn"
        ? "হ্যালো! আমি নাহিদের পোর্টফোলিও সহকারী। তাঁর গবেষণা, প্রজেক্ট, স্কিল বা যোগাযোগ সম্পর্কে জিজ্ঞেস করুন।"
        : lang === "banglish"
          ? "Hello! Ami Nahid er portfolio assistant. Onar research, project, skill ba contact niye jiggesh korun."
          : "Hi! I am Nahid's portfolio assistant. Ask me about his research papers, projects, tech stack or how to contact him.",
  },
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function score(tokens: string[], raw: string, intent: Intent): number {
  let s = 0;
  for (const kw of intent.keywords) {
    if (kw.includes(" ") || BENGALI.test(kw)) {
      if (raw.includes(kw)) s += 2;
    } else if (tokens.includes(kw)) {
      s += kw.length > 4 ? 2 : 1;
    }
  }
  return s;
}

const unknown: Record<Lang, string> = {
  en: `I do not have that information. For anything not covered on this site, please email Nahid at **${profile.email}**.`,
  bn: `এই তথ্যটি আমার কাছে নেই। বিস্তারিত জানতে নাহিদকে **${profile.email}** ঠিকানায় ইমেইল করুন।`,
  banglish: `Ei info ta amar kache nei. Details jante Nahid ke **${profile.email}** e email korun.`,
};

const localNote: Record<Lang, string> = {
  en: "",
  bn: "_(স্থানীয় মোডে বিস্তারিত উত্তর ইংরেজিতে দেওয়া হচ্ছে।)_\n\n",
  banglish: "_(Local mode e details English e dewa hocche.)_\n\n",
};

export function fallbackAnswer(question: string, projects: Project[] = []): string {
  const raw = question.toLowerCase();
  const tokens = tokenize(question);
  const lang = detectLang(question);
  const ctx: Ctx = { lang, projects };

  const ranked = intents
    .map((intent) => ({ intent, s: score(tokens, raw, intent) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s);

  if (ranked.length === 0) return unknown[lang];

  const top = ranked[0];
  const localised = top.intent.id === "contact" || top.intent.id === "greeting";
  const parts = [top.intent.answer(ctx)];

  // Combine two specific project intents, e.g. "TrustStream and CCRM".
  const second = ranked[1];
  const specific = ["truststream", "ccrm", "rag", "triage", "sentinelveil", "cpc", "vintbd", "trackbangla"];
  if (second && specific.includes(top.intent.id) && specific.includes(second.intent.id) && second.s >= 2) {
    parts.push(second.intent.answer(ctx));
  }

  return (localised ? "" : localNote[lang]) + parts.join("\n\n");
}
