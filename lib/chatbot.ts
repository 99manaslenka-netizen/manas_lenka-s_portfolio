import { profile, skillGroups, projects, education, responsibilities, genAI, azure, aws } from "@/lib/data";

export type ChatMessage = { role: "bot" | "user"; text: string };

export const QUICK_REPLIES = ["About", "Skills", "Experience", "Projects", "Generative AI", "Azure", "AWS", "Education", "Contact", "Resume"];

export const GREETING = `Hi, I'm a assistant for ${profile.name}. Ask me about his background, skills, experience, or how to get in touch — or tap a topic below.`;

type Intent = { test: RegExp; reply: () => string };

const intents: Intent[] = [
  {
    test: /\b(hi|hello|hey|yo)\b/i,
    reply: () => `Hello! Ask me about ${profile.name}'s skills, experience, projects, or contact details.`,
  },
  {
    test: /\b(who|about|introduce|yourself)\b/i,
    reply: () => `${profile.name} is a ${profile.role} based in ${profile.location}, with ${profile.experience} years of experience. ${profile.intro}`,
  },
  {
    test: /\b(generative ai|gen ai|genai|llm|prompt|rag|vector|agent|langchain)\b/i,
    reply: () => `${genAI.intro}\n\n${genAI.focusAreas.map((a) => `${a.title}: ${a.description}`).join("\n\n")}`,
  },
  {
    test: /\b(azure|app service|key vault|azure devops|app insights)\b/i,
    reply: () => `${azure.intro}\n\n${azure.services.map((s) => `${s.title}: ${s.description}`).join("\n\n")}`,
  },
  {
    test: /\b(rekognition|textract|facial recognition|face detection|ocr|document intelligence)\b/i,
    reply: () => aws.intelligence.items.map((i) => `${i.title}${i.subtitle ? ` (${i.subtitle})` : ""}: ${i.description}`).join("\n\n"),
  },
  {
    test: /\b(aws|amazon web services|ec2|lambda|s3|cloudwatch|iam)\b/i,
    reply: () => `${aws.intro}\n\n${aws.core.map((s) => `${s.title}: ${s.description}`).join("\n\n")}`,
  },
  {
    test: /\b(skill|tech|stack|language|tool|technolog)/i,
    reply: () => skillGroups.map((g) => `${g.title}: ${g.items.join(", ")}`).join("\n"),
  },
  {
    test: /\b(experience|work|role|job|responsib|career)\b/i,
    reply: () => `${profile.experience} years of experience, currently a Full Stack Senior Software Developer at Enoviq Technology. A few highlights:\n${responsibilities.slice(0, 4).map((r) => `• ${r}`).join("\n")}`,
  },
  {
    test: /\b(project|portfolio|work(ed)? on|built|case stud)/i,
    reply: () => projects.map((p) => `${p.title} — ${p.description}`).join("\n\n"),
  },
  {
    test: /\b(educat|degree|university|college|study|studied)\b/i,
    reply: () => `${education.degree} from ${education.institution} (${education.period}).`,
  },
  {
    test: /\b(contact|email|reach|phone|linkedin|hire|opportunit)/i,
    reply: () => `You can reach ${profile.name} at ${profile.email} or ${profile.phone}, or connect on LinkedIn: ${profile.linkedin}`,
  },
  {
    test: /\b(resume|cv|download)\b/i,
    reply: () => `You can download the resume here: ${profile.resume}`,
  },
  {
    test: /\b(location|based|where|live|city)\b/i,
    reply: () => `${profile.name} is based in ${profile.location}.`,
  },
  {
    test: /\b(available|open to|freelance|hiring)\b/i,
    reply: () => `${profile.name} is available for the right opportunity — feel free to reach out at ${profile.email}.`,
  },
  {
    test: /\b(thank|thanks|thx|cheers)\b/i,
    reply: () => "You're welcome! Let me know if there's anything else you'd like to know.",
  },
  {
    test: /\b(bye|goodbye|see you)\b/i,
    reply: () => "Thanks for stopping by — hope to hear from you soon!",
  },
];

export function getBotReply(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "Go ahead, ask me something about Manas's background or work.";
  for (const intent of intents) {
    if (intent.test.test(trimmed)) return intent.reply();
  }
  return `I'm not sure about that one — but I can tell you about ${profile.name}'s skills, experience, projects, education, or how to get in touch. Try one of the topics below.`;
}
