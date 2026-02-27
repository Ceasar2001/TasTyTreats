import { motion } from 'motion/react';
import { FiMessageCircle } from 'react-icons/fi';

export function FloatingOrderButton() {
  return (
    <motion.a
      href="https://m.me/carmen.peanuts.5"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-8 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-orange-500/50 transition-all z-40 flex items-center gap-2 font-semibold"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Order now on Messenger"
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <FiMessageCircle className="text-xl" />
      </motion.div>
      <span className="hidden sm:inline">Order Now</span>
    </motion.a>
  );
}
