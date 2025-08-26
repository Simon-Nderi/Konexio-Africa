import { motion } from "framer-motion";
import { Separator } from "../ui/separator";

export function Footer() {
  return (
    <footer className="py-12 bg-gradient-to-b from-gray-800 to-gray-900 text-center text-gray-400">
      <div className="container mx-auto px-4">
        <motion.div 
          className="flex items-center justify-center space-x-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.img 
            src="/Logo Konexio Africa (1).png" 
            alt="Konexio Africa" 
            className="h-12 w-auto hover:opacity-80 transition-opacity cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/'}
          />
        </motion.div>
        <Separator className="w-24 mx-auto mb-6 bg-gradient-to-r from-blue-400 to-cyan-400" />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm">&copy; 2025 Konexio Africa. All rights reserved.</p>
          <p className="mt-3 text-sm bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent font-medium">
            Empowering Africa through digital education and innovation.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}