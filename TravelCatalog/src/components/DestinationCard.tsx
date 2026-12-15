import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { DestinationItem } from '../data/destinations';
import { useTheme } from '../theme/ThemeProvider';

export type DestinationCardProps = {
  item: DestinationItem;
  onPress?: () => void;
};

export function DestinationCard({ item, onPress }: DestinationCardProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.cardPressed,
      ]}
    >
      <View style={[styles.imageWrapper, { backgroundColor: colors.surface }]}>
        <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="cover" />
        {item.isFeatured ? (
          <View style={[StyleSheet.absoluteFill, styles.badgeLayer]} pointerEvents="none">
            <View style={[styles.badge, { backgroundColor: colors.badge }]}>
              <Text style={[styles.badgeText, { color: colors.onPrimary }]}>TOP</Text>
            </View>
          </View>
        ) : null}
      </View>

      <View style={styles.body}>
        <Text style={[styles.category, { color: colors.primary }]}>{item.category}</Text>
        <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
        <Text
          style={[styles.description, { color: colors.textSecondary }]}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {item.description}
        </Text>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.metaRow}>
          <Text style={[styles.metaText, { color: colors.textSecondary }]} numberOfLines={1}>
            {item.location}
          </Text>
          <Text style={[styles.rating, { color: colors.text }]}>{item.rating}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.85,
  },
  imageWrapper: {
    width: '100%',
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 12,
  },
  badgeLayer: {
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    padding: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  body: {
    padding: 12,
    gap: 6,
  },
  category: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginTop: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  metaText: {
    flexShrink: 1,
    fontSize: 13,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
  },
});
