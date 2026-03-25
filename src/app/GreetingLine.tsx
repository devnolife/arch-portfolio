'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function GreetingLine() {
  const shouldReduce = useReducedMotion();
  const fullText = '> devnolife@arch ~ $ startx';
  const [displayed, setDisplayed] = useState(shouldReduce ? fullText : '');

  useEffect(() => {
    if (shouldReduce) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(id);
    }, 35);
    return () => clearInterval(id);
  }, [shouldReduce]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="px-1"
    >
      <span className="font-mono text-xs sm:text-sm text-muted">
        {displayed}
        {displayed.length < fullText.length && (
          <span className="typing-cursor ml-0.5">&nbsp;</span>
        )}
      </span>
    </motion.div>
  );
}
