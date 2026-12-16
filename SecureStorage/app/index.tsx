import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { removeAuthToken } from '../src/services/secureStorage';
import { isNativeStorageAvailable, mmkvStorage } from '../src/services/mmkvStorage';
import { themeColors } from '../src/theme/colors';
import type { ThemeColors } from '../src/theme/colors';
import type { ThemeMode, UserProfile } from '../src/types/auth';

export default function ProfileScreen() {
  const [profile, setProfile] = useState<UserProfile | null>(() => mmkvStorage.getUserProfile());
  const [theme, setTheme] = useState<ThemeMode>(() => mmkvStorage.getTheme());
  const [launchCount] = useState<number>(() => mmkvStorage.getLaunchCount());
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const colors = themeColors[theme];
  const styles = createStyles(colors);

  useEffect(() => {
    if (profile) {
      return;
    }

    let isActive = true;

    const resetSession = async () => {
      await removeAuthToken();
      mmkvStorage.clearUserCache();
      if (isActive) {
        router.replace('/login');
      }
    };

    resetSession();

    return () => {
      isActive = false;
    };
  }, [profile]);

  const handleThemeChange = (nextTheme: ThemeMode) => {
    mmkvStorage.setTheme(nextTheme);
    setTheme(nextTheme);
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await removeAuthToken();
      mmkvStorage.clearUserCache();
      router.replace('/login');
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (!profile) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Профіль</Text>
          <View style={styles.themeSwitcher}>
            <Pressable
              onPress={() => handleThemeChange('light')}
              style={({ pressed }) => [
                styles.themeButton,
                theme === 'light' && styles.themeButtonActive,
                pressed && styles.pressed,
              ]}
            >
              <Text
                style={[
                  styles.themeButtonText,
                  theme === 'light' && styles.themeButtonTextActive,
                ]}
              >
                Світла
              </Text>
            </Pressable>
            <Pressable
              onPress={() => handleThemeChange('dark')}
              style={({ pressed }) => [
                styles.themeButton,
                theme === 'dark' && styles.themeButtonActive,
                pressed && styles.pressed,
              ]}
            >
              <Text
                style={[
                  styles.themeButtonText,
                  theme === 'dark' && styles.themeButtonTextActive,
                ]}
              >
                Темна
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.card}>
          {profile.image ? (
            <Image source={{ uri: profile.image }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarFallback]}>
              <Text style={styles.avatarFallbackText}>{profile.firstName.charAt(0)}</Text>
            </View>
          )}
          <Text style={styles.name}>
            {profile.firstName} {profile.lastName}
          </Text>
          <Text style={styles.username}>@{profile.username}</Text>
          <Text style={styles.email}>{profile.email}</Text>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statusText}>🔒 Сесія збережена в SecureStore (зашифровано)</Text>
          <Text style={styles.statusText}>🚀 Кількість запусків застосунку: {launchCount}</Text>
          {!isNativeStorageAvailable() ? (
            <Text style={styles.warningText}>
              ⚠️ MMKV недоступний (Expo Go): тема, лічильник і кеш не зберігаються між запусками
            </Text>
          ) : null}
        </View>

        <Pressable
          onPress={handleLogout}
          disabled={isLoggingOut}
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.pressed,
            isLoggingOut && styles.disabled,
          ]}
        >
          {isLoggingOut ? (
            <ActivityIndicator color={colors.danger} />
          ) : (
            <Text style={styles.logoutButtonText}>Вийти</Text>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    content: {
      flexGrow: 1,
      padding: 20,
      gap: 16,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: colors.text,
    },
    themeSwitcher: {
      flexDirection: 'row',
      padding: 4,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
    },
    themeButton: {
      paddingVertical: 8,
      paddingHorizontal: 14,
      borderRadius: 9,
    },
    themeButtonActive: {
      backgroundColor: colors.primary,
    },
    themeButtonText: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
    },
    themeButtonTextActive: {
      color: colors.primaryText,
    },
    card: {
      alignItems: 'center',
      padding: 24,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
    },
    avatar: {
      width: 96,
      height: 96,
      borderRadius: 48,
      marginBottom: 16,
    },
    avatarFallback: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.border,
    },
    avatarFallbackText: {
      fontSize: 36,
      fontWeight: '700',
      color: colors.text,
    },
    name: {
      fontSize: 22,
      fontWeight: '700',
      color: colors.text,
    },
    username: {
      marginTop: 4,
      fontSize: 16,
      color: colors.textMuted,
    },
    email: {
      marginTop: 8,
      fontSize: 15,
      color: colors.success,
    },
    statusCard: {
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
      gap: 8,
    },
    statusText: {
      fontSize: 14,
      color: colors.text,
    },
    warningText: {
      fontSize: 13,
      color: colors.danger,
    },
    logoutButton: {
      marginTop: 'auto',
      paddingVertical: 14,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.danger,
      backgroundColor: colors.card,
    },
    logoutButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.danger,
    },
    pressed: {
      opacity: 0.65,
    },
    disabled: {
      opacity: 0.5,
    },
  });
