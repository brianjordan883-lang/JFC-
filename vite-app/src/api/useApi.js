import { useCallback, useEffect, useState } from 'react';
import { api } from './api';

// const { data, loading, error, reload, setData } = useApi('trainers');
// Автоматически перечитывает данные, когда их поменяли в админ-панели.
export default function useApi(name) {
  const [state, setState] = useState({ data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    api
      .list(name)
      .then((data) => alive && setState({ data, error: null }))
      .catch((error) => alive && setState({ data: null, error }));
    return () => {
      alive = false;
    };
  }, [name, attempt]);

  useEffect(() => {
    const onChange = (e) => e.detail === name && setAttempt((n) => n + 1);
    window.addEventListener('jfc:data', onChange);
    return () => window.removeEventListener('jfc:data', onChange);
  }, [name]);

  const reload = useCallback(() => {
    setState({ data: null, error: null });
    setAttempt((n) => n + 1);
  }, []);

  const setData = useCallback((data) => setState({ data, error: null }), []);

  return { data: state.data, error: state.error, loading: !state.data && !state.error, reload, setData };
}
