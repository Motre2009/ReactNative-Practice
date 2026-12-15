import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#0F172A',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="place/[id]"
        options={{
          headerShown: true,
          title: 'Деталі місця',
          headerBackTitle: 'Назад',
        }}
      />
    </Stack>
  );
}
