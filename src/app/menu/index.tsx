import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

import { Chip, Photo } from '@/components/ui';
import { colors, sizes } from '@/constants/theme';
import { categories, menu } from '@/data/menu';
import { formatUZS } from '@/lib/format';

export default function MenuScreen() {
  const router = useRouter();
  const [category, setCategory] = useState<string>('All');
  const shown = category === 'All' ? menu : menu.filter((item) => item.category === category);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={styles.chips}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {['All', ...categories].map((c) => (
            <Chip key={c} label={c} selected={category === c} onPress={() => setCategory(c)} />
          ))}
        </ScrollView>
      </View>
      <ScrollView contentContainerStyle={{ padding: sizes.padding, gap: 12 }}>
        {shown.map((item) => (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            style={styles.row}
            onPress={() => router.push('/menu/' + item.id)}>
            <Photo emoji={item.emoji} size={72} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.description}>{item.description}</Text>
              <Text style={styles.price}>{formatUZS(item.price)}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  chips: { padding: sizes.padding, paddingBottom: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    minHeight: 96,
    backgroundColor: colors.card,
    borderRadius: sizes.radius,
    borderWidth: 1,
    borderColor: colors.border,
  },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  description: { fontSize: sizes.small, color: colors.muted },
  price: { fontSize: sizes.text, fontWeight: '600', color: colors.primary, marginTop: 2 },
  arrow: { fontSize: 32, color: colors.muted },
});
