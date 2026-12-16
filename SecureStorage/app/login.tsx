import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { saveAuthToken } from '../src/services/secureStorage';
import { mmkvStorage } from '../src/services/mmkvStorage';
import { themeColors } from '../src/theme/colors';
import type { ThemeColors } from '../src/theme/colors';
import type { LoginResponse, UserProfile } from '../src/types/auth';

const LOGIN_URL = 'https://dummyjson.com/auth/login';
const TEST_USERNAME = 'emilys';
const TEST_PASSWORD = 'emilyspass';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const theme = mmkvStorage.getTheme();
  const colors = themeColors[theme];
  const styles = createStyles(colors);

  const fillTestCredentials = () => {
    setUsername(TEST_USERNAME);
    setPassword(TEST_PASSWORD);
    setError(null);
  };

  const handleLogin = async () => {
    const trimmedUsername = username.trim();

    if (!trimmedUsername || !password) {
      setError('Введіть username та password');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(LOGIN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: trimmedUsername, password }),
      });

      if (!response.ok) {
        throw new Error('Невірний username або password');
      }

      const data = (await response.json()) as LoginResponse;

      await saveAuthToken(data.accessToken);

      const profile: UserProfile = {
        id: data.id,
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        image: data.image,
      };
      mmkvStorage.saveUserProfile(profile);

      router.replace('/');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Не вдалося увійти');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Вхід</Text>
          <Text style={styles.subtitle}>DummyJSON Auth · SecureStore · MMKV</Text>

          <View style={styles.form}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              placeholder="emilys"
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isLoading}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Пароль"
              placeholderTextColor={colors.textMuted}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isLoading}
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable
              onPress={fillTestCredentials}
              disabled={isLoading}
              style={({ pressed }) => [
                styles.secondaryButton,
                pressed && styles.pressed,
                isLoading && styles.disabled,
              ]}
            >
              <Text style={styles.secondaryButtonText}>Заповнити тестовими даними</Text>
            </Pressable>

            <Pressable
              onPress={handleLogin}
              disabled={isLoading}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.pressed,
                isLoading && styles.disabled,
              ]}
            >
              {isLoading ? (
                <ActivityIndicator color={colors.primaryText} />
              ) : (
                <Text style={styles.primaryButtonText}>Увійти</Text>
              )}
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    flex: {
      flex: 1,
    },
    content: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: 24,
    },
    title: {
      fontSize: 32,
      fontWeight: '700',
      color: colors.text,
    },
    subtitle: {
      marginTop: 8,
      marginBottom: 28,
      fontSize: 15,
      color: colors.textMuted,
    },
    form: {
      borderRadius: 16,
      padding: 20,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
    },
    label: {
      marginBottom: 6,
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
    },
    input: {
      marginBottom: 16,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 10,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: 16,
      color: colors.text,
      backgroundColor: colors.inputBackground,
    },
    error: {
      marginBottom: 16,
      fontSize: 14,
      color: colors.danger,
    },
    secondaryButton: {
      marginBottom: 12,
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: 12,
      paddingVertical: 14,
      alignItems: 'center',
    },
    secondaryButtonText: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.primary,
    },
    primaryButton: {
      borderRadius: 12,
      paddingVertical: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primary,
    },
    primaryButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.primaryText,
    },
    pressed: {
      opacity: 0.65,
    },
    disabled: {
      opacity: 0.5,
    },
  });
