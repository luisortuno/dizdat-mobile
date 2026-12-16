import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Pressable, ScrollView, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Avatar } from '@/components/Avatar';
import { CheckIcon } from '@/components/Icons';
import { PrimaryButton } from '@/components/PrimaryButton';
import { strings } from '@/i18n';
import { checkAge } from '@/lib/age';
import { useSession } from '@/state/session';
import { colors, fonts, radius, TOUCH } from '@/theme';

const t = strings.welcome;

export default function Welcome() {
  const { alias, rerollAlias, createAccount } = useSession();
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const ready = year.length === 4 && month.length > 0;

  const onStart = async () => {
    const result = checkAge(Number(year), Number(month));
    if (result === 'invalid') return setError(t.invalidDate);
    if (result === 'too_young') return setError(t.tooYoung);
    // Only the yes/no result is kept (is13plus). The date is discarded here.
    setYear('');
    setMonth('');
    setBusy(true);
    try {
      await createAccount();
      router.replace('/(tabs)');
    } catch (e) {
      // In development builds, show the technical reason to speed up fixes.
      setError(__DEV__ ? `${t.createFailed}\n(${e instanceof Error ? e.message : String(e)})` : t.createFailed);
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, paddingTop: 40, gap: 24 }} keyboardShouldPersistTaps="handled">
          <View style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Badge label="NO" color={colors.no} />
              <Badge label="YES" color={colors.yes} />
            </View>
            <AppText accessibilityRole="header" style={{ fontFamily: fonts.display, fontSize: 44, letterSpacing: -1 }}>
              Diz<AppText style={{ fontFamily: fonts.display, fontSize: 44, color: colors.accent }}>Dat</AppText>
            </AppText>
            <AppText style={{ fontSize: 18, lineHeight: 25, color: colors.inkSoft }}>{strings.tagline}</AppText>
          </View>

          <View style={{ backgroundColor: colors.surface, borderRadius: radius.xl, padding: 20, gap: 12 }}>
            <AppText variant="bodyStrong" style={{ fontSize: 16 }}>{t.birthQuestion}</AppText>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <DateField label={t.year} value={year} maxLength={4} onChange={(v) => { setYear(v); setError(null); }} flex={2} />
              <DateField label={t.month} value={month} maxLength={2} onChange={(v) => { setMonth(v); setError(null); }} flex={1} />
            </View>
            {error ? <AppText style={{ color: colors.errorInk, fontSize: 13 }} accessibilityLiveRegion="polite">{error}</AppText> : null}
            <AppText variant="caption" style={{ fontSize: 13 }}>{t.ageNote}</AppText>
          </View>

          <View style={{ backgroundColor: colors.surface, borderRadius: radius.xl, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Avatar initials={alias.initials} color={alias.color} size={48} />
            <View style={{ flex: 1 }}>
              <AppText variant="caption">{t.yourAlias}</AppText>
              <AppText variant="bodyStrong" style={{ fontSize: 17 }}>{alias.name}</AppText>
            </View>
            <Pressable
              onPress={rerollAlias}
              accessibilityRole="button"
              style={{ height: TOUCH, paddingHorizontal: 14, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.borderStrong, justifyContent: 'center' }}>
              <AppText variant="label">{t.another}</AppText>
            </Pressable>
          </View>

          <View style={{ gap: 8 }}>
            <Bullet text={t.noEmail} />
            <Bullet text={t.privateVotes} />
          </View>

          <View style={{ flex: 1 }} />
          {busy ? (
            <View style={{ height: 58, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10 }}>
              <ActivityIndicator color={colors.accent} />
              <AppText>{t.creating}</AppText>
            </View>
          ) : (
            <PrimaryButton label={t.start} onPress={onStart} disabled={!ready} />
          )}
          <Pressable accessibilityRole="link" onPress={() => router.push('/recover')} style={{ minHeight: TOUCH, justifyContent: 'center' }}>
            <AppText style={{ textAlign: 'center', fontFamily: fonts.semibold, color: colors.accentInk }}>{t.haveCode}</AppText>
          </Pressable>
          <AppText variant="caption" style={{ textAlign: 'center' }}>
            {t.legalPrefix} <AppText variant="caption" style={{ textDecorationLine: 'underline' }}>{t.terms}</AppText> {t.and}{' '}
            <AppText variant="caption" style={{ textDecorationLine: 'underline' }}>{t.privacy}</AppText>
          </AppText>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Badge({ label, color }: { label: string; color: string }) {
  return (
    <View style={{ width: 56, height: 56, borderRadius: 18, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <AppText style={{ fontFamily: fonts.display, fontSize: 16 }}>{label}</AppText>
    </View>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
      <CheckIcon />
      <AppText style={{ fontSize: 14, color: colors.inkSoft }}>{text}</AppText>
    </View>
  );
}

function DateField(props: { label: string; value: string; maxLength: number; flex: number; onChange: (value: string) => void }) {
  return (
    <TextInput
      accessibilityLabel={props.label}
      placeholder={props.label}
      placeholderTextColor={colors.muted}
      value={props.value}
      onChangeText={(text) => props.onChange(text.replace(/[^0-9]/g, ''))}
      keyboardType="number-pad"
      maxLength={props.maxLength}
      style={{
        flex: props.flex, height: 52, borderRadius: 14, borderWidth: 1, borderColor: colors.borderStrong,
        backgroundColor: colors.background, paddingHorizontal: 14, fontSize: 16, fontFamily: fonts.regular, color: colors.ink,
      }}
    />
  );
}
