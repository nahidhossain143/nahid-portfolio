import { achievements, education, profile } from "@/data/profile";
import { projectOverrides } from "@/data/project-overrides";
import { publications, statusText } from "@/data/publications";
import { programmingLanguages, skillGroups } from "@/data/skills";
import type { Project } from "@/types";

/**
 * Grounded local responder used when Gemini is unavailable (missing key, quota,
 * or network timeout). Answers strictly from verified data files in English,
 * বাংলা, and Banglish.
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
const BANGLISH_HINTS =
  /\b(ki|kemon|koro|kore|ache|achhe|tumi|apni|amake|bolo|bolen|ar|naki|kothay|kivabe|keno|onar|tar|uni|vai|bhai|kon|koyta|janao|jante|chai|shomporke|somporke|jogajog|gobeshona)\b/i;

function detectLang(text: string): Lang {
  if (BENGALI.test(text)) return "bn";
  if (BANGLISH_HINTS.test(text)) return "banglish";
  return "en";
}

const repoLink = (name: string, owner: string = profile.githubUser) =>
  `[${name}](https://github.com/${owner}/${name})`;
const pub = (id: string) => publications.find((p) => p.id === id)!;
const override = (repo: string) =>
  projectOverrides.find((o) => o.repo.toLowerCase() === repo.toLowerCase())!;

function projectAnswer(repo: string, linkRepo = true): string {
  const o = override(repo);
  const link =
    linkRepo && !o.curatedKind
      ? ` Code: ${repoLink(o.repo, o.owner)}.`
      : o.curatedKind === "private"
        ? " Repository is private (walkthrough available on request)."
        : o.curatedKind === "research"
          ? " Research implementation (public artifact release pending)."
          : "";
  const demo = o.demoUrl ? ` Demo: [${o.demoLabel ?? "live demo"}](${o.demoUrl}).` : "";
  return `**${o.title}** (${o.maturity ?? "System"}): ${o.summary}\n\n${o.highlights
    .slice(0, 3)
    .map((h) => `- ${h}`)
    .join("\n")}\n\n${link}${demo}`.trim();
}

const intents: Intent[] = [
  {
    id: "interests",
    keywords: [
      "interest",
      "interests",
      "focus",
      "areas",
      "explore",
      "exploring",
      "topic",
      "topics",
      "আগ্রহ",
      "বিষয়",
    ],
    answer: ({ lang }) => {
      if (lang === "bn") {
        return [
          `**${profile.name}**-এর প্রধান গবেষণার ক্ষেত্রসমূহ:`,
          ...profile.researchInterests.map((i) => `- ${i}`),
          `\nতিনি MSc গবেষণা তত্ত্বাবধান ও একাডেমিক সহযোগিতার জন্য উন্মুক্ত (**${profile.email}**)।`,
        ].join("\n");
      }
      if (lang === "banglish") {
        return [
          `**${profile.name}** er mul research interest gulo holo:`,
          ...profile.researchInterests.map((i) => `- ${i}`),
          `\nUni MSc research supervision o academic collaboration er jonno available (**${profile.email}**).`,
        ].join("\n");
      }
      return [
        `**${profile.name}'s core research interests:**`,
        ...profile.researchInterests.map((i) => `- ${i}`),
        `\nHe is actively open to MSc research supervision and academic collaborations at **${profile.email}**.`,
      ].join("\n");
    },
  },
  {
    id: "papers",
    keywords: [
      "paper",
      "papers",
      "publication",
      "publications",
      "iccit",
      "ieee",
      "research",
      "manuscript",
      "manuscripts",
      "accepted",
      "published",
      "gobeshona",
      "গবেষণা",
      "পেপার",
      "প্রকাশনা",
    ],
    answer: ({ lang }) => {
      const iccit = publications.filter((p) => p.venue);
      const review = publications.filter((p) => !p.venue);
      if (lang === "bn") {
        return [
          `নাহিদ **IEEE ICCIT 2026**-এ ৩টি পেপারের প্রথম লেখক (First Author):`,
          ...iccit.map((p) => `- **${p.short}** (${statusText(p)}): ${p.metrics.join(", ")}।`),
          "",
          `এছাড়া তাঁর আরও ${review.length}টি ম্যানুস্ক্রিপ্ট বর্তমানে **Under Review** অবস্থায় আছে: ${review
            .map((p) => `**${p.short}**`)
            .join(", ")}।`,
        ].join("\n");
      }
      if (lang === "banglish") {
        return [
          `Nahid **IEEE ICCIT 2026** e 3ti paper er First Author:`,
          ...iccit.map((p) => `- **${p.short}** (${statusText(p)}): ${p.metrics.join(", ")}.`),
          "",
          `Echara onar aro ${review.length}ti manuscript **Under Review** obosthay ache: ${review
            .map((p) => `**${p.short}**`)
            .join(", ")}.`,
        ].join("\n");
      }
      return [
        `Nahid is first author on **${iccit.length} IEEE ICCIT 2026 conference papers**:`,
        ...iccit.map((p) => `- **${p.short}** (${statusText(p)}): ${p.metrics.join(" · ")}.`),
        "",
        `He also has **${review.length} manuscripts under review**: ${review
          .map((p) => `**${p.short}**`)
          .join(", ")}.`,
      ].join("\n");
    },
  },
  {
    id: "truststream",
    keywords: ["truststream", "truststream-fabric", "c2pa", "hls", "provenance", "news", "streaming", "thesis"],
    answer: ({ lang }) => {
      const p = pub("truststream-fabric");
      if (lang === "bn") {
        return `**TrustStream (TrustStream-Fabric)** হলো নাহিদের আন্ডারগ্র্যাজুয়েট থিসিস এবং **${statusText(p)}** পেপার। এটি লাইভ HLS নিউজ স্ট্রিমের প্রতিটি সেগমেন্টকে SHA-256 চেইন হ্যাশ ও C2PA ম্যানিফেস্ট দিয়ে যুক্ত করে, Hyperledger Fabric কনসোর্টিয়ামে অনুমোদন করে এবং Ethereum Sepolia-তে পাবলিক ভেরিফিকেশন দেয়। কোড: ${repoLink("TrustStream")}।`;
      }
      if (lang === "banglish") {
        return `**TrustStream (TrustStream-Fabric)** holo Nahid er undergraduate thesis ebong **${statusText(p)}** paper. Eti live HLS news stream er protiti segment ke SHA-256 hash chain o C2PA manifest diye bind kore, multi-org Hyperledger Fabric consortium e endorse kore ebong Ethereum Sepolia te public verification dey. Code: ${repoLink("TrustStream")}.`;
      }
      return `${projectAnswer("TrustStream")}\n\nPaper status: **${statusText(p)}** (${p.authorContribution}).`;
    },
  },
  {
    id: "ccrm",
    keywords: ["ccrm", "gossip", "revocation", "credential", "cross-chain", "crosschain", "besu", "merkle"],
    answer: () => `${projectAnswer("CCRM")}\n\nPaper status: **${statusText(pub("ccrm"))}**.`,
  },
  {
    id: "rag",
    keywords: ["rag", "bengali", "bangla", "retrieval", "citation", "tydi", "xlm", "mdeberta", "nlp", "বাংলা", "contribution"],
    answer: ({ lang }) => {
      const p = pub("bengali-rag");
      if (lang === "bn") {
        return `**Provenance-Oriented Bengali RAG** (${statusText(p)}) পেপারে নাহিদ প্রথম লেখক হিসেবে ৩৩,৯৬১টি বাংলা চাঙ্কের ওপর হাইব্রিড রিট্রিভার (BM25 + দুটি ডেন্স রিট্রিভার + RRF + ক্রস-এনকোডার রির‍্যাঙ্কিং) তৈরি করেন, যা Recall@20 **0.20 থেকে 0.62**-এ উন্নীত করে। পাশাপাশি mDeBERTa NLI অডিটের মাধ্যমে দেখান যে জেনারেট করা বাক্যের ৯৮%-এ সোর্স ট্যাগ থাকলেও প্রকৃত সমর্থন ছিল মাত্র ১৯%-এ।`;
      }
      if (lang === "banglish") {
        return `**Provenance-Oriented Bengali RAG** (${statusText(p)}) paper e First Author hisebe Nahid 33,961ti Bengali chunk er upor hybrid multi-view retriever (BM25 + dual dense + RRF + cross-encoder reranking) design koren, ja Recall@20 **0.20 theke 0.62** e tule ane. Echaraw mDeBERTa NLI audit diye dekhan je 98% sentence e citation tag thakleo ashole 19% truly supported.`;
      }
      return `${projectAnswer("bengali-rag")}\n\n**Nahid's contribution:** ${p.authorContribution}\nStatus: **${statusText(p)}**.`;
    },
  },
  {
    id: "triage",
    keywords: ["triage", "clinical", "agent", "agents", "agentclinic", "qwen", "phi", "trajectory", "llm"],
    answer: () => `${projectAnswer("TRIAGE")}\n\nPaper status: **Under Review** (Sole author).`,
  },
  {
    id: "sentinelveil",
    keywords: ["sentinelveil", "sentinel", "surveillance", "post-quantum", "quantum", "zk", "snark", "rollup"],
    answer: () => `${projectAnswer("SentinelVeil")}\n\nPaper status: **Under Review** (Sole author).`,
  },
  {
    id: "cpc",
    keywords: ["cpc", "causal", "prnu", "gyroscope", "dempster", "shafer", "sensor", "tps"],
    answer: () => `${projectAnswer("CPC")}\n\nPaper status: **Under Review** (Sole author).`,
  },
  {
    id: "insightdocs",
    keywords: ["insightdocs", "document", "pdf", "ollama", "chromadb", "local"],
    answer: () => projectAnswer("document-aware-chatbot"),
  },
  {
    id: "secureether",
    keywords: ["secureether", "fraud", "shap", "xgboost"],
    answer: () => projectAnswer("SecureEther"),
  },
  {
    id: "wardrobe",
    keywords: ["wardrobe", "3d", "webgl", "glsl", "three", "shader", "shaders"],
    answer: () => projectAnswer("Interactive-3D-Wardrobe"),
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
    keywords: [
      "stack",
      "skill",
      "skills",
      "tech",
      "technology",
      "technologies",
      "use",
      "uses",
      "language",
      "languages",
      "tools",
      "framework",
      "fullstack",
      "full-stack",
      "frontend",
      "backend",
      "ai",
      "ml",
      "blockchain",
      "স্কিল",
      "প্রযুক্তি",
    ],
    answer: ({ lang }) => {
      if (lang === "bn") {
        return [
          `**প্রোগ্রামিং ভাষা:** ${programmingLanguages.join(", ")}।`,
          ...skillGroups.map((g) => `- **${g.title}:** ${g.core.slice(0, 6).join(", ")}`),
        ].join("\n");
      }
      return [
        `**Programming Languages:** ${programmingLanguages.join(", ")}.`,
        ...skillGroups.map((g) => `- **${g.title}:** ${g.core.slice(0, 6).join(", ")}`),
      ].join("\n");
    },
  },
  {
    id: "education",
    keywords: [
      "education",
      "study",
      "studies",
      "university",
      "aust",
      "cgpa",
      "gpa",
      "degree",
      "graduate",
      "graduation",
      "hsc",
      "course",
      "coursework",
      "porashona",
      "পড়াশোনা",
    ],
    answer: ({ lang }) => {
      if (lang === "bn") {
        return `নাহিদ **${education.school}**-এ **${education.degree}** অধ্যয়ন করছেন (${education.period}, ${education.statusNote}), যেখানে ৭ম সেমিস্টার পর্যন্ত তাঁর CGPA **${education.cgpa}/${education.cgpaScale}**। তাঁর থিসিস **${education.thesis.name}** IEEE ICCIT 2026-এ Accepted হয়েছে। এর আগে তিনি ${education.hsc.school} থেকে HSC-তে **GPA ${education.hsc.gpa}** অর্জন করেন।`;
      }
      return `Nahid is completing his **${education.degree}** at **${education.school}** (${education.period}, ${education.statusNote}) with a verified CGPA of **${education.cgpa}/${education.cgpaScale}** (${education.cgpaNote}). His undergraduate thesis **${education.thesis.name}** is accepted at IEEE ICCIT 2026. Prior to AUST, he earned GPA **${education.hsc.gpa}** in HSC (Science) at ${education.hsc.school}.`;
    },
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "hire",
      "hiring",
      "email",
      "mail",
      "reach",
      "phone",
      "linkedin",
      "available",
      "availability",
      "job",
      "opportunity",
      "collaborate",
      "collaboration",
      "msc",
      "supervision",
      "supervisor",
      "cv",
      "resume",
      "jogajog",
      "যোগাযোগ",
      "ইমেইল",
    ],
    answer: ({ lang }) =>
      lang === "bn"
        ? `হ্যাঁ, নাহিদ MSc গবেষণা তত্ত্বাবধান, একাডেমিক গবেষণা সহযোগিতা এবং Software / Blockchain / AI-ML ইঞ্জিনিয়ারিং সুযোগের জন্য উন্মুক্ত। সরাসরি ইমেইল করুন **${profile.email}** ঠিকানায়, অথবা [LinkedIn](${profile.linkedin}) ও [GitHub](${profile.github})-এ যোগাযোগ করুন।`
        : lang === "banglish"
          ? `Hyan, Nahid MSc research supervision, academic collaboration ebong Software / Blockchain / AI-ML engineering opportunity er jonno available. Sorasori email korun **${profile.email}** e, othoba [LinkedIn](${profile.linkedin}) ar [GitHub](${profile.github}) e connect korun.`
          : `Yes — Nahid is **${profile.availability.charAt(0).toLowerCase()}${profile.availability.slice(1)}**. The fastest way to reach him is via email at **${profile.email}**, or on [LinkedIn](${profile.linkedin}) and [GitHub](${profile.github}). You can also download his [Academic & Engineering CV](/resumes/Md_Nahid_Hossain_General.pdf).`,
  },
  {
    id: "achievements",
    keywords: [
      "award",
      "awards",
      "achievement",
      "achievements",
      "carnival",
      "club",
      "competition",
      "hackathon",
      "olympiad",
    ],
    answer: () =>
      `Academic & leadership highlights:\n${achievements.map((a) => `- **${a.title}** (${a.context})`).join("\n")}`,
  },
  {
    id: "location",
    keywords: ["where", "location", "based", "live", "dhaka", "bangladesh", "country", "kothay"],
    answer: () => `Nahid is based in **${profile.location}** (${profile.affiliation}).`,
  },
  {
    id: "spoken",
    keywords: ["speak", "spoken", "english", "hindi", "native"],
    answer: () =>
      `Nahid speaks ${profile.languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}.`,
  },
  {
    id: "github",
    keywords: ["github", "repo", "repos", "repository", "repositories", "projects", "project", "code", "open source"],
    answer: ({ projects }) => {
      const live = projects.filter((p) => p.githubUrl).slice(0, 6);
      return [
        `Nahid's open-source repositories are on [GitHub](${profile.github}):`,
        ...live.map((p) => `- [${p.title}](${p.githubUrl}): ${p.headline}`),
      ].join("\n");
    },
  },
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "salam", "assalamualaikum", "kemon", "হ্যালো", "আসসালামু"],
    answer: ({ lang }) =>
      lang === "bn"
        ? "হ্যালো! আমি নাহিদের রিসার্চ ও পোর্টফোলিও সহকারী। তাঁর IEEE ICCIT 2026 পেপার, TrustStream, Bengali RAG, প্রজেক্ট বা যোগাযোগ সম্পর্কে যেকোনো প্রশ্ন করুন।"
        : lang === "banglish"
          ? "Hello! Ami Nahid er Research & Portfolio Assistant. Onar IEEE ICCIT 2026 papers, TrustStream, Bengali RAG, tech stack ba collaboration niye jiggesh korun."
          : "Hello! I am Nahid's Research & Portfolio Assistant. Ask me about his IEEE ICCIT 2026 papers, TrustStream, Bengali RAG, engineering systems, or availability for research collaboration.",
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
  en: `That specific detail is not listed in the verified portfolio data. Please reach out directly to Nahid at **${profile.email}** for manuscripts or additional information.`,
  bn: `এই সুনির্দিষ্ট তথ্যটি পোর্টফোলিওর যাচাইকৃত ডেটায় উল্লেখ নেই। বিস্তারিত জানতে অনুগ্রহ করে নাহিদকে **${profile.email}** ঠিকানায় ইমেইল করুন।`,
  banglish: `Ei specific totthoti verified portfolio data te nei. Details ba manuscript er jonno Nahid ke **${profile.email}** e email korun.`,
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
  const parts = [top.intent.answer(ctx)];

  const second = ranked[1];
  const specific = [
    "truststream",
    "ccrm",
    "rag",
    "triage",
    "sentinelveil",
    "cpc",
    "insightdocs",
    "secureether",
    "wardrobe",
    "vintbd",
    "trackbangla",
  ];
  if (second && specific.includes(top.intent.id) && specific.includes(second.intent.id) && second.s >= 2) {
    parts.push(second.intent.answer(ctx));
  }

  return parts.join("\n\n");
}
