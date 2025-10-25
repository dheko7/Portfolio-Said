import { Code, Smartphone, Briefcase, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useState } from 'react';

const services = [
  {
    icon: Code,
    title: 'Diseño y desarrollo web personalizado',
  },
  {
    icon: Smartphone,
    title: 'Optimización para móviles',
  },
  {
    icon: Briefcase,
    title: 'Webs para negocios locales y marcas personales',
  },
  {
    icon: TrendingUp,
    title: 'SEO básico y rendimiento optimizado',
  },
];

export default function Services() {
  const { ref: titleRef, isInView: titleInView } = useScrollAnimation({ threshold: 0.3 });
  const { ref: servicesRef, isInView: servicesInView } = useScrollAnimation({ threshold: 0.2 });
  const { ref: closingRef, isInView: closingInView } = useScrollAnimation({ threshold: 0.3 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-6xl font-light text-gray-900 mb-20"
        >
          Servicios
        </motion.h2>

        <div ref={servicesRef} className="space-y-8 mb-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={servicesInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group flex items-center gap-6 py-6 border-b border-gray-200 cursor-default"
              >
                <motion.div
                  animate={{
                    backgroundColor: hoveredIndex === index ? '#111827' : '#F3F4F6',
                    scale: hoveredIndex === index ? 1.1 : 1,
                    rotate: hoveredIndex === index ? 5 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                >
                  <motion.div
                    animate={{
                      color: hoveredIndex === index ? '#FFFFFF' : '#111827',
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="w-6 h-6" />
                  </motion.div>
                </motion.div>
                <motion.h3
                  animate={{
                    x: hoveredIndex === index ? 10 : 0,
                    color: hoveredIndex === index ? '#4B5563' : '#111827',
                  }}
                  transition={{ duration: 0.3 }}
                  className="text-xl md:text-2xl font-light"
                >
                  {service.title}
                </motion.h3>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          ref={closingRef}
          initial={{ opacity: 0, y: 20 }}
          animate={closingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl md:text-3xl font-light text-gray-900 text-center"
        >
          Diseños que inspiran. <span className="font-medium">Resultados que destacan.</span>
        </motion.p>
      </div>
    </section>
  );
}
