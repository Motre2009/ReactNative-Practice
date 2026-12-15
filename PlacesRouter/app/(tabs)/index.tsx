import { Link } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import { PlaceCard } from '../../src/components/PlaceCard';
import { PLACES } from '../../src/data/places';

export default function PlacesListScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={PLACES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Link href={`/place/${item.id}`} asChild>
            <PlaceCard item={item} />
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    padding: 16,
  },
});
