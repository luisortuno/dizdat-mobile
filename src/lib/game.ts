export type Choice = 'YES' | 'NO';
export type Outcome = 'match' | 'minority' | 'split';

/** Provisional outcome of a vote against the current counts (vote included). */
export function outcomeFor(choice: Choice, yes: number, no: number): Outcome {
  if (yes === no) return 'split';
  const majority: Choice = yes > no ? 'YES' : 'NO';
  return majority === choice ? 'match' : 'minority';
}

export function percentages(yes: number, no: number): { yes: number; no: number } {
  const total = yes + no;
  if (total === 0) return { yes: 0, no: 0 };
  const yesPct = Math.round((yes / total) * 100);
  return { yes: yesPct, no: 100 - yesPct };
}
