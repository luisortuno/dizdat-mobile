import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, Switch, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Chip } from '@/components/Chip';
import { CloseIcon, PhotoIcon } from '@/components/Icons';
import { PrimaryButton } from '@/components/PrimaryButton';
import { CATEGORY_KEYS, type CategoryKey } from '@/data/mock';
import { strings } from '@/i18n';
import { isYesNoQuestion } from '@/lib/question';
import { colors, fonts, radius, TOUCH } from '@/theme';

const t = strings.create;
const DURATIONS = [1, 6, 24] as const;

export default function Create() {
  const [question, setQuestion] = useState('');
  const [category, setCategory] = useState<CategoryKey>('fashion');
  const [hours, setHours] = useState<(typeof DURATIONS)[number]>(24);
  const [anonymous, setAnonymous] = useState(false);
  const [comments, setComments] = useState(true);

  const warn = !isYesNoQuestion(question);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 16, paddingTop: 8, gap: 10 }} keyboardShouldPersistTaps="handled">
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <AppText variant="title" accessibilityRole="header">{t.title}</AppText>
          <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t.close} style={{ width: TOUCH, height: TOUCH, alignItems: 'center', justifyContent: 'center' }}>
            <CloseIcon />
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => Alert.alert(t.pickPhoto, t.soon)}
          style={{ height: 120, borderRadius: radius.lg, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.accentDashed, backgroundColor: colors.accentWash, alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <PhotoIcon />
          <AppText style={{ fontFamily: fonts.semibold, color: colors.accentInk }}>{t.pickPhoto}</AppText>
          <AppText variant="caption">{t.exifNote}</AppText>
        </Pressable>

        <View style={{ backgroundColor: colors.surface, borderRadius: radius.lg, padding: 14, gap: 8 }}>
          <AppText variant="label">{t.question}</AppText>
          <TextInput
            accessibilityLabel={t.question}
            value={question}
            onChangeText={setQuestion}
            placeholder={t.questionPlaceholder}
            placeholderTextColor={colors.muted}
            maxLength={120}
            style={{ height: 44, borderRadius: radius.sm, borderWidth: 1.5, borderColor: warn ? colors.error : colors.borderStrong, paddingHorizontal: 12, fontSize: 15, fontFamily: fonts.regular, color: colors.ink }}
          />
          {warn ? <AppText style={{ fontSize: 12, lineHeight: 17, color: colors.errorInk }} accessibilityLiveRegion="polite">{t.notYesNo}</AppText> : null}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {t.templates.map((template) => (
              <Chip key={template} label={template} onPress={() => setQuestion(template.replace('…', ' '))} />
            ))}
          </View>
        </View>

        <View style={{ backgroundColor: colors.surface, borderRadius: radius.lg, padding: 14, gap: 8 }}>
          <AppText variant="label">{t.category}</AppText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {CATEGORY_KEYS.map((key) => (
              <Chip key={key} label={strings.categories[key]} selected={category === key} onPress={() => setCategory(key)} />
            ))}
          </View>
          <AppText variant="label" style={{ marginTop: 4 }}>{t.closesIn}</AppText>
          <View style={{ flexDirection: 'row', gap: 6, backgroundColor: colors.subtle, padding: 4, borderRadius: 14 }} accessibilityRole="radiogroup">
            {DURATIONS.map((h) => {
              const selected = hours === h;
              return (
                <Pressable
                  key={h}
                  onPress={() => setHours(h)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  style={{ flex: 1, minHeight: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: selected ? colors.surface : 'transparent' }}>
                  <AppText style={{ fontSize: 14, fontFamily: selected ? fonts.semibold : fonts.regular }}>{h} h</AppText>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ backgroundColor: colors.surface, borderRadius: radius.lg, paddingHorizontal: 14, paddingVertical: 4 }}>
          <Toggle label={t.anonymous} value={anonymous} onChange={setAnonymous} />
          <View style={{ height: 1, backgroundColor: colors.subtle }} />
          <Toggle label={t.comments} value={comments} onChange={setComments} />
        </View>

        <View style={{ flex: 1 }} />
        <PrimaryButton label={t.publish} onPress={() => Alert.alert(t.publish, t.soon)} disabled={question.trim().length < 5 || warn} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48 }}>
      <AppText>{label}</AppText>
      <Switch accessibilityLabel={label} value={value} onValueChange={onChange} trackColor={{ true: colors.accent, false: colors.borderStrong }} thumbColor={colors.white} />
    </View>
  );
}
