import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div className="loader" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} role="status" aria-label="Loading">
      <div className="loader-mark">PG</div>
      <div className="loader-bar"><span /></div>
    </motion.div>
  );
}
