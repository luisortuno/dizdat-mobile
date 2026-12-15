import { CryptoDigestAlgorithm, digestStringAsync, getRandomBytes } from 'expo-crypto';

/** Crockford base32: no I, L, O or U, so the code is easy to copy by hand. */
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
export const CODE_LENGTH = 12;

/** New 12-character recovery code (60 bits of randomness). */
export function generateRecoveryCode(): string {
  const bytes = getRandomBytes(CODE_LENGTH);
  return Array.from(bytes, (b) => ALPHABET[b & 31]).join('');
}

/** "ABCD-EFGH-JKMN" for display. */
export function formatCode(code: string): string {
  return code.match(/.{1,4}/g)?.join('-') ?? code;
}

/** Accepts what people type: lower case, spaces, dashes, O for 0, I/L for 1. */
export function normalizeCode(input: string): string | null {
  const code = input
    .toUpperCase()
    .replace(/[\s-]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1');
  if (code.length !== CODE_LENGTH) return null;
  return [...code].every((c) => ALPHABET.includes(c)) ? code : null;
}

export type Credentials = { username: string; password: string };

/**
 * The account's sign-in is derived from the code, so the code alone recovers
 * the account and the server never stores anything personal. The address
 * below is not real and receives no mail.
 */
export async function credentialsFromCode(code: string): Promise<Credentials> {
  const userHash = await digestStringAsync(CryptoDigestAlgorithm.SHA256, `dizdat:user:${code}`);
  const passHash = await digestStringAsync(CryptoDigestAlgorithm.SHA256, `dizdat:pass:${code}`);
  return {
    username: `${userHash.slice(0, 32)}@anon.dizdat.app`,
    // Cognito's default policy wants upper, lower, digit and symbol.
    password: `${passHash.slice(0, 40)}Dz9!`,
  };
}
