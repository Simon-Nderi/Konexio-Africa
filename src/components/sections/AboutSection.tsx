import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Target, Lightbulb, Users, Award, ChevronRight } from 'lucide-react';
import { motion } from "framer-motion";
import { Separator } from "../ui/separator";

const features = [
  {
    icon: Users,
    title: 'Community Focus',
    description: 'Building stronger communities through digital inclusion',
    gradient: 'from-blue-500 to-blue-700'
  },
  {
    icon: Target,
    title: 'Skill Development',
    description: 'Comprehensive training programs for digital literacy',
    gradient: 'from-cyan-500 to-cyan-700'
  },
  {
    icon: Award,
    title: 'Innovation',
    description: 'Fostering entrepreneurship and technological advancement',
    gradient: 'from-orange-500 to-orange-700'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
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

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div 
            className="text-center mb-20"
            variants={itemVariants}
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Who is Konexio Africa
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Bridging the digital divide through education and technology
            </p>
            <Separator className="w-24 mx-auto mt-8 bg-gradient-to-r from-blue-600 to-cyan-600" />
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-2 gap-12 items-stretch mb-20"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 bg-gradient-to-br from-blue-50 to-white">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl space-x-3">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                    <span>Our Mission</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 leading-relaxed space-y-4">
                  <p>
                    Konexio Africa tackles digital exclusion through comprehensive training programs, 
                    community outreach, and partnerships. We provide:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <ChevronRight className="h-4 w-4 text-blue-600 mr-2" />
                      Digital literacy and coding bootcamps
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="h-4 w-4 text-blue-600 mr-2" />
                      Entrepreneurship support programs
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="h-4 w-4 text-blue-600 mr-2" />
                      Mobile training units across communities
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 bg-gradient-to-br from-cyan-50 to-white">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl space-x-3">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-600 to-cyan-700">
                      <Lightbulb className="h-6 w-6 text-white" />
                    </div>
                    <span>Our Vision</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 leading-relaxed space-y-4">
                  <p>
                    To be the leading organization in digital transformation across Africa, creating 
                    pathways for inclusive growth and innovation.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <ChevronRight className="h-4 w-4 text-cyan-600 mr-2" />
                      Universal access to digital skills
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="h-4 w-4 text-cyan-600 mr-2" />
                      Empowered digital communities
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="h-4 w-4 text-cyan-600 mr-2" />
                      Sustainable technological growth
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
              >
                <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 bg-white hover:-translate-y-1">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} 
                    flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition-transform duration-300`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}