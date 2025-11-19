import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const ResponsiveMenu = ({ open, setOpen }) => {
  return (
    <AnimatePresence mode="wait">
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.3 }}
          className="absolute top-20 left-0 w-full h-screen z-20"
        >
          <div className="bg-primary text-white py-10 px-6 m-6 rounded-3xl text-xl font-semibold uppercase">
            <ul className="flex flex-col justify-center items-center gap-8">
              {["Home", "About", "Services", "Contact", "Login"].map(
                (item, i) => (
                  <motion.li
                    key={i}
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="cursor-pointer tracking-wide"
                    onClick={() => setOpen(false)}   // ← CLOSE MENU
                  >
                    {item}
                  </motion.li>
                )
              )}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResponsiveMenu;
