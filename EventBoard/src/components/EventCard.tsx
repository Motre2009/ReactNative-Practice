import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { EventData } from '../data/events';

type EventCardProps = {
  event: EventData;
  onSelect: () => void;
};

export default function EventCard({ event, onSelect }: EventCardProps) {
  return (
    <View style={styles.card}>
      <Image style={styles.image} source={{ uri: event.imageUrl }} resizeMode="cover" />
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.location}>{event.location}</Text>
      <Text style={styles.description} numberOfLines={2} ellipsizeMode="tail">
        {event.description}
      </Text>
      <Text style={styles.priceLine}>
        Ціна: <Text style={styles.price}>{event.price}</Text> · {event.date}
      </Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => {
          console.log('Подію обрано:', event.title);
          onSelect();
        }}
      >
        <Text style={styles.buttonText}>Детальніше</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 12,
    gap: 8,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  location: {
    fontSize: 13,
    color: '#6B7280',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: '#374151',
  },
  priceLine: {
    fontSize: 14,
    color: '#6B7280',
  },
  price: {
    color: '#2563EB',
    fontWeight: '700',
  },
  button: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
