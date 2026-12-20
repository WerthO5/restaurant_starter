import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Body, Button, Screen, Title } from '@/components/ui';
import { colors, sizes } from '@/constants/theme';
import { Text } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <Screen
      footer={
        <>
          <Button title="Book a table" onPress={() => router.push('/home/book')} />
          <Button title="View menu" secondary onPress={() => router.navigate('/menu')} />
        </>
      }>
      <View style={styles.photo}>
        <Text style={{ fontSize: 72 }}>🍚</Text>
      </View>
      <Title>Silk Road Kitchen</Title>
      <Body muted>Family restaurant in Tashkent</Body>
      <Body>Open daily 11:00–23:00</Body>
    </Screen>
  );
}

const styles = StyleSheet.create({
  photo: {
    height: 200,
    borderRadius: sizes.radius,
    backgroundColor: colors.photo,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
