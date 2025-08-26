import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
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

const counterVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 200,
      damping: 10
    }
  }
};

const impactStats = [
  { value: '5,000+', label: 'Students Trained', color: 'text-blue-600' },
  { value: '50+', label: 'Communities Reached', color: 'text-cyan-600' },
  { value: '200+', label: 'Success Stories', color: 'text-orange-600' },
  { value: '95%', label: 'Job Placement Rate', color: 'text-red-600' }
];

const testimonials = [
  {
    name: 'Sarah Wanjiku',
    role: 'Web Developer Graduate',
    quote: 'Konexio Africa transformed my life. From having no computer skills to becoming a full-stack developer in 6 months. The support and training quality are exceptional.'
  },
  {
    name: 'James Ochieng',
    role: 'Digital Entrepreneur',
    quote: 'The entrepreneurship program gave me the tools to start my own digital marketing agency. Today, I employ 10 people and serve clients across East Africa.'
  },
  {
    name: 'Grace Akinyi',
    role: 'Community Leader',
    quote: 'The mobile training unit visited our village and changed everything. Now our community has a digital center helping hundreds of people access online opportunities.'
  },
  {
    name: 'Peter Mutua',
    role: 'Software Engineer',
    quote: 'The coding bootcamp was intensive but rewarding. I landed a job at a tech startup immediately after graduation. Konexio Africa opens doors to the future.'
  }
];

export function ImpactSection() {
  return (
    <section id="impact" className="py-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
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
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Our Impact & Testimonials
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transforming lives through digital education
            </p>
            <Separator className="w-24 mx-auto mt-8 bg-gradient-to-r from-blue-600 to-cyan-600" />
          </motion.div>
          
          {/* Impact Stats */}
          <motion.div 
            className="grid md:grid-cols-4 gap-8 mb-20"
            variants={containerVariants}
          >
            {impactStats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-lg border border-gray-100 shadow-sm hover:shadow-lg transition-shadow"
                variants={counterVariants}
                whileHover={{ y: -5 }}
              >
                <motion.div 
                  className={`text-5xl font-bold ${stat.color} mb-3`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: index * 0.1 }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Testimonials */}
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={containerVariants}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="bg-white/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <CardHeader>
                    <CardTitle className="text-lg bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                      {testimonial.name}
                    </CardTitle>
                    <CardDescription className="font-medium">{testimonial.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 italic leading-relaxed">
                      "{testimonial.quote}"
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}