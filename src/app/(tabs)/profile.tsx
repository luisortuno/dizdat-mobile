import { router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Avatar } from '@/components/Avatar';
import { PROFILE_STATS as s } from '@/data/mock';
import { fmt, languageName, strings } from '@/i18n';
import { useSession } from '@/state/session';
import { colors, fonts, radius } from '@/theme';

const t = strings.profile;

export default function Profile() {
  const { alias } = useSession();
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 4 }}>
          <Avatar initials={alias.initials} color={alias.color} size={56} />
          <View style={{ alignItems: 'flex-start' }}>
            <AppText variant="title" accessibilityRole="header">{alias.name}</AppText>
            <View style={{ marginTop: 4, backgroundColor: colors.accentSoft, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill }}>
              <AppText style={{ color: colors.accentInk, fontSize: 12, fontFamily: fonts.semibold }}>Trend Reader</AppText>
            </View>
          </View>
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          <Tile label={t.trendScore} value={String(s.trendScore)} />
          <Tile label={t.accuracy} value={`${s.accuracy} %`} />
          <Tile label={fmt(t.streakBest, { n: s.bestStreak })} value={String(s.streak)} />
          <Tile label={t.alerts} value={`${s.alerts} / 3`} />
        </View>

        <View style={{ backgroundColor: colors.surface, borderRadius: radius.md, padding: 14 }}>
          <AppText style={{ fontSize: 13, lineHeight: 20, color: colors.inkSoft }}>
            {fmt(t.summary, { total: s.total, majority: s.majority, independent: s.independent })}
            {'\n'}
            {t.bestCategory}{' '}
            <AppText style={{ fontSize: 13, fontFamily: fonts.bold }}>{strings.categories[s.bestCategory]} ({s.bestCategoryPct} %)</AppText>
          </AppText>
        </View>

        <View style={{ backgroundColor: colors.surface, borderRadius: radius.md, paddingHorizontal: 14 }}>
          <Row label={t.recoveryCode} value={t.see} onPress={() => router.push('/recovery-code')} />
          <Row label={t.language} value={languageName} divider />
          <Row label={t.blocked} value={String(s.blocked)} divider />
          <Row label={t.legal} divider />
          <Row label={t.deleteAccount} divider danger />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexBasis: '47%', flexGrow: 1, backgroundColor: colors.surface, borderRadius: radius.md, padding: 14 }}>
      <AppText variant="caption">{label}</AppText>
      <AppText style={{ fontFamily: fonts.display, fontSize: 26 }}>{value}</AppText>
    </View>
  );
}

function Row({ label, value, divider, danger, onPress }: { label: string; value?: string; divider?: boolean; danger?: boolean; onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 48, borderTopWidth: divider ? 1 : 0, borderTopColor: colors.subtle }}>
      <AppText style={{ color: danger ? colors.danger : colors.ink, fontFamily: danger ? fonts.semibold : fonts.regular }}>{label}</AppText>
      {value ? <AppText style={{ fontSize: 13, color: colors.muted }}>{value}</AppText> : null}
    </Pressable>
  );
}
