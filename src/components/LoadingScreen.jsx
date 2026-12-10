import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: "-101%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="loading-mask">
            <motion.span
              className="loading-word"
              initial={{ y: "-110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              CUT THEORY
            </motion.span>
          </div>
          <p>THE FEELING EDIT / 001</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
