import { useState } from "react";
import { Response } from "axios-retrofit";

export const useApi = <T>(
  method: (...args: any[]) => Promise<Response<T>>,
  options: {
    onSuccess?: (data: T) => void;
    onError?: (error: Error) => void;
  } = {}
) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [result, setResult] = useState<T | null>(null);
  const [response, setResponse] = useState<Response<T> | null>(null);

  const fetch = async (...args: any[]) => {
    setError(null);
    setLoading(true);
    try {
      const res = await method(...args);
      setResponse(res);
      setResult(res.data);
      options.onSuccess?.(res.data);
    } catch (error) {
      console.error(error);
      setError(error as Error);
      options.onError?.(error as Error);
    } finally {
      setLoading(false);
    }
  };

  return { result, loading, error, fetch, response };
};
