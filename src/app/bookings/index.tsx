import { Alert, Platform, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Screen } from '@/components/ui';
import { colors, sizes } from '@/constants/theme';
import { formatDate, formatUZS } from '@/lib/format';
import { total } from '@/models/types';
import { useBooking } from '@/state/BookingContext';

export default function BookingsScreen() {
  const { myBookings, cancelBooking } = useBooking();

  function ask(id: string) {
    // Alert buttons do not work in the web browser, so we use confirm() there.
    if (Platform.OS === 'web') {
      if (window.confirm('Cancel this booking?')) cancelBooking(id);
      return;
    }
    Alert.alert('Cancel booking', 'Do you want to cancel this booking?', [
      { text: 'No' },
      { text: 'Yes, cancel', style: 'destructive', onPress: () => cancelBooking(id) },
    ]);
  }

  if (myBookings.length === 0) {
    return (
      <Screen>
        <Body muted>You have no bookings yet. Go to Home and tap “Book a table”.</Body>
      </Screen>
    );
  }

  return (
    <Screen>
      {myBookings.map((b) => (
        <View key={b.id} style={[styles.card, b.status === 'cancelled' && { opacity: 0.55 }]}>
          <View style={styles.top}>
            <Text style={styles.when}>
              {formatDate(b.date)}, {b.time}
            </Text>
            <Text style={[styles.badge, b.status === 'confirmed' && { color: colors.success }]}>
              {b.status}
            </Text>
          </View>
          <Body muted>
            {b.guests} guests · {b.preOrder ? 'Pre-order ' + formatUZS(total(b.preOrder)) : 'No pre-order'}
          </Body>
          <Body muted>№ {b.confirmationNumber}</Body>
          {b.status !== 'cancelled' ? <Button title="Cancel booking" secondary onPress={() => ask(b.id)} /> : null}
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: sizes.radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 8,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  when: { fontSize: 20, fontWeight: '700', color: colors.text, flexShrink: 1 },
  badge: { fontSize: sizes.small, fontWeight: '700', color: colors.muted, textTransform: 'capitalize' },
});
