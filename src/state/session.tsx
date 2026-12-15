import * as SecureStore from 'expo-secure-store';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { generateAlias, initialsOf, type Alias } from '@/lib/alias';
import { backendConfigured, createAccount, loadProfile, signInWith } from '@/lib/backend';
import type { Choice } from '@/lib/game';
import { credentialsFromCode, generateRecoveryCode } from '@/lib/recovery';

const CODE_KEY = 'dizdat.recoveryCode';
const PROFILE_KEY = 'dizdat.profile';

type Status = 'loading' | 'new' | 'ready';

type Session = {
  status: Status;
  /** 'cloud' when the AWS backend is deployed; 'demo' keeps everything on the phone. */
  mode: 'cloud' | 'demo';
  alias: Alias;
  recoveryCode: string | null;
  votes: Record<string, Choice>;
  rerollAlias: () => void;
  /** Creates the anonymous account. Call only after the age check passed. */
  createAccount: () => Promise<void>;
  /** Restores an account from its recovery code. Returns false if the code is unknown. */
  recover: (code: string) => Promise<boolean>;
  vote: (pollId: string, choice: Choice) => void;
};

const SessionContext = createContext<Session | null>(null);

function aliasFrom(name: string, color: string): Alias {
  return { name, color, initials: initialsOf(name) };
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('loading');
  const [alias, setAlias] = useState<Alias>(() => generateAlias());
  const [recoveryCode, setRecoveryCode] = useState<string | null>(null);
  const [votes, setVotes] = useState<Record<string, Choice>>({});

  // On launch: an existing code means an existing account.
  useEffect(() => {
    (async () => {
      const code = await SecureStore.getItemAsync(CODE_KEY);
      const cached = await SecureStore.getItemAsync(PROFILE_KEY);
      if (!code || !cached) return setStatus('new');
      const { name, color } = JSON.parse(cached) as { name: string; color: string };
      setAlias(aliasFrom(name, color));
      setRecoveryCode(code);
      setStatus('ready');
      // Refresh the sign-in in the background; the app works from cache meanwhile.
      if (backendConfigured) signInWith(await credentialsFromCode(code)).catch(() => undefined);
    })().catch(() => setStatus('new'));
  }, []);

  const saveLocally = useCallback(async (code: string, next: Alias) => {
    await SecureStore.setItemAsync(CODE_KEY, code);
    await SecureStore.setItemAsync(PROFILE_KEY, JSON.stringify({ name: next.name, color: next.color }));
    setRecoveryCode(code);
    setAlias(next);
    setStatus('ready');
  }, []);

  const value = useMemo<Session>(
    () => ({
      status,
      mode: backendConfigured ? 'cloud' : 'demo',
      alias,
      recoveryCode,
      votes,
      rerollAlias: () => setAlias(generateAlias()),
      createAccount: async () => {
        const code = generateRecoveryCode();
        if (backendConfigured) {
          await createAccount(await credentialsFromCode(code), { alias: alias.name, avatarColor: alias.color });
        }
        await saveLocally(code, alias);
      },
      recover: async (code) => {
        if (!backendConfigured) return false;
        try {
          await signInWith(await credentialsFromCode(code));
          const profile = await loadProfile();
          if (!profile) return false;
          await saveLocally(code, aliasFrom(profile.alias, profile.avatarColor));
          return true;
        } catch {
          return false;
        }
      },
      vote: (pollId, choice) => setVotes((prev) => (prev[pollId] ? prev : { ...prev, [pollId]: choice })),
    }),
    [status, alias, recoveryCode, votes, saveLocally],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): Session {
  const session = useContext(SessionContext);
  if (!session) throw new Error('useSession must be used inside SessionProvider');
  return session;
}
