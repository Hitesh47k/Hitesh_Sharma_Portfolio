import { motion, HTMLMotionProps } from 'motion/react';
import { fadeUpVariant, scaleInVariant, fadeLeftVariant, fadeRightVariant } from '../utils/animations';

interface AnimatedSectionProps extends HTMLMotionProps<"section"> {
  animation?: 'fadeUp' | 'scaleIn' | 'fadeLeft' | 'fadeRight';
  delay?: number;
}

export default function AnimatedSection({ 
  children, 
  animation = 'fadeUp', 
  className,
  delay = 0,
  ...props 
}: AnimatedSectionProps) {
  
  const variants = {
    fadeUp: fadeUpVariant,
    scaleIn: scaleInVariant,
    fadeLeft: fadeLeftVariant,
    fadeRight: fadeRightVariant,
  };

  const selectedVariant: any = variants[animation];
  if (delay > 0) {
    selectedVariant.visible = {
      ...selectedVariant.visible,
      transition: { ...selectedVariant.visible.transition, delay }
    }
  }

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={selectedVariant}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
}
