import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  AppState,
  type AppStateStatus,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { OfflineNotice } from '../components/OfflineNotice';
import { PostCard } from '../components/PostCard';
import { useFetch } from '../hooks/useFetch';
import type { Post } from '../types';

const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=15';

export function PostsScreen() {
  const { data, isLoading, error, refetch } = useFetch<Post[]>(API_URL);
  const [posts, setPosts] = useState<Post[]>([]);
  const appState = useRef<string | null | undefined>(AppState.currentState);

  useEffect(() => {
    if (data) {
      setPosts(data);
    }
  }, [data]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      const wasInBackground = appState.current === 'background' || appState.current === 'inactive';

      if (wasInBackground && nextAppState === 'active') {
        refetch();
      }

      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, [refetch]);

  const handleDelete = useCallback((id: number): void => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  }, []);

  const isFirstLoading = isLoading && posts.length === 0;
  const hasError = error !== null && posts.length === 0;

  return (
    <View style={styles.container}>
      <OfflineNotice />

      {isFirstLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#2F6FED" />
          <Text style={styles.hint}>Завантаження публікацій…</Text>
        </View>
      ) : hasError ? (
        <View style={styles.centered}>
          <Text style={styles.errorTitle}>Не вдалося завантажити дані</Text>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable
            onPress={refetch}
            style={({ pressed }) => [styles.retryButton, pressed && styles.retryButtonPressed]}
          >
            <Text style={styles.retryText}>Повторити спробу</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <PostCard post={item} onDelete={handleDelete} />}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor="#2F6FED" />
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>Публікацій немає. Потягніть список вниз, щоб оновити.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF1F6',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  hint: {
    marginTop: 12,
    fontSize: 14,
    color: '#5A6472',
  },
  errorTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 6,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 14,
    color: '#5A6472',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#2F6FED',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 22,
  },
  retryButtonPressed: {
    backgroundColor: '#2457C0',
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  listContent: {
    padding: 14,
    flexGrow: 1,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 15,
    color: '#5A6472',
    textAlign: 'center',
  },
});
