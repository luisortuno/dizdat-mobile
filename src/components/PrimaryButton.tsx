import { Pressable, type ViewStyle } from 'react-native';

import { AppText } from './AppText';
import { colors, fonts, radius } from '@/theme';

export function PrimaryButton({ label, onPress, disabled, style }: { label: string; onPress: () => void; disabled?: boolean; style?: ViewStyle }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [
        { height: 58, borderRadius: radius.lg, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.4 : pressed ? 0.85 : 1 },
        style,
      ]}>
      <AppText style={{ color: colors.white, fontFamily: fonts.semibold, fontSize: 17 }}>{label}</AppText>
    </Pressable>
  );
}
