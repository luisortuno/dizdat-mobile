import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Pressable, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { CloseIcon } from '@/components/Icons';
import { PrimaryButton } from '@/components/PrimaryButton';
import { strings } from '@/i18n';
import { normalizeCode } from '@/lib/recovery';
import { useSession } from '@/state/session';
import { colors, fonts, radius, TOUCH } from '@/theme';

const t = strings.recover;

export default function Recover() {
  const { recover, mode } = useSession();
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(mode === 'demo' ? t.demo : null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async () => {
    const code = normalizeCode(input);
    if (!code) return setError(t.invalid);
    setBusy(true);
    const ok = await recover(code);
    setBusy(false);
    if (!ok) return setError(mode === 'demo' ? t.demo : t.notFound);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView style={{ flex: 1, padding: 24, gap: 16 }} behavior="padding">
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <AppText variant="title" accessibilityRole="header">{t.title}</AppText>
          <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={strings.create.close} style={{ width: TOUCH, height: TOUCH, alignItems: 'center', justifyContent: 'center' }}>
            <CloseIcon />
          </Pressable>
        </View>
        <AppText style={{ color: colors.inkSoft }}>{t.intro}</AppText>
        <TextInput
          accessibilityLabel={t.label}
          placeholder="XXXX-XXXX-XXXX"
          placeholderTextColor={colors.muted}
          value={input}
          onChangeText={(v) => { setInput(v); setError(null); }}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={16}
          style={{ height: 56, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface, paddingHorizontal: 16, fontSize: 20, letterSpacing: 2, fontFamily: fonts.semibold, color: colors.ink }}
        />
        {error ? <AppText style={{ color: colors.errorInk, fontSize: 13 }} accessibilityLiveRegion="polite">{error}</AppText> : null}
        <View style={{ flex: 1 }} />
        {busy ? <ActivityIndicator color={colors.accent} /> : <PrimaryButton label={t.submit} onPress={onSubmit} disabled={input.trim().length < 12} />}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
