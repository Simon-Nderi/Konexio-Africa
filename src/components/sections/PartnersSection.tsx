import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Users, Target, Award } from 'lucide-react';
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

const partnershipBenefits = [
  {
    icon: Users,
    title: 'Community Impact',
    description: 'Reach underserved communities and create lasting positive change through digital inclusion initiatives.',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    icon: Target,
    title: 'Skill Development',
    description: 'Access to proven training methodologies and curriculum that have successfully trained thousands of learners.',
    iconBg: 'bg-cyan-100',
    iconColor: 'text-cyan-600'
  },
  {
    icon: Award,
    title: 'Innovation Hub',
    description: 'Collaborate on cutting-edge educational technologies and innovative approaches to digital transformation.',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600'
  }
];

const partnershipTypes = [
  {
    title: 'Corporate Partners',
    borderColor: 'border-l-blue-500',
    titleColor: 'text-blue-600',
    items: [
      'Employee training and upskilling programs',
      'Corporate social responsibility initiatives',
      'Technology and infrastructure support',
      'Sponsorship of community programs'
    ]
  },
  {
    title: 'Educational Institutions',
    borderColor: 'border-l-cyan-500',
    titleColor: 'text-cyan-600',
    items: [
      'Curriculum development and sharing',
      'Student exchange programs',
      'Research collaboration opportunities',
      'Joint certification programs'
    ]
  },
  {
    title: 'NGOs & Non-Profits',
    borderColor: 'border-l-orange-500',
    titleColor: 'text-orange-600',
    items: [
      'Joint community outreach programs',
      'Resource sharing and coordination',
      'Advocacy and policy development',
      'Impact measurement and reporting'
    ]
  },
  {
    title: 'Government Agencies',
    borderColor: 'border-l-purple-500',
    titleColor: 'text-purple-600',
    items: [
      'Policy implementation support',
      'National digital literacy initiatives',
      'Public-private partnerships',
      'Scalable program deployment'
    ]
  }
];

export function PartnersSection() {
  return (
    <section id="partners" className="py-24 bg-gradient-to-b from-gray-50 to-white">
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
              Our Partners
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Collaborating with leading organizations to amplify our impact
            </p>
            <Separator className="w-24 mx-auto mt-8 bg-gradient-to-r from-blue-600 to-cyan-600" />
          </motion.div>

          {/* Partnership Benefits */}
          <motion.div 
            className="mb-20"
            variants={containerVariants}
          >
            <motion.h3 
              className="text-3xl font-semibold text-center mb-12 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"
              variants={itemVariants}
            >
              Why Partner With Us
            </motion.h3>
            <div className="grid md:grid-cols-3 gap-8">
              {partnershipBenefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="text-center bg-white/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                    <CardHeader>
                      <div className={`w-20 h-20 ${benefit.iconBg} rounded-xl mx-auto mb-6 flex items-center justify-center transform transition-transform duration-300 group-hover:rotate-6`}>
                        <benefit.icon className={`h-10 w-10 ${benefit.iconColor}`} />
                      </div>
                      <CardTitle className="text-xl mb-2">{benefit.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 leading-relaxed">
                        {benefit.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Partnership Types */}
          <motion.div 
            className="mb-20"
            variants={containerVariants}
          >
            <motion.h3 
              className="text-3xl font-semibold text-center mb-12 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"
              variants={itemVariants}
            >
              Partnership Opportunities
            </motion.h3>
            <div className="grid md:grid-cols-2 gap-8">
              {partnershipTypes.map((type, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className={`h-full bg-white/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 border-l-4 ${type.borderColor} group`}>
                    <CardHeader>
                      <CardTitle className={`${type.titleColor} group-hover:scale-105 transition-transform duration-300`}>
                        {type.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-gray-600 space-y-3">
                        {type.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-center space-x-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${type.borderColor.replace('border-l-', 'bg-')}`}></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div 
            className="text-center"
            variants={itemVariants}
          >
            <Card className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 border-0 hover:shadow-xl transition-shadow duration-300">
              <CardContent className="py-12 px-8">
                <h3 className="text-3xl font-semibold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Ready to Partner With Us?
                </h3>
                <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                  Join us in our mission to bridge the digital divide across Africa. Together, we can create lasting impact and empower communities through digital education.
                </p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-lg px-8 py-6"
                  >
                    Become a Partner
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}