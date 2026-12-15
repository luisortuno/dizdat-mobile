import { Amplify } from 'aws-amplify';
import { fetchAuthSession, getCurrentUser, signIn, signOut, signUp } from 'aws-amplify/auth';
import { generateClient } from 'aws-amplify/data';

import type { Schema } from '../../amplify/data/resource';
import outputs from '../../amplify_outputs.json';
import type { Credentials } from './recovery';

/** True once `npx ampx sandbox` has written the real amplify_outputs.json. */
export const backendConfigured = Boolean((outputs as { auth?: unknown }).auth);

if (backendConfigured) Amplify.configure(outputs as Parameters<typeof Amplify.configure>[0]);

let client: ReturnType<typeof generateClient<Schema>> | null = null;
function data() {
  client ??= generateClient<Schema>();
  return client;
}

export type Profile = { alias: string; avatarColor: string };

async function currentSub(): Promise<string | null> {
  try {
    const user = await getCurrentUser();
    return user.userId;
  } catch {
    return null;
  }
}

/** Signs in with derived credentials, replacing any other signed-in account. */
export async function signInWith(creds: Credentials): Promise<string> {
  const existing = await getCurrentUser().catch(() => null);
  if (existing?.signInDetails?.loginId === creds.username) return existing.userId;
  if (existing) await signOut();
  const result = await signIn({ username: creds.username, password: creds.password });
  if (!result.isSignedIn) throw new Error(`Sign-in incomplete: ${result.nextStep.signInStep}`);
  const sub = await currentSub();
  if (!sub) throw new Error('No user after sign-in');
  return sub;
}

export async function createAccount(creds: Credentials, profile: Profile): Promise<void> {
  await signUp({ username: creds.username, password: creds.password, options: { userAttributes: { email: creds.username } } });
  const sub = await signInWith(creds);
  const { errors } = await data().models.User.create({ id: sub, alias: profile.alias, avatarColor: profile.avatarColor, is13plus: true });
  if (errors?.length) throw new Error(errors.map((e) => e.message).join('; '));
}

export async function loadProfile(): Promise<Profile | null> {
  const sub = await currentSub();
  if (!sub) return null;
  const { data: user } = await data().models.User.get({ id: sub });
  return user ? { alias: user.alias, avatarColor: user.avatarColor } : null;
}

export async function isSignedIn(): Promise<boolean> {
  const session = await fetchAuthSession().catch(() => null);
  return Boolean(session?.tokens);
}
