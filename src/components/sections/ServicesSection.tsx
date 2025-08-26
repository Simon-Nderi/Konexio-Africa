import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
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

const services = [
  {
    title: 'Digital Literacy Training',
    description: 'Fundamental computer skills, internet navigation, and digital communication training',
    badge: 'Basic to Advanced',
    borderColor: 'border-l-blue-500',
    titleColor: 'text-blue-600'
  },
  {
    title: 'Coding Bootcamps',
    description: 'Intensive programming courses covering web development, mobile apps, and software engineering',
    badge: '3-6 Months',
    borderColor: 'border-l-cyan-500',
    titleColor: 'text-cyan-600'
  },
  {
    title: 'Entrepreneurship Programs',
    description: 'Business development, digital marketing, and startup incubation support',
    badge: 'Ongoing',
    borderColor: 'border-l-orange-500',
    titleColor: 'text-orange-600'
  },
  {
    title: 'Community Outreach',
    description: 'Mobile training units bringing digital education directly to underserved communities',
    badge: 'Community-Based',
    borderColor: 'border-l-red-500',
    titleColor: 'text-red-600'
  },
  {
    title: 'Corporate Training',
    description: 'Customized digital transformation workshops for businesses and organizations',
    badge: 'B2B Solutions',
    borderColor: 'border-l-purple-500',
    titleColor: 'text-purple-600'
  },
  {
    title: 'Certification Programs',
    description: 'Internationally recognized certificates in various digital skills and technologies',
    badge: 'Certified',
    borderColor: 'border-l-green-500',
    titleColor: 'text-green-600'
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <motion.div 
        className="container mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            variants={itemVariants}
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive digital education and empowerment programs
            </p>
            <Separator className="w-24 mx-auto mt-8 bg-gradient-to-r from-blue-600 to-cyan-600" />
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className={`h-full hover:shadow-xl transition-all duration-300 bg-white/50 backdrop-blur-sm border-l-4 group ${service.borderColor}`}>
                  <CardHeader>
                    <CardTitle className={`${service.titleColor} text-xl group-hover:scale-105 transition-transform duration-300`}>
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <Badge 
                      variant="secondary"
                      className="group-hover:scale-105 transition-transform duration-300"
                    >
                      {service.badge}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}