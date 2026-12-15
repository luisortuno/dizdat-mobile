/**
 * Generated aliases: nobody types a free-form name, so there are no real
 * names or insults to moderate. In milestone 2 the server confirms uniqueness.
 */
const ADJECTIVES = ['Lime', 'Coral', 'Violet', 'Swift', 'Calm', 'Bold', 'Sunny', 'Quiet', 'Lucky', 'Brave', 'Mint', 'Amber'];
const ANIMALS = ['Fox', 'Otter', 'Panda', 'Hawk', 'Lynx', 'Koala', 'Heron', 'Gecko', 'Bison', 'Robin', 'Seal', 'Moth'];
const AVATAR_COLORS = ['#B8F04A', '#FF7A6B', '#EDE8FD', '#FFD66B', '#8FE3D1', '#FFB4D9'];

export type Alias = { name: string; initials: string; color: string };

export function generateAlias(random: () => number = Math.random): Alias {
  const pick = <T,>(list: readonly T[]) => list[Math.floor(random() * list.length)];
  const adjective = pick(ADJECTIVES);
  const animal = pick(ANIMALS);
  const number = 100 + Math.floor(random() * 900);
  return {
    name: `${adjective} ${animal} ${number}`,
    initials: `${adjective[0]}${animal[0]}`,
    color: pick(AVATAR_COLORS),
  };
}

/** "Lime Fox 42" → "LF". */
export function initialsOf(name: string): string {
  return name
    .split(' ')
    .filter((part) => /^[A-Za-z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
