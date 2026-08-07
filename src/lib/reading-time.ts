const WORDS_PER_MINUTE = 220;
const CODE_BLOCK_ALLOWANCE_MINUTES = 0.4;

/** Rough reading time in whole minutes, floored at 1. */
export const readingMinutes = (markdown: string): number => {
  // Fenced code is skimmed rather than read, so it should not inflate the count
  // as much as prose does. Strip it, then add a flat allowance per block.
  const fences = markdown.match(/```/gu)?.length ?? 0;
  const prose = markdown.replaceAll(/```[\s\S]*?```/gu, " ");
  const words = prose.split(/\s+/u).filter(Boolean).length;
  const codeAllowance = Math.floor(fences / 2) * CODE_BLOCK_ALLOWANCE_MINUTES;

  return Math.max(1, Math.round(words / WORDS_PER_MINUTE + codeAllowance));
};
