import { router } from 'expo-router';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { PrimaryButton } from '@/components/PrimaryButton';
import { strings } from '@/i18n';
import { formatCode } from '@/lib/recovery';
import { useSession } from '@/state/session';
import { colors, fonts, radius } from '@/theme';

const t = strings.recoveryCode;

export default function RecoveryCode() {
  const { recoveryCode } = useSession();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background, padding: 24, gap: 16 }}>
      <AppText variant="title" accessibilityRole="header">{t.title}</AppText>
      <View style={{ backgroundColor: colors.surface, borderRadius: radius.xl, paddingVertical: 28, alignItems: 'center' }}>
        <AppText selectable style={{ fontFamily: fonts.display, fontSize: 30, letterSpacing: 2 }}>
          {recoveryCode ? formatCode(recoveryCode) : '—'}
        </AppText>
      </View>
      <AppText style={{ color: colors.inkSoft, lineHeight: 22 }}>{t.body}</AppText>
      <AppText variant="caption" style={{ fontSize: 13 }}>{t.lost}</AppText>
      <View style={{ flex: 1 }} />
      <PrimaryButton label={t.done} onPress={() => router.back()} />
    </SafeAreaView>
  );
}
