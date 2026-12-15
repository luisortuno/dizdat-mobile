/**
 * Question assistant: warns when a question can't be answered with yes or no.
 * Simple word rules, no AI. Spanish and English.
 */
const CHOICE_PATTERNS = [
  /\b(cu[aá]l|cu[aá]les|qu[eé]|c[oó]mo|d[oó]nde|cu[aá]ndo|cu[aá]nto|qui[eé]n|por qu[eé])\b/i,
  /\b(which|what|how|where|when|who|why)\b/i,
  /\s(o|u|or)\s/i,
];

export function isYesNoQuestion(question: string): boolean {
  const text = question.trim();
  if (text.length < 5) return true; // too short to judge; no warning yet
  return !CHOICE_PATTERNS.some((pattern) => pattern.test(text));
}
