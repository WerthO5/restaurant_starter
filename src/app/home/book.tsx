import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Chip, Screen, Stepper, Title } from '@/components/ui';
import { colors, sizes } from '@/constants/theme';
import { allTimes, formatDateShort, minutesUntil, nextDays } from '@/lib/format';
import { useBooking } from '@/state/BookingContext';

export default function BookScreen() {
  const router = useRouter();
  const { slot, setSlot, findTable, suggestTimes } = useBooking();
  const days = nextDays();

  const [date, setDate] = useState(slot?.date ?? days[0]);
  const [time, setTime] = useState(slot?.time ?? '19:00');
  const [guests, setGuests] = useState(slot?.guests ?? 4);
  // null = not searched yet, true = table found, false = no table
  const [found, setFound] = useState<boolean | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  // Any change of date, time or guests means the old search result is not valid any more.
  function change(update: () => void) {
    update();
    setFound(null);
  }

  function search() {
    const wanted = { date, time, guests };
    if (findTable(wanted)) {
      setSlot(wanted);
      setFound(true);
    } else {
      setSuggestions(suggestTimes(wanted));
      setFound(false);
    }
  }

  const times = allTimes().filter((t) => minutesUntil(date, t) > 0);

  return (
    <Screen
      footer={
        found ? (
          <Button title="Continue to pre-order" onPress={() => router.push('/home/preorder')} />
        ) : (
          <Button title="Find a table" onPress={search} disabled={!times.includes(time)} />
        )
      }>
      <Title>Date</Title>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {days.map((d) => (
          <Chip key={d} label={formatDateShort(d)} selected={d === date} onPress={() => change(() => setDate(d))} />
        ))}
      </ScrollView>

      <Title>Time</Title>
      <View style={styles.wrap}>
        {times.map((t) => (
          <Chip key={t} label={t} selected={t === time} onPress={() => change(() => setTime(t))} />
        ))}
      </View>
      {times.length === 0 ? <Body muted>No more times today. Please choose another day.</Body> : null}

      <Title>Guests</Title>
      <Stepper value={guests} min={1} max={8} onChange={(g) => change(() => setGuests(g))} />

      {found === true ? (
        <View style={[styles.box, { borderColor: colors.success }]}>
          <Text style={styles.boxTitle}>Table available at {time}</Text>
          <Body muted>Tap “Continue” to add dishes, or confirm without a pre-order.</Body>
        </View>
      ) : null}
      {found === false ? (
        <View style={[styles.box, { borderColor: colors.danger }]}>
          <Text style={styles.boxTitle}>No free table at {time}</Text>
          {suggestions.length > 0 ? (
            <>
              <Body>Try another time:</Body>
              <View style={styles.wrap}>
                {suggestions.map((t) => (
                  <Chip key={t} label={t} selected={false} onPress={() => change(() => setTime(t))} />
                ))}
              </View>
            </>
          ) : (
            <Body>No free table on this day. Please choose another date.</Body>
          )}
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  box: {
    borderWidth: 2,
    borderRadius: sizes.radius,
    padding: 14,
    gap: 8,
    backgroundColor: colors.card,
  },
  boxTitle: { fontSize: 20, fontWeight: '700', color: colors.text },
});
