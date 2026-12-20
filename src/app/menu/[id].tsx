import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Body, Button, Photo, Screen, Stepper, Title } from '@/components/ui';
import { colors } from '@/constants/theme';
import { findMenuItem } from '@/data/menu';
import { formatUZS } from '@/lib/format';
import { useBooking } from '@/state/BookingContext';

export default function DishScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { slot, addToDraft } = useBooking();
  const [quantity, setQuantity] = useState(1);
  const item = findMenuItem(id);

  if (!item) return <Screen><Body>Dish not found.</Body></Screen>;

  function add() {
    addToDraft(item!.id, quantity);
    // With a chosen time we go to the pre-order; otherwise we first need a booking.
    router.navigate(slot ? '/home/preorder' : '/home/book');
  }

  return (
    <Screen footer={<Button title="Add to pre-order" onPress={add} />}>
      <Photo emoji={item.emoji} size={200} />
      <View style={styles.row}>
        <Title>{item.name}</Title>
        <Title>{formatUZS(item.price)}</Title>
      </View>
      <Body>{item.description}</Body>
      <Body muted>
        Category: {item.category} · Preparation: {item.prepTime} min
      </Body>
      <View style={{ alignItems: 'center', marginTop: 12 }}>
        <Stepper value={quantity} min={1} max={10} onChange={setQuantity} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
});
