import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
        className="h-10 w-10 rounded-full border-2 border-amber border-t-transparent"
        aria-label="Loading"
        role="status"
      />
    </div>
  );
}
