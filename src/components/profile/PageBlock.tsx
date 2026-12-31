import { motion } from "framer-motion";
import type { ComponentProps } from "react";

/** One row of the page: it springs in, one after another, and folds away when removed. */
export default function PageBlock({ index, className = "mb-3.5", ...rest }: ComponentProps<typeof motion.li> & { index: number }) {
  return (
    <motion.li
      initial={{ y: 22, opacity: 0 }}
      animate={{ y: 0, opacity: 1, transition: { delay: 0.3 + Math.min(index, 8) * 0.06, type: "spring", stiffness: 260, damping: 22 } }}
      exit={{ opacity: 0, height: 0, marginBottom: 0, transition: { duration: 0.2 } }}
      className={className}
      {...rest}
    />
  );
}
