import { View } from 'react-native';

import { AppText } from './AppText';
import { colors, fonts } from '@/theme';

export function Avatar({ initials, color, size = 40 }: { initials: string; color: string; size?: number }) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <AppText style={{ fontFamily: fonts.bold, fontSize: size * 0.35, color: colors.ink }}>{initials}</AppText>
    </View>
  );
}
