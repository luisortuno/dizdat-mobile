import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Avatar } from '@/components/Avatar';
import { Chip } from '@/components/Chip';
import { EyeOffIcon, MoreIcon } from '@/components/Icons';
import { VoteButtons } from '@/components/VoteButtons';
import { CATEGORY_KEYS, POLLS, type CategoryKey } from '@/data/mock';
import { fmt, strings } from '@/i18n';
import type { Choice } from '@/lib/game';
import { useSession } from '@/state/session';
import { colors, fonts, radius, TOUCH } from '@/theme';

const t = strings.feed;

export default function Feed() {
  const { votes, vote } = useSession();
  const [category, setCategory] = useState<CategoryKey | 'all'>('all');

  const poll = POLLS.find((p) => !votes[p.id] && (category === 'all' || p.category === category));
  const votedToday = Object.keys(votes).length;

  const onVote = (choice: Choice) => {
    if (!poll) return;
    vote(poll.id, choice);
    router.push({ pathname: '/result/[id]', params: { id: poll.id, choice } });
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12 }}>
        <AppText variant="display" accessibilityRole="header">
          Diz<AppText variant="display" style={{ color: colors.accent }}>Dat</AppText>
        </AppText>
        <View style={{ backgroundColor: colors.accentSoft, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.pill }}>
          <AppText style={{ color: colors.accentInk, fontSize: 13, fontFamily: fonts.semibold }}>Daily 5 · {Math.min(votedToday, 5)}/5</AppText>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ gap: 8, paddingHorizontal: 20, paddingBottom: 12 }}>
        <Chip label={t.all} selected={category === 'all'} onPress={() => setCategory('all')} />
        {CATEGORY_KEYS.map((key) => (
          <Chip key={key} label={strings.categories[key]} selected={category === key} onPress={() => setCategory(key)} />
        ))}
      </ScrollView>

      {poll ? (
        <View style={{ flex: 1, marginHorizontal: 16, marginBottom: 12, backgroundColor: colors.surface, borderRadius: radius.xxl, padding: 16, gap: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Avatar initials={poll.author?.initials ?? '?'} color={poll.author?.color ?? colors.subtle} />
            <View style={{ flex: 1 }}>
              <AppText variant="bodyStrong">{poll.author?.alias ?? t.anonymous}</AppText>
              <AppText variant="caption">
                {strings.categories[poll.category]} · {fmt(t.closesIn, { h: poll.hoursLeft })}
              </AppText>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel={t.moreOptions} style={{ width: TOUCH, height: TOUCH, alignItems: 'center', justifyContent: 'center' }}>
              <MoreIcon />
            </Pressable>
          </View>
          <View style={{ flex: 1, minHeight: 200, borderRadius: radius.lg, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center' }}>
            <AppText style={{ color: colors.accentInk, fontFamily: fonts.medium, fontSize: 14 }}>{t.photo}</AppText>
          </View>
          <AppText style={{ fontFamily: fonts.display, fontSize: 24, lineHeight: 29 }}>{poll.question}</AppText>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <EyeOffIcon />
            <AppText variant="caption" style={{ fontSize: 13 }}>{t.hiddenResults}</AppText>
          </View>
          <VoteButtons onVote={onVote} />
        </View>
      ) : (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
          <AppText style={{ textAlign: 'center', color: colors.muted }}>{t.empty}</AppText>
        </View>
      )}
    </SafeAreaView>
  );
}
