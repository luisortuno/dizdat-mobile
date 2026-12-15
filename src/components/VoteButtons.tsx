import { Pressable, View } from 'react-native';

import { AppText } from './AppText';
import type { Choice } from '@/lib/game';
import { colors, fonts, radius } from '@/theme';

/** YES and NO keep their English names in every language: they are the brand. */
export function VoteButtons({ onVote }: { onVote: (choice: Choice) => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <VoteButton label="NO" color={colors.no} onPress={() => onVote('NO')} />
      <VoteButton label="YES" color={colors.yes} onPress={() => onVote('YES')} />
    </View>
  );
}

function VoteButton({ label, color, onPress }: { label: Choice; color: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Votar ${label}`}
      style={({ pressed }) => ({
        flex: 1,
        height: 64,
        borderRadius: radius.lg,
        backgroundColor: color,
        alignItems: 'center',
        justifyContent: 'center',
        transform: [{ scale: pressed ? 0.97 : 1 }],
      })}>
      <AppText style={{ fontFamily: fonts.display, fontSize: 24 }}>{label}</AppText>
    </Pressable>
  );
}
