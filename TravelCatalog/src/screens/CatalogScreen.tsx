import { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DestinationCard } from '../components/DestinationCard';
import { CATEGORIES, DESTINATIONS, type DestinationItem } from '../data/destinations';
import { useTheme } from '../theme/ThemeProvider';

const ALL_CATEGORY = 'Усі';

const keyExtractor = (item: DestinationItem) => item.id;

type EmptyStateProps = {
  onReset: () => void;
};

function EmptyState({ onReset }: EmptyStateProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.emptyState}>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>Нічого не знайдено</Text>
      <Text style={[styles.emptyHint, { color: colors.textSecondary }]}>
        У цій категорії поки немає місць. Спробуйте інший фільтр.
      </Text>
      <Pressable
        onPress={onReset}
        style={({ pressed }) => [
          styles.resetButton,
          { backgroundColor: pressed ? colors.primaryPressed : colors.primary },
        ]}
      >
        <Text style={[styles.resetButtonText, { color: colors.onPrimary }]}>Скинути фільтр</Text>
      </Pressable>
    </View>
  );
}

export default function CatalogScreen() {
  const { colors, theme, toggleTheme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORY);
  const [refreshing, setRefreshing] = useState(false);

  const filteredData = useMemo(() => {
    if (selectedCategory === ALL_CATEGORY) {
      return DESTINATIONS;
    }

    return DESTINATIONS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 900);
  }, []);

  const handleReset = useCallback(() => {
    setSelectedCategory(ALL_CATEGORY);
  }, []);

  const renderItem = useCallback<ListRenderItem<DestinationItem>>(
    ({ item }) => (
      <DestinationCard item={item} onPress={() => console.log('Обрано:', item.title)} />
    ),
    [],
  );

  const renderSeparator = useCallback(() => <View style={styles.separator} />, []);

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
      edges={['top', 'bottom']}
    >
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />

      <View style={styles.header}>
        <View style={styles.headerTextBlock}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Каталог місць</Text>
          <Text style={[styles.headerCaption, { color: colors.textSecondary }]}>
            Куди поїхати в Україні
          </Text>
        </View>
        <Pressable
          onPress={toggleTheme}
          style={({ pressed }) => [
            styles.themeButton,
            {
              backgroundColor: pressed ? colors.border : colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.themeButtonText, { color: colors.text }]}>
            {theme === 'light' ? '🌙 Темна' : '☀️ Світла'}
          </Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScroll}
        contentContainerStyle={styles.chipsRow}
      >
        {CATEGORIES.map((category) => {
          const isActive = category === selectedCategory;

          return (
            <Pressable
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={({ pressed }) => [
                styles.chip,
                { backgroundColor: colors.surface, borderColor: colors.border },
                isActive && { backgroundColor: colors.primary, borderColor: colors.primary },
                pressed && !isActive && { backgroundColor: colors.border },
              ]}
            >
              <Text style={[styles.chipText, { color: isActive ? colors.onPrimary : colors.text }]}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <FlatList
        data={filteredData}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ItemSeparatorComponent={renderSeparator}
        contentContainerStyle={
          filteredData.length === 0 ? styles.emptyContent : styles.listContent
        }
        ListHeaderComponent={
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Знайдено: {filteredData.length} місць
          </Text>
        }
        ListEmptyComponent={<EmptyState onReset={handleReset} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
            progressBackgroundColor={colors.surface}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerTextBlock: {
    flexShrink: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  headerCaption: {
    fontSize: 13,
    marginTop: 2,
  },
  themeButton: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  themeButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  chipsScroll: {
    flexGrow: 0,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  listContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  emptyContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 12,
  },
  separator: {
    height: 16,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  emptyHint: {
    fontSize: 14,
    textAlign: 'center',
  },
  resetButton: {
    marginTop: 8,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  resetButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
