import axios from "axios";
import { useEffect, useState } from "react";

export const api = axios.create({ baseURL: "/api", timeout: 8000 });

// Fetch-on-mount hook with loading + error state.
export function useApi(path, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get(path)
      .then((res) => active && setData(res.data))
      .catch((err) => active && setError(err))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
}
