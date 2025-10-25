import { ExternalLink } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const projects = [
  {
    title: 'DarKabira',
    description: 'Sitio web de marca de bebidas tropicales premium. Diseño fresco, colores vivos y estética moderna.',
    url: 'https://darkabira-c5cf-m0vynhg6f-dheko7s-projects.vercel.app/',
    image: 'https://images.pexels.com/photos/1337824/pexels-photo-1337824.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    title: 'NeuraStyle',
    description: 'Plataforma digital profesional para negocios. Interfaz limpia, organizada y moderna.',
    url: 'https://neurastyle.vercel.app/',
    image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    title: 'Sabor & Alma',
    description: 'Web elegante para restaurante contemporáneo. Diseño cálido con sistema de reservas y menú digital.',
    url: 'https://react-typescript-vite-app.vercel.app/',
    image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7.5deg', '-7.5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7.5deg', '7.5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const { ref: animRef, isInView } = useScrollAnimation({ threshold: 0.2 });

  return (
    <motion.div
      ref={animRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="overflow-hidden rounded-2xl mb-8 bg-gray-100 relative"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-gray-900/0 via-gray-900/0 to-gray-900/20 z-10"
            animate={{
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-[400px] md:h-[500px] object-cover"
            style={{ transformStyle: 'preserve-3d', transform: 'translateZ(20px)' }}
            animate={{
              scale: isHovered ? 1.08 : 1,
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>

        <div className="flex items-start justify-between gap-6">
          <div className="flex-1">
            <motion.h3
              className="text-3xl font-medium text-gray-900 mb-3"
              animate={{
                x: isHovered ? 5 : 0,
                color: isHovered ? '#4B5563' : '#111827',
              }}
              transition={{ duration: 0.3 }}
            >
              {project.title}
            </motion.h3>
            <motion.p
              className="text-lg text-gray-600 leading-relaxed max-w-2xl"
              animate={{
                x: isHovered ? 5 : 0,
              }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              {project.description}
            </motion.p>
          </div>

          <motion.div
            className="flex-shrink-0 w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center cursor-pointer"
            animate={{
              scale: isHovered ? 1.1 : 1,
              rotate: isHovered ? 45 : 0,
              backgroundColor: isHovered ? '#374151' : '#111827',
            }}
            transition={{ duration: 0.3 }}
          >
            <ExternalLink className="w-5 h-5 text-white" />
          </motion.div>
        </div>
      </a>
    </motion.div>
  );
}

export default function Portfolio() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="portfolio" className="py-32 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-6xl font-light text-gray-900 mb-20"
        >
          Proyectos seleccionados
        </motion.h2>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
