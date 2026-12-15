import { Pressable, StyleSheet, Text, View } from 'react-native';

export interface RatingSelectorProps {
  value: number;
  onChange: (value: number) => void;
}

const STARS = [1, 2, 3, 4, 5];

export function RatingSelector({ value, onChange }: RatingSelectorProps) {
  return (
    <View style={styles.container}>
      {STARS.map((star) => (
        <Pressable
          key={star}
          onPress={() => onChange(star)}
          accessibilityRole="button"
          accessibilityLabel={`Оцінка ${star}`}
          style={({ pressed }) => [
            styles.starButton,
            pressed && styles.starButtonPressed,
          ]}
        >
          <Text
            style={[
              styles.star,
              star <= value ? styles.starActive : styles.starInactive,
            ]}
          >
            ★
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starButton: {
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderRadius: 8,
  },
  starButtonPressed: {
    backgroundColor: '#FEF3C7',
  },
  star: {
    fontSize: 34,
  },
  starActive: {
    color: '#F59E0B',
  },
  starInactive: {
    color: '#D1D5DB',
  },
});
