import { Pressable } from 'react-native';

import { AppText } from './AppText';
import { colors, fonts, radius } from '@/theme';

export function Chip({ label, selected, onPress }: { label: string; selected?: boolean; onPress?: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      hitSlop={6}
      style={{
        minHeight: 34,
        paddingHorizontal: 12,
        justifyContent: 'center',
        borderRadius: radius.pill,
        backgroundColor: selected ? colors.ink : colors.surface,
        borderWidth: selected ? 0 : 1,
        borderColor: colors.border,
      }}>
      <AppText style={{ fontSize: 13, fontFamily: selected ? fonts.semibold : fonts.medium, color: selected ? colors.white : colors.ink }}>
        {label}
      </AppText>
    </Pressable>
  );
}
