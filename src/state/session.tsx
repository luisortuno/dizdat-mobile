import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { generateAlias, type Alias } from '@/lib/alias';
import type { Choice } from '@/lib/game';

/**
 * In-memory session for milestone 1. In milestone 2 the anonymous account is
 * created in Cognito and its keys are kept in expo-secure-store.
 */
type Session = {
  onboarded: boolean;
  alias: Alias;
  votes: Record<string, Choice>;
  rerollAlias: () => void;
  completeOnboarding: () => void;
  vote: (pollId: string, choice: Choice) => void;
};

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [onboarded, setOnboarded] = useState(false);
  const [alias, setAlias] = useState<Alias>(() => generateAlias());
  const [votes, setVotes] = useState<Record<string, Choice>>({});

  const value = useMemo<Session>(
    () => ({
      onboarded,
      alias,
      votes,
      rerollAlias: () => setAlias(generateAlias()),
      completeOnboarding: () => setOnboarded(true),
      vote: (pollId, choice) => setVotes((prev) => (prev[pollId] ? prev : { ...prev, [pollId]: choice })),
    }),
    [onboarded, alias, votes],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): Session {
  const session = useContext(SessionContext);
  if (!session) throw new Error('useSession must be used inside SessionProvider');
  return session;
}
