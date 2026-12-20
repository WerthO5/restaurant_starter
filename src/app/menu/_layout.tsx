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
      <Stack.Screen name="index" options={{ title: 'Menu' }} />
      <Stack.Screen name="[id]" options={{ title: 'Dish' }} />
    </Stack>
  );
}
