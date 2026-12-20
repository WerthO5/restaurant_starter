import { Stack } from 'expo-router';

import { colors } from '@/constants/theme';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        headerTitleStyle: { fontSize: 20, fontWeight: '700' },
        contentStyle: { backgroundColor: colors.background },
      }}>
      <Stack.Screen name="index" options={{ title: 'Silk Road Kitchen' }} />
      <Stack.Screen name="book" options={{ title: 'Book a table' }} />
      <Stack.Screen name="preorder" options={{ title: 'Pre-order' }} />
      <Stack.Screen name="confirmed" options={{ title: 'Booking confirmed', headerBackVisible: false }} />
    </Stack>
  );
}
