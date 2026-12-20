import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Body, Button, Screen, Title } from '@/components/ui';
import { colors, sizes } from '@/constants/theme';
import { formatDate, formatUZS } from '@/lib/format';
import { total } from '@/models/types';
import { useBooking } from '@/state/BookingContext';

export default function ConfirmedScreen() {
  const router = useRouter();
  const { lastBooking: b } = useBooking();

  function seeBookings() {
    router.dismissAll(); // go back to Home inside this tab
    router.navigate('/bookings');
  }

  return (
    <Screen footer={<Button title="View my bookings" onPress={seeBookings} />}>
      <View style={{ alignItems: 'center', gap: 10 }}>
        <Text style={styles.check}>✓</Text>
        <Title>Booking confirmed!</Title>
        {b ? <Body>Confirmation № {b.confirmationNumber}</Body> : null}
      </View>
      {b ? (
        <View style={styles.box}>
          <Body>
            Table for {b.guests} (table {b.table.number})
          </Body>
          <Body>
            {formatDate(b.date)}, {b.time}
          </Body>
          {b.preOrder ? (
            <>
              <Body>
                Pre-order: {b.preOrder.items.map((i) => i.menuItem.name + ' ×' + i.quantity).join(', ')}
              </Body>
              <Body>Total: {formatUZS(total(b.preOrder))}</Body>
            </>
          ) : (
            <Body>No pre-order</Body>
          )}
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  check: {
    fontSize: 56,
    color: colors.success,
    borderWidth: 4,
    borderColor: colors.success,
    width: 100,
    height: 100,
    borderRadius: 50,
    textAlign: 'center',
    lineHeight: 92,
  },
  box: {
    backgroundColor: colors.card,
    borderRadius: sizes.radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 6,
  },
});
