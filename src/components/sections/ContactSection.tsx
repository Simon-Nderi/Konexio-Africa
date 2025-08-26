import { Button } from '../ui/button';
import { MapPin, Phone, Mail } from 'lucide-react';
import { motion } from "framer-motion";
import { Separator } from "../ui/separator";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

export function ContactSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <motion.div 
        className="container mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-20"
            variants={itemVariants}
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              How to Reach Us
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get in touch and start your digital transformation journey
            </p>
            <Separator className="w-24 mx-auto mt-8 bg-gradient-to-r from-blue-400 to-cyan-400" />
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div
              variants={itemVariants}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 hover:shadow-2xl transition-all duration-300 border border-gray-700"
            >
              <h3 className="text-2xl font-semibold mb-8 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Contact Information
              </h3>
              <div className="space-y-6">
                <motion.div 
                  className="flex items-start space-x-4 group"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="p-3 rounded-lg bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors">
                    <MapPin className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-blue-400 mb-1">Office Location</p>
                    <p className="text-gray-300 leading-relaxed">
                      Delta Riverside Office Park<br />
                      Riverside Drive 12<br />
                      Nairobi, Kenya
                    </p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start space-x-4 group"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="p-3 rounded-lg bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                    <Phone className="h-6 w-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="font-medium text-cyan-400 mb-1">Phone</p>
                    <p className="text-gray-300">+254 XXX XXX XXX</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start space-x-4 group"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="p-3 rounded-lg bg-orange-500/10 group-hover:bg-orange-500/20 transition-colors">
                    <Mail className="h-6 w-6 text-orange-400" />
                  </div>
                  <div>
                    <p className="font-medium text-orange-400 mb-1">Email</p>
                    <p className="text-gray-300">info@konexioafrica.org</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 hover:shadow-2xl transition-all duration-300 border border-gray-700"
            >
              <h3 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Get Started Today
              </h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Ready to begin your digital transformation journey? Contact us to learn more about 
                our programs and how we can help you or your community develop essential digital skills.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-lg px-8 py-6"
                >
                  Contact Us Today
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}