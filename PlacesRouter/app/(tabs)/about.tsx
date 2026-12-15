import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Довідник місць України</Text>
      <Text style={styles.description}>
        Навчальний застосунок для знайомства з основами Expo Router: файловою маршрутизацією,
        навігаторами Stack і Tabs та динамічними сторінками.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Версія: 1.0.0</Text>
        <Text style={styles.cardText}>Стек: React Native, Expo Router, TypeScript</Text>
      </View>

      <Link href="/" asChild>
        <Pressable>
          {({ pressed }) => (
            <View style={[styles.linkButton, pressed && styles.btnPressed]}>
              <Text style={styles.linkButtonText}>Перейти до списку місць</Text>
            </View>
          )}
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  cardText: {
    fontSize: 14,
    color: '#64748B',
  },
  linkButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  btnPressed: {
    opacity: 0.8,
  },
  linkButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});
