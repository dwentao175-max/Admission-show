'use client';

import { useEffect, useState } from 'react';

export function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let interval: number | undefined;
    const resetTimer = window.setTimeout(() => {
      setDisplayed('');
      setDone(false);
    }, 0);

    const startTimer = window.setTimeout(() => {
      let index = 0;
      interval = window.setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));

        if (index >= text.length) {
          window.clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(resetTimer);
      window.clearTimeout(startTimer);
      if (interval !== undefined) {
        window.clearInterval(interval);
      }
    };
  }, [text, speed, startDelay]);

  return { displayed, done };
}
