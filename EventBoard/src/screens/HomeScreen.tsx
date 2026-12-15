import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import EventCard from '../components/EventCard';
import { EVENTS } from '../data/events';

const CATEGORIES: string[] = ['Усі', 'IT', 'Музика', 'Спорт'];
const AVATAR_URL = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200';

function eventsWord(count: number): string {
  const lastTwo = count % 100;
  const lastOne = count % 10;

  if (lastTwo >= 11 && lastTwo <= 14) {
    return 'подій';
  }

  if (lastOne === 1) {
    return 'подія';
  }

  if (lastOne >= 2 && lastOne <= 4) {
    return 'події';
  }

  return 'подій';
}

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Усі');
  const [selectedCount, setSelectedCount] = useState<number>(0);
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Події у Києві</Text>
        <Image style={styles.avatar} source={{ uri: AVATAR_URL }} />
      </View>

      <View style={styles.chipsRow}>
        {CATEGORIES.map((category) => {
          const isActive = category === selectedCategory;

          return (
            <Pressable
              key={category}
              style={({ pressed }) => [
                styles.chip,
                isActive && styles.chipActive,
                pressed && styles.pressed,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.scrollContent}>
        {EVENTS.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onSelect={() => setSelectedCount((count) => count + 1)}
          />
        ))}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <Text style={styles.footerText}>
          Обрано: {selectedCount} {eventsWord(selectedCount)}
        </Text>
        <Pressable
          style={({ pressed }) => [styles.checkoutButton, pressed && styles.pressed]}
          onPress={() => console.log('Перейти до оплати')}
        >
          <Text style={styles.checkoutText}>Перейти до оплати</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#F3F4F6',
  },
  chipActive: {
    backgroundColor: '#2563EB',
  },
  chipText: {
    fontSize: 14,
    color: '#374151',
  },
  chipTextActive: {
    fontWeight: '600',
    color: '#FFFFFF',
  },
  body: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
    paddingBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  footerText: {
    flexShrink: 1,
    fontSize: 14,
    color: '#374151',
  },
  checkoutButton: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  checkoutText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.6,
  },
});
