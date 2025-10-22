import { useState, useEffect, useCallback } from 'react';
import { LineraClient } from '../services/lineraClient';
import type { GreeterState } from '../services/lineraClient';

export interface UseGreeterReturn {
  state: GreeterState | null;
  loading: boolean;
  error: string | null;
  greet: () => Promise<void>;
  refresh: () => Promise<void>;
}

export function useGreeter(lineraClient: LineraClient): UseGreeterReturn {
  const [state, setState] = useState<GreeterState | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchState = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const greeterState = await lineraClient.queryGreeter();
      setState(greeterState);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  }, [lineraClient]);

  const greet = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      await lineraClient.executeGreet();
      // Refresh the state after greeting
      await fetchState();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to greet');
    } finally {
      setLoading(false);
    }
  }, [lineraClient, fetchState]);

  const refresh = useCallback(async () => {
    await fetchState();
  }, [fetchState]);

  // Load initial state on mount
  useEffect(() => {
    fetchState();
  }, [fetchState]);

  return {
    state,
    loading,
    error,
    greet,
    refresh
  };
}
