import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Estado de una petición: { data, loading, error, reload }.
 * `deps` vuelve a disparar la carga cuando cambian los filtros.
 */
export function useApi(fn, deps = [], { immediate = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);
  const fnRef = useRef(fn);
  fnRef.current = fn;
  // Secuencia de peticiones: solo la última puede escribir el estado. Así una
  // respuesta lenta de un filtro anterior no pisa los datos del filtro actual.
  const seq = useRef(0);

  const load = useCallback(async () => {
    const id = ++seq.current;
    setLoading(true);
    setError(null);
    try {
      const result = await fnRef.current();
      if (id === seq.current) setData(result);
      return result;
    } catch (e) {
      if (id === seq.current) setError(e);
      return null;
    } finally {
      if (id === seq.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (immediate) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error, reload: load };
}
