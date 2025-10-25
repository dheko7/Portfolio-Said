import { Zap, Palette, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const values = [
  {
    icon: Zap,
    title: 'Rapidez',
    description: 'Entregas ágiles sin comprometer calidad',
  },
  {
    icon: Palette,
    title: 'Diseño limpio',
    description: 'Estética moderna y funcional',
  },
  {
    icon: Users,
    title: 'Comunicación cercana',
    description: 'Contacto directo y transparente',
  },
];

export default function About() {
  const { ref: titleRef, isInView: titleInView } = useScrollAnimation({ threshold: 0.3 });
  const { ref: textRef, isInView: textInView } = useScrollAnimation({ threshold: 0.3 });
  const { ref: valuesRef, isInView: valuesInView } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-6xl font-light text-gray-900 mb-12"
        >
          Sobre mí
        </motion.h2>

        <motion.div
          ref={textRef}
          initial={{ opacity: 0, y: 20 }}
          animate={textInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mb-20"
        >
          <p>
            Me apasiona el diseño claro, la comunicación visual y la tecnología. Busco crear sitios web que no solo se vean bien, sino que comuniquen con intención.
          </p>
          <p>
            Trabajo de forma directa, cuidando los detalles y adaptando cada proyecto al estilo del cliente.
          </p>
        </motion.div>

        <div ref={valuesRef} className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="space-y-4 group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-14 h-14 bg-gray-900 rounded-full flex items-center justify-center cursor-default"
                >
                  <Icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-2xl font-medium text-gray-900">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
