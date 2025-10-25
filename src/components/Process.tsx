import { MessageCircle, Palette, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  {
    icon: MessageCircle,
    title: 'Idea y conversación inicial',
    description: 'Hablamos de tu visión, objetivos y necesidades específicas del proyecto.',
  },
  {
    icon: Palette,
    title: 'Diseño y desarrollo',
    description: 'Creo una solución personalizada que refleje tu identidad y conecte con tu audiencia.',
  },
  {
    icon: Rocket,
    title: 'Entrega optimizada y soporte',
    description: 'Lanzo tu proyecto con rendimiento optimizado y te acompaño después de la entrega.',
  },
];

export default function Process() {
  const { ref: titleRef, isInView: titleInView } = useScrollAnimation({ threshold: 0.3 });
  const { ref: descRef, isInView: descInView } = useScrollAnimation({ threshold: 0.3 });
  const { ref: stepsRef, isInView: stepsInView } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-6xl font-light text-gray-900 mb-8"
        >
          Cómo trabajo
        </motion.h2>

        <motion.p
          ref={descRef}
          initial={{ opacity: 0, y: 20 }}
          animate={descInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mb-20"
        >
          Trabajo de forma simple y eficiente. Me gusta mantener una comunicación directa y centrarme en los resultados.
        </motion.p>

        <div ref={stepsRef} className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={stepsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="relative group"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={stepsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.2 + 0.3,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="absolute -top-6 left-0 text-8xl font-light text-gray-200 select-none"
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.div>

                <div className="relative pt-12 space-y-4">
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="w-14 h-14 bg-gray-900 rounded-full flex items-center justify-center cursor-default"
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </motion.div>

                  <h3 className="text-2xl font-medium text-gray-900">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
