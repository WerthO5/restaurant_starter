import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Body, Button, Photo, Screen, Stepper, Title } from '@/components/ui';
import { colors, sizes } from '@/constants/theme';
import { findMenuItem } from '@/data/menu';
import { formatDate, formatUZS } from '@/lib/format';
import { OrderItem, startCookingTime, total } from '@/models/types';
import { useBooking } from '@/state/BookingContext';

export default function PreOrderScreen() {
  const router = useRouter();
  const { slot, draftQuantities, canPreOrder, setDraftQuantity, confirmBooking } = useBooking();

  if (!slot) {
    return (
      <Screen footer={<Button title="Book a table" onPress={() => router.replace('/home/book')} />}>
        <Body>Please choose a date, time and number of guests first.</Body>
      </Screen>
    );
  }

  const allowed = canPreOrder(slot);
  const items: OrderItem[] = [];
  for (const id of Object.keys(draftQuantities)) {
    const menuItem = findMenuItem(id);
    if (menuItem) items.push({ menuItem, quantity: draftQuantities[id] });
  }
  const shownItems = allowed ? items : [];
  const preOrder = { items: shownItems };

  function confirm() {
    if (confirmBooking()) router.replace('/home/confirmed');
  }

  return (
    <Screen
      footer={
        <>
          {shownItems.length > 0 ? (
            <>
              <View style={styles.totalRow}>
                <Title>Total</Title>
                <Title>{formatUZS(total(preOrder))}</Title>
              </View>
              <Body muted>
                The kitchen starts cooking at {startCookingTime(preOrder, slot.time)}, so everything is ready at{' '}
                {slot.time}.
              </Body>
            </>
          ) : null}
          <Button title="Confirm booking" onPress={confirm} />
        </>
      }>
      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          {formatDate(slot.date)}, {slot.time} · {slot.guests} {slot.guests === 1 ? 'guest' : 'guests'}
        </Text>
      </View>

      {!allowed ? (
        <Body>
          Pre-orders must be made at least 2 hours before the booking, so the kitchen has time. You can still
          confirm your table without a pre-order.
        </Body>
      ) : null}

      {shownItems.map((item) => (
        <View key={item.menuItem.id} style={styles.row}>
          <Photo emoji={item.menuItem.emoji} size={56} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.menuItem.name}</Text>
            <Body muted>
              {item.quantity} × {formatUZS(item.menuItem.price)}
            </Body>
          </View>
          <Stepper
            value={item.quantity}
            onChange={(q) => setDraftQuantity(item.menuItem.id, q)}
            max={10}
          />
        </View>
      ))}

      {allowed && shownItems.length === 0 ? <Body muted>No dishes yet. This is optional.</Body> : null}

      {allowed ? <Button title="+ Add more dishes" secondary onPress={() => router.navigate('/menu')} /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: { backgroundColor: colors.photo, borderRadius: sizes.radius, padding: 12 },
  summaryText: { fontSize: sizes.text, fontWeight: '700', color: colors.text },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    backgroundColor: colors.card,
    borderRadius: sizes.radius,
    borderWidth: 1,
    borderColor: colors.border,
  },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between' },
});
