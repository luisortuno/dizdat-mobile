import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { ACTIVITY, PROFILE_STATS, type ActivityItem } from '@/data/mock';
import { fmt, strings } from '@/i18n';
import { colors, fonts, radius } from '@/theme';

const t = strings.activity;

const TAGS: Record<ActivityItem['kind'], { label: string; bg: string; fg: string }> = {
  point: { label: '+1', bg: colors.yes, fg: colors.ink },
  comeback: { label: 'Comeback', bg: colors.accentSoft, fg: colors.accentInk },
  alert: { label: strings.result.alerts, bg: colors.no, fg: colors.ink },
  no_result: { label: '—', bg: colors.subtle, fg: colors.inkSoft },
  own: { label: '★', bg: colors.ink, fg: colors.white },
};

export default function Activity() {
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
        <AppText variant="display" accessibilityRole="header" style={{ paddingHorizontal: 4, paddingBottom: 4 }}>{t.title}</AppText>

        <View style={{ backgroundColor: colors.ink, borderRadius: 22, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <AppText style={{ fontSize: 12, color: '#C9C9D4' }}>{t.daily}</AppText>
            <AppText style={{ fontFamily: fonts.display, fontSize: 20, color: colors.white }}>{fmt(t.dailyScore, { n: PROFILE_STATS.dailyHits })}</AppText>
          </View>
          <Pressable accessibilityRole="button" style={{ height: 44, paddingHorizontal: 16, borderRadius: 14, backgroundColor: colors.yes, justifyContent: 'center' }}>
            <AppText variant="label">{t.share}</AppText>
          </Pressable>
        </View>

        <AppText style={{ fontSize: 13, fontFamily: fonts.semibold, color: colors.muted, paddingTop: 6, paddingHorizontal: 4 }}>{t.finals}</AppText>
        {ACTIVITY.map((item) => {
          const tag = TAGS[item.kind];
          return (
            <View key={item.id} style={{ backgroundColor: colors.surface, borderRadius: radius.md, padding: 14, flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
              <View style={{ backgroundColor: tag.bg, paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8 }}>
                <AppText style={{ fontSize: 11, fontFamily: fonts.bold, color: tag.fg }}>{tag.label}</AppText>
              </View>
              <View style={{ flex: 1 }}>
                <AppText style={{ fontSize: 14, fontFamily: fonts.semibold }}>{item.title}</AppText>
                <AppText style={{ fontSize: 13, color: colors.muted, marginTop: 2 }}>{item.detail}</AppText>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
