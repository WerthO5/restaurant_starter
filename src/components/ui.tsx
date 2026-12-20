import { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, sizes } from '@/constants/theme';

// Big button: at least 56 px high, 18 pt text.
export function Button({
  title,
  onPress,
  secondary = false,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        secondary ? styles.buttonSecondary : styles.buttonPrimary,
        disabled && { opacity: 0.4 },
      ]}>
      <Text style={[styles.buttonText, secondary && { color: colors.primary }]}>{title}</Text>
    </Pressable>
  );
}

// Round + / - buttons for quantities.
export function Stepper({
  value,
  onChange,
  min = 0,
  max = 20,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <View style={styles.stepper}>
      <Pressable
        accessibilityLabel="Less"
        style={styles.round}
        onPress={() => value > min && onChange(value - 1)}>
        <Text style={styles.roundText}>−</Text>
      </Pressable>
      <Text style={styles.stepperValue}>{value}</Text>
      <Pressable
        accessibilityLabel="More"
        style={styles.round}
        onPress={() => value < max && onChange(value + 1)}>
        <Text style={styles.roundText}>+</Text>
      </Pressable>
    </View>
  );
}

// A grey box with an emoji, instead of a real photo.
export function Photo({ emoji, size }: { emoji: string; size: number }) {
  return (
    <View style={[styles.photo, { width: size, height: size }]}>
      <Text style={{ fontSize: size * 0.5 }}>{emoji}</Text>
    </View>
  );
}

// A choice chip (category, date, time).
export function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected]}>
      <Text style={[styles.chipText, selected && { color: colors.primaryText }]}>{label}</Text>
    </Pressable>
  );
}

// Every screen: scrolling content with a footer for the main button.
export function Screen({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ padding: sizes.padding, gap: 12 }}>{children}</ScrollView>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </View>
  );
}

export function Title({ children }: { children: ReactNode }) {
  return <Text style={styles.title}>{children}</Text>;
}

export function Body({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  return <Text style={[styles.body, muted && { color: colors.muted }]}>{children}</Text>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  footer: {
    padding: sizes.padding,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  title: { fontSize: sizes.title, fontWeight: '700', color: colors.text },
  body: { fontSize: sizes.text, color: colors.text },
  button: {
    minHeight: sizes.buttonHeight,
    borderRadius: sizes.radius,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  buttonPrimary: { backgroundColor: colors.primary },
  buttonSecondary: { backgroundColor: colors.card, borderWidth: 2, borderColor: colors.primary },
  buttonText: { fontSize: sizes.text, fontWeight: '700', color: colors.primaryText },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  round: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  roundText: { fontSize: 26, color: colors.primary, fontWeight: '700' },
  stepperValue: { fontSize: sizes.title, fontWeight: '700', minWidth: 28, textAlign: 'center', color: colors.text },
  photo: {
    backgroundColor: colors.photo,
    borderRadius: sizes.radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chip: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: sizes.text, color: colors.text, fontWeight: '600' },
});
