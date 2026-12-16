import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { getAuthToken } from '../src/services/secureStorage';
import { mmkvStorage } from '../src/services/mmkvStorage';
import { themeColors } from '../src/theme/colors';

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const router = useRouter();
  const theme = mmkvStorage.getTheme();
  const colors = themeColors[theme];

  useEffect(() => {
    mmkvStorage.incrementLaunchCount();

    let isActive = true;

    const checkAuth = async () => {
      const token = await getAuthToken();
      if (!isActive) {
        return;
      }
      setHasSession(Boolean(token));
      setIsReady(true);
    };

    checkAuth();

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    if (isReady && !hasSession) {
      router.replace('/login');
    }
  }, [isReady, hasSession, router]);

  if (!isReady) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
      </Stack>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
