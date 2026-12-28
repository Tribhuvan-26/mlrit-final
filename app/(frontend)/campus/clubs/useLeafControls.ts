import { useEffect, useMemo } from 'react';
import { animationControls } from 'framer-motion';

/** One set of animation controls per leaf of a flip-book, however many pages it has. */
export function useLeafControls(count: number) {
  const controls = useMemo(() => Array.from({ length: count }, () => animationControls()), [count]);
  useEffect(() => {
    const unmounts = controls.map((c) => c.mount());
    return () => unmounts.forEach((unmount) => unmount());
  }, [controls]);
  return controls;
}
