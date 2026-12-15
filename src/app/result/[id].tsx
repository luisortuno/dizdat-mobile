import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { PrimaryButton } from '@/components/PrimaryButton';
import { POLLS, PROFILE_STATS } from '@/data/mock';
import { fmt, strings } from '@/i18n';
import { outcomeFor, percentages, type Choice } from '@/lib/game';
import { useSession } from '@/state/session';
import { colors, fonts, radius } from '@/theme';

const t = strings.result;

export default function Result() {
  const { id, choice: rawChoice } = useLocalSearchParams<{ id: string; choice: string }>();
  const { votes } = useSession();
  const poll = POLLS.find((p) => p.id === id);
  const choice: Choice = rawChoice === 'NO' ? 'NO' : 'YES';
  if (!poll) return null;

  // Counts include this vote, as the server will in milestone 3.
  const yes = poll.yes + (choice === 'YES' ? 1 : 0);
  const no = poll.no + (choice === 'NO' ? 1 : 0);
  const pct = percentages(yes, no);
  const outcome = outcomeFor(choice, yes, no);
  const headline = outcome === 'match' ? t.match : outcome === 'minority' ? t.minority : t.split;
  const pendingPoint = outcome === 'match' ? '+1' : '0';
  const pendingAlerts = PROFILE_STATS.alerts + (outcome === 'minority' ? 1 : 0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 16, gap: 14 }} keyboardShouldPersistTaps="handled">
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ width: 56, height: 56, borderRadius: 14, backgroundColor: colors.accentSoft }} />
          <AppText variant="bodyStrong" style={{ flex: 1 }}>{poll.question}</AppText>
        </View>

        <View style={{ backgroundColor: colors.surface, borderRadius: radius.xl, padding: 20, gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <AppText accessibilityRole="header" style={{ fontFamily: fonts.display, fontSize: 26, flexShrink: 1 }}>{headline}</AppText>
            <View style={{ backgroundColor: colors.warningSoft, paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.pill }}>
              <AppText style={{ color: colors.warningInk, fontSize: 12, fontFamily: fonts.semibold }}>{fmt(t.provisional, { n: yes + no })}</AppText>
            </View>
          </View>
          <Bar label={choice === 'YES' ? `YES · ${t.yourVote}` : 'YES'} pct={pct.yes} color={colors.yes} strong={choice === 'YES'} />
          <Bar label={choice === 'NO' ? `NO · ${t.yourVote}` : 'NO'} pct={pct.no} color={colors.no} strong={choice === 'NO'} />
          <AppText variant="caption" style={{ fontSize: 13 }}>{fmt(t.finalNote, { h: poll.hoursLeft })}</AppText>
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Stat label={t.trendPoint} value={pendingPoint} note={t.pending} />
          <Stat label={t.streak} value={String(PROFILE_STATS.streak)} note={t.hits} />
          <View style={{ flex: 1, backgroundColor: colors.surface, borderRadius: radius.md, padding: 14, gap: 6 }}>
            <AppText variant="caption">{t.alerts}</AppText>
            <View style={{ flexDirection: 'row', gap: 5, paddingVertical: 6 }} accessible accessibilityLabel={fmt(t.alertsOf, { n: pendingAlerts })}>
              {[0, 1, 2].map((i) => (
                <View key={i} style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: i < pendingAlerts ? colors.no : colors.border }} />
              ))}
            </View>
            <AppText style={{ fontSize: 11, color: colors.muted }}>{fmt(t.alertsOf, { n: pendingAlerts })}</AppText>
          </View>
        </View>

        <View style={{ backgroundColor: colors.surface, borderRadius: radius.xl, padding: 18, gap: 10 }}>
          <AppText variant="bodyStrong" style={{ fontSize: 16 }}>{t.whyLabel}</AppText>
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <View style={{ backgroundColor: choice === 'YES' ? colors.yes : colors.no, paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.pill }}>
              <AppText style={{ fontSize: 12, fontFamily: fonts.bold }}>{choice}</AppText>
            </View>
            <TextInput
              accessibilityLabel={t.whyLabel}
              placeholder={t.whyPlaceholder}
              placeholderTextColor={colors.muted}
              maxLength={280}
              style={{ flex: 1, height: 44, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.borderStrong, paddingHorizontal: 12, fontSize: 15, fontFamily: fonts.regular, color: colors.ink }}
            />
          </View>
        </View>

        <View style={{ flex: 1 }} />
        <PrimaryButton
          label={t.next}
          // After the 5th vote, show the recovery code once (proposal, phase 1).
          onPress={() => (Object.keys(votes).length === 5 ? router.replace('/recovery-code') : router.back())}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function Bar({ label, pct, color, strong }: { label: string; pct: number; color: string; strong: boolean }) {
  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <AppText style={{ fontFamily: strong ? fonts.semibold : fonts.medium, color: strong ? colors.ink : colors.inkSoft }}>{label}</AppText>
        <AppText style={{ fontFamily: strong ? fonts.semibold : fonts.medium }}>{pct} %</AppText>
      </View>
      <View style={{ height: 20, borderRadius: 10, backgroundColor: colors.subtle, overflow: 'hidden' }}>
        <View style={{ width: `${pct}%`, height: '100%', backgroundColor: color, borderRadius: 10 }} />
      </View>
    </View>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.surface, borderRadius: radius.md, padding: 14, gap: 4 }}>
      <AppText variant="caption">{label}</AppText>
      <AppText style={{ fontFamily: fonts.display, fontSize: 22 }}>{value}</AppText>
      <AppText style={{ fontSize: 11, color: colors.muted }}>{note}</AppText>
    </View>
  );
}
