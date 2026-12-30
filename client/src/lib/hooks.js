import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Local text state that saves to the server after a short pause (and on blur/unmount).
 * It keeps the user's text while focused or while a save is still catching up, and
 * adopts server updates (e.g. restored from another device) when idle.
 */
export function useDebouncedField(serverValue, onSave, delay = 800) {
  const initial = serverValue === null || serverValue === undefined ? '' : String(serverValue);
  const [value, setValue] = useState(initial);
  const dirty = useRef(false);
  const latest = useRef(initial);
  const focused = useRef(false);
  const timer = useRef(null);
  const onSaveRef = useRef(onSave);
  onSaveRef.current = onSave;

  useEffect(() => {
    const sv = serverValue === null || serverValue === undefined ? '' : String(serverValue);
    if (!dirty.current && !focused.current) {
      setValue(sv);
      latest.current = sv;
    } else if (dirty.current && sv === latest.current) {
      dirty.current = false;
    }
  }, [serverValue]);

  const flush = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    if (dirty.current) {
      dirty.current = false;
      onSaveRef.current(latest.current);
    }
  }, []);
  const flushRef = useRef(flush);
  flushRef.current = flush;

  const onChange = useCallback(
    (e) => {
      const v = e.target.value;
      setValue(v);
      latest.current = v;
      dirty.current = true;
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        timer.current = null;
        flushRef.current();
      }, delay);
    },
    [delay]
  );

  const onFocus = useCallback(() => {
    focused.current = true;
  }, []);

  const onBlur = useCallback(() => {
    focused.current = false;
    flushRef.current();
  }, []);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      if (dirty.current) {
        dirty.current = false;
        onSaveRef.current(latest.current);
      }
    },
    []
  );

  return { value, onChange, onFocus, onBlur, flush };
}
