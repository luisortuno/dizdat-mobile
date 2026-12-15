import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText } from './AppText';
import { ActivityIcon, HomeIcon, PlusIcon, ProfileIcon } from './Icons';
import { strings } from '@/i18n';
import { colors, fonts } from '@/theme';

const TABS = {
  index: { label: strings.tabs.home, Icon: HomeIcon },
  activity: { label: strings.tabs.activity, Icon: ActivityIcon },
  profile: { label: strings.tabs.profile, Icon: ProfileIcon },
} as const;

/** Bottom bar from the mockup: Home, a central create button, Activity, Profile. */
export function TabBar({ state, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const routes = state.routes.filter((route) => route.name in TABS);

  const renderTab = (name: keyof typeof TABS) => {
    const route = routes.find((r) => r.name === name);
    if (!route) return null;
    const focused = state.routes[state.index]?.key === route.key;
    const { label, Icon } = TABS[name];
    const tint = focused ? colors.ink : colors.muted;
    return (
      <Pressable
        key={route.key}
        accessibilityRole="tab"
        accessibilityState={{ selected: focused }}
        onPress={() => {
          const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigateToTab(route.key);
        }}
        style={{ minWidth: 64, minHeight: 48, alignItems: 'center', justifyContent: 'center', gap: 2 }}>
        <Icon color={tint} />
        <AppText style={{ fontSize: 11, color: tint, fontFamily: focused ? fonts.semibold : fonts.medium }}>{label}</AppText>
      </Pressable>
    );
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingTop: 10,
        paddingBottom: Math.max(insets.bottom, 10),
        backgroundColor: colors.surface,
        borderTopWidth: 1,
        borderTopColor: colors.border,
      }}>
      {renderTab('index')}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={strings.tabs.create}
        onPress={() => router.push('/create')}
        style={({ pressed }) => ({
          width: 52, height: 52, borderRadius: 18, backgroundColor: colors.accent,
          alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.85 : 1,
        })}>
        <PlusIcon />
      </Pressable>
      {renderTab('activity')}
      {renderTab('profile')}
    </View>
  );
}
