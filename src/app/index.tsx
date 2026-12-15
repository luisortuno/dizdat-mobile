import { Redirect } from 'expo-router';

import { useSession } from '@/state/session';

export default function Index() {
  const { onboarded } = useSession();
  return <Redirect href={onboarded ? '/(tabs)' : '/welcome'} />;
}
