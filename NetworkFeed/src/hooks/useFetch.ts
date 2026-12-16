import { useCallback, useEffect, useState } from 'react';

export interface FetchState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useFetch<T>(url: string): FetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState<number>(0);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    const load = async (): Promise<void> => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(url, { signal: controller.signal });

        if (!res.ok) {
          throw new Error(`Помилка сервера: ${res.status}`);
        }

        const json = (await res.json()) as T;

        if (isActive) {
          setData(json);
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }

        if (isActive) {
          setError(err instanceof Error ? err.message : 'Невідома помилка');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [url, reloadKey]);

  const refetch = useCallback((): void => {
    setReloadKey((prev) => prev + 1);
  }, []);

  return { data, isLoading, error, refetch };
}
