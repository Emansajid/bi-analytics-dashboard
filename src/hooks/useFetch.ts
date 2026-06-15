import { useState, useEffect } from "react";
import { AxiosError } from "axios";
import api from "../services/api";

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useFetch<T>(endpoint: string) {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const res = await api.get<T>(endpoint);
        if (isMounted) {
          setState({ data: res.data, loading: false, error: null });
        }
      } catch (err) {
        if (isMounted) {
          const message = err instanceof AxiosError ? err.message : "Something went wrong";
          setState({ data: null, loading: false, error: message });
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [endpoint]);

  return state;
}