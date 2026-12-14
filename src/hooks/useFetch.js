import { useCallback, useEffect, useState } from "react";
import api from "../api/client";

// const { data, loading, error, reload } = useFetch("/api/posts?page=1")
// path = null -> chưa gọi
export default function useFetch(path) {
  const [state, setState] = useState({ data: null, loading: !!path, error: null });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!path) return;
    let ignore = false; // bỏ kết quả cũ nếu path đổi trước khi API trả về
    setState((s) => ({ ...s, loading: true, error: null }));
    api
      .get(path)
      .then((data) => !ignore && setState({ data, loading: false, error: null }))
      .catch((error) => !ignore && setState({ data: null, loading: false, error }));
    return () => {
      ignore = true;
    };
  }, [path, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { ...state, reload };
}
