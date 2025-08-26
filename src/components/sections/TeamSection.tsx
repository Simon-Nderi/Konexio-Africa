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

const teamMembers = {
  product: [
    {
      name: 'Adora',
      image: '/team/member1.jpg',
      country: '🇰🇪'
    },
    {
      name: 'Kuchma',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇺🇦'
    },
    {
      name: 'Fidel',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇰🇪'
    }
  ],
  operations: [
    {
      name: 'Bridgette',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇺🇸'
    },
    {
      name: 'Cynderella',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇰🇪'
    },
    {
      name: 'Simon',
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇰🇪'
    },
    {
      name: 'Cecile',
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇫🇷'
    }
  ],
  development: [
    {
      name: 'Josephine',
      image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇰🇪'
    },
    {
      name: 'Seth',
      image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇰🇪'
    },
    {
      name: 'Valarie',
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇰🇪'
    },
    {
      name: 'Belise',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇰🇪'
    }
  ],
  direction: [
    {
      name: 'Anita',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇰🇪'
    },
    {
      name: 'Fabien',
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      country: '🇫🇷'
    }
  ]
};

const boardMembers = [
  {
    name: 'Jean Guo',
    title: 'Chairperson, Konexio',
    subtitle: 'Harvard, Stanford',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇺🇸'
  },
  {
    name: 'Fabien de Castilla',
    title: 'Director, Konexio Africa',
    subtitle: 'Sciences Po, Dauphine',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇫🇷'
  },
  {
    name: 'Vincent Odhiambo',
    title: 'East Africa Director, Ashoka',
    subtitle: 'Kellogg Uni, US International University',
    image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇰🇪'
  },
  {
    name: 'Peggy Mativo',
    title: 'Consultant, BCG',
    subtitle: 'Harvard',
    image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇰🇪'
  },
  {
    name: 'Keni Kariuki',
    title: 'Co-founder, Impact Hub',
    subtitle: 'Kellogg Northwestern GOJO London',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇰🇪'
  },
  {
    name: 'Dennis Onyango',
    title: 'Investment Manager, I&P',
    subtitle: 'US International University',
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇰🇪'
  },
  {
    name: 'Tom Cummings',
    title: 'Chair, B Lab Europe',
    subtitle: 'Digital Social Innovation Businesses (NL)',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇳🇱'
  },
  {
    name: 'Maria Luisa Ferreira',
    title: 'Economic Advisor, EIB',
    subtitle: 'Insead, Stanford, Insead',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇮🇳'
  },
  {
    name: 'Ravi Srinivasan',
    title: 'Consultant',
    subtitle: 'Stanford, Princeton',
    image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇮🇳'
  },
  {
    name: 'Tracy Young',
    title: 'Director, Ernestnet - Vodlee',
    subtitle: 'Stanford, Columbia',
    image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇺🇸'
  },
  {
    name: 'Allegra Chan Harrisson',
    title: 'Student, LSE, ex-Konexio',
    subtitle: 'University of California',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇬🇧'
  },
  {
    name: 'Jean-Christophe Vidal',
    title: 'CEO, Konexio',
    subtitle: 'ESCP, Sciences Po',
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    country: '🇫🇷'
  }
];

const teamCategories = [
  { key: 'product', label: 'Product', color: 'bg-cyan-500', textColor: 'text-white' },
  { key: 'operations', label: 'Operations', color: 'bg-orange-500', textColor: 'text-white' },
  { key: 'development', label: 'Development', color: 'bg-pink-500', textColor: 'text-white' },
  { key: 'direction', label: 'Direction', color: 'bg-purple-600', textColor: 'text-white' }
];

export function TeamSection() {
  return (
    <section id="team" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <motion.div 
        className="container mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            variants={itemVariants}
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Meet our team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Working together to drive digital transformation
            </p>
            <Separator className="w-24 mx-auto mt-8 bg-gradient-to-r from-blue-600 to-cyan-600" />
          </motion.div>
          
          {/* Team Categories with Members */}
          <motion.div 
            className="mb-16"
            variants={containerVariants}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              {teamCategories.map((category) => (
                <motion.div 
                  key={category.key} 
                  className="text-center group"
                  variants={itemVariants}
                >
                  <Badge 
                    className={`${category.color} ${category.textColor} text-sm font-semibold px-6 py-2.5 mb-6 transition-transform duration-300 group-hover:scale-110`}
                  >
                    {category.label}
                  </Badge>
                  <div className="flex flex-wrap justify-center gap-4">
                    {teamMembers[category.key as keyof typeof teamMembers].map((member, index) => (
                      <motion.div 
                        key={index} 
                        className="text-center"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <div className="relative">
                          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-lg transition-transform duration-300 group-hover:scale-105">
                            <img
                              src={member.image}
                              alt={member.name}
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                            />
                          </div>
                          <span className="absolute -bottom-1 -right-1 text-base bg-white rounded-full px-1 shadow-sm">
                            {member.country}
                          </span>
                        </div>
                        <p className="text-sm font-medium mt-3 text-gray-700 group-hover:text-blue-600 transition-colors">
                          {member.name}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Board Section */}
          <motion.div 
            className="relative"
            variants={containerVariants}
          >
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-r-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl transform -rotate-90 whitespace-nowrap tracking-wider">
                Board
              </span>
            </div>
            
            <div className="ml-16">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {boardMembers.map((member, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Card className="text-center bg-white/50 backdrop-blur-sm border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:bg-white group">
                      <CardHeader className="pb-2">
                        <div className="relative mx-auto mb-3">
                          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg mx-auto transition-transform duration-300 group-hover:scale-105">
                            <img
                              src={member.image}
                              alt={member.name}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                          <span className="absolute -bottom-1 -right-1 text-base bg-white rounded-full px-1.5 shadow-sm">
                            {member.country}
                          </span>
                        </div>
                        <CardTitle className="text-base font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-1">
                          {member.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-sm font-medium text-gray-800 mb-1">
                          {member.title}
                        </p>
                        <p className="text-xs text-gray-600 leading-tight">
                          {member.subtitle}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div 
            className="mt-8 text-right"
            variants={itemVariants}
          >
            <p className="text-sm text-gray-500">
              + 3 interns: Kamakshi, Tony, Laal
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}