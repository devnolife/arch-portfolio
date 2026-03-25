'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0, 0, 0.2, 1] as const,
    },
  },
};

const reducedVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
};

export function ResumeAnimations({ children }: { children: React.ReactNode }) {
  const shouldReduce = useReducedMotion();

  const childArray = React.Children.toArray(children);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-3 sm:gap-4"
    >
      {childArray.map((child, i) => (
        <motion.div
          key={i}
          variants={shouldReduce ? reducedVariants : itemVariants}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
