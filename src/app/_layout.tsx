import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';

import { colors } from '@/constants/theme';
import { BookingProvider } from '@/state/BookingContext';

// Tab icon: an emoji, so that we need no icon library.
function icon(emoji: string) {
  return () => <Text style={{ fontSize: 24 }}>{emoji}</Text>;
}

export default function RootLayout() {
  return (
    <BookingProvider>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.muted,
          tabBarLabelStyle: { fontSize: 14, fontWeight: '600' },
          tabBarStyle: { height: 72, paddingBottom: 8, paddingTop: 6, backgroundColor: colors.card },
        }}>
        <Tabs.Screen name="index" options={{ href: null }} />
        <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: icon('🏠') }} />
        <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: icon('🍽️') }} />
        <Tabs.Screen name="bookings" options={{ title: 'Bookings', tabBarIcon: icon('📅') }} />
      </Tabs>
    </BookingProvider>
  );
}
