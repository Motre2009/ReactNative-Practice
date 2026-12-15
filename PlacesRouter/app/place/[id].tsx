import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getPlaceById } from '../../src/data/places';

export default function PlaceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const placeId = Array.isArray(id) ? id[0] : id;
  const place = placeId ? getPlaceById(placeId) : undefined;

  if (!place) {
    return (
      <View style={styles.centerContainer}>
        <Stack.Screen options={{ title: 'Не знайдено' }} />
        <Text style={styles.notFoundTitle}>Місце не знайдено</Text>
        <Text style={styles.notFoundSubtitle}>
          Немає запису з ідентифікатором: {String(placeId)}
        </Text>
        <Pressable
          style={({ pressed }) => [styles.backBtn, pressed && styles.btnPressed]}
          onPress={() => router.back()}
        >
          <Text style={styles.backBtnText}>Повернутися назад</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <Stack.Screen options={{ title: place.title }} />

      <Image source={{ uri: place.imageUrl }} style={styles.heroImage} />

      <View style={styles.body}>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{place.category}</Text>
          </View>
          <Text style={styles.rating}>★ {place.rating}</Text>
        </View>

        <Text style={styles.title}>{place.title}</Text>
        <Text style={styles.location}>📍 {place.location}</Text>
        <Text style={styles.description}>{place.description}</Text>

        <Pressable
          style={({ pressed }) => [styles.backBtn, pressed && styles.btnPressed]}
          onPress={() => router.back()}
        >
          <Text style={styles.backBtnText}>← Повернутися до каталогу</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 40,
    backgroundColor: '#F8FAFC',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8FAFC',
    gap: 12,
  },
  heroImage: {
    width: '100%',
    height: 240,
    resizeMode: 'cover',
  },
  body: {
    padding: 20,
    gap: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 13,
  },
  rating: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F59E0B',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  location: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#334155',
    marginTop: 4,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  notFoundSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
  backBtn: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
  },
  btnPressed: {
    opacity: 0.8,
  },
  backBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});
