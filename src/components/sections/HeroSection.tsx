import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/hero-image.jpeg")' }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-4 flex items-center">
        <motion.div 
          className="max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            onClick={() => window.location.href = '/'}
            className="cursor-pointer"
          >
            <motion.h1 
              className="text-6xl md:text-7xl font-bold mb-6 text-white hover:opacity-80 transition-opacity"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            

              Konexio Africa
              
            </motion.h1>
          </motion.div>
          <motion.p 
            className="text-xl md:text-2xl text-gray-200 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Founded in 2016 in France, Konexio began as a nonprofit dedicated to bridging the digital divide for underserved communities. 
            By 2019, we expanded into Africa, delivering training in refugee camps in Kenya and Malawi.
             In 2024, Konexio Africa was launched in Nairobi to scale these efforts, combining training with a social enterprise model to create 1,000 jobs in 3 years
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}