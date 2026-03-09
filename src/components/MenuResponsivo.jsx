import { motion, AnimatePresence } from "motion/react";

function MenuResponsivo({ abierto }) {

  return (
    <AnimatePresence>

      {abierto && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-white shadow-md absolute w-full left-0 top-20 z-50"
        >

          <ul className="flex flex-col items-center gap-6 p-6 text-lg font-semibold">

            <li>Inicio</li>
            <li>Productos</li>
            <li>Contacto</li>

          </ul>

        </motion.div>
      )}

    </AnimatePresence>
  );
}

export default MenuResponsivo;