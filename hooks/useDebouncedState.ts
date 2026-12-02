"use client";

import {
  type Dispatch,
  type SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";

export default function useDebouncedState<T>(
  value: T,
  onDebounce: (value: T) => void,
  delay = 300,
): [T, Dispatch<SetStateAction<T>>] {
  const [state, setState] = useState(value);
  const isFirstDebounce = useRef(true);

  useEffect(() => {
    setState(value);
  }, [value]);

  useEffect(() => {
    if (isFirstDebounce.current) {
      isFirstDebounce.current = false;
      return;
    }

    const timeout = window.setTimeout(() => onDebounce(state), delay);

    return () => window.clearTimeout(timeout);
  }, [state, delay, onDebounce]);

  return [state, setState];
}
