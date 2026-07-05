import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Star, BookOpen, ChevronLeft, ChevronRight, X, ZoomIn, Award, Database, ExternalLink } from 'lucide-react';
import React, { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const awardsGallery = [
  { id: 1, url: '/team.jpeg', alt: 'Award Ceremony 1' },
  { id: 2, url: '/office.jpeg', alt: 'Prize Distribution' },
  { id: 3, url: '/office_one.jpeg', alt: 'Seminar Presentation' },
  { id: 4, url: '/award-one.jpeg', alt: 'Achievement Certificate' },
  { id: 5, url: '/Hitesh-award.jfif', alt: 'Competition Event' },
  {id:6,url: '/Hitesh_news.jfif', alt:'profile'},
];

export default function Achievements() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onInit = useCallback((emblaApi: any) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi: any) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on('reInit', onInit).on('reInit', onSelect).on('select', onSelect);
  }, [emblaApi, onInit, onSelect]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  const lightboxPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? awardsGallery.length - 1 : prev - 1));
  };

  const lightboxNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === awardsGallery.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev === 0 ? awardsGallery.length - 1 : prev - 1));
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev === awardsGallery.length - 1 ? 0 : prev + 1));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  const achievements = [
    {
      title: 'Solved Top 50 SQL Questions on LeetCode',
      organization: 'LeetCode',
      description: <>Successfully solved the <strong className="text-text-main font-bold">Top 50 SQL Interview Questions</strong> on LeetCode, covering fundamental to advanced SQL concepts including joins, subqueries, aggregate functions, window functions, common table expressions (CTEs), ranking, grouping, filtering, optimization, and real-world database query scenarios to strengthen problem-solving and database development skills.</>,
      icon: <Database className="w-8 h-8 text-blue-400" />,
      color: 'from-blue-400/20 to-cyan-500/5',
      year: '2026',
      category: 'Database & SQL',
      skills: ['SQL', 'MySQL', 'PostgreSQL', 'Database Design', 'Query Optimization', 'Window Functions', 'CTEs', 'Data Analysis'],
      link: 'https://leetcode.com'
    },
    {
      title: 'MCA Academic Excellence Award',
      organization: 'HIMT Group of Institutions',
      description: 'Awarded for exceptional academic performance and securing top grades during the MCA program.',
      icon: <Trophy className="w-8 h-8 text-yellow-400" />,
      color: 'from-yellow-400/20 to-orange-500/5'
    },
    {
      title: 'Research Paper Publication',
      organization: 'International Journal of AI Research',
      description: 'Published a peer-reviewed paper on optimizing neural networks for edge devices.',
      icon: <BookOpen className="w-8 h-8 text-blue-400" />,
      color: 'from-blue-400/20 to-cyan-500/5'
    },
    {
      title: 'Most Disciplined Student Award',
      organization: 'Sunrise Global School - Class 12th Academic Session',
      description: <>Received the <strong className="text-text-main font-bold">Most Disciplined Student Award</strong> in Class 12th in recognition of exemplary discipline, punctuality, leadership qualities, positive attitude, and consistent academic conduct throughout the academic session.</>,
      icon: <Award className="w-8 h-8 text-emerald-400" />,
      color: 'from-emerald-400/20 to-green-500/5',
      year: '2020',
      category: 'Academic Achievement'
    },
    {
      title: 'Open Source Contributor',
      organization: 'GitHub',
      description: 'Consistently contributed to popular open-source Python libraries, recognized by maintainers.',
      icon: <Star className="w-8 h-8 text-purple-400" />,
      color: 'from-purple-400/20 to-pink-500/5'
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold display-font mb-4">Milestones & <span className="text-yellow-400">Achievements</span></h1>
        <p className="text-text-main/60 max-w-2xl mx-auto">Awards, publications, and key milestones in my academic and professional journey.</p>
      </motion.div>

      {/* Awards & Achievement Gallery */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold display-font flex items-center gap-2 mb-2">
              <Trophy className="w-6 h-6 text-yellow-400" />
              Awards & Achievement Gallery
            </h2>
            <p className="text-text-main/60 text-sm">A visual showcase of awards, certificates, and important milestones.</p>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={scrollPrev}
              className="p-2 rounded-full bg-black/5 dark:bg-white/5 border border-glass-border hover:bg-black/10 dark:hover:bg-white/10 text-text-main/70 hover:text-text-main transition-colors card-hover"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={scrollNext}
              className="p-2 rounded-full bg-black/5 dark:bg-white/5 border border-glass-border hover:bg-black/10 dark:hover:bg-white/10 text-text-main/70 hover:text-text-main transition-colors card-hover"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative glass-panel p-4 sm:p-6 rounded-3xl card-hover">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4 touch-pan-y">
              {awardsGallery.map((image, index) => (
                <div 
                  key={image.id} 
                  className="pl-4 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0"
                >
                  <div 
                    className="relative group rounded-2xl overflow-hidden aspect-[4/3] bg-black/20 cursor-pointer"
                    onClick={() => openLightbox(index)}
                  >
                    <img 
                      src={image.url} 
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="bg-black/10 dark:bg-white/10 backdrop-blur-md p-3 rounded-full text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <ZoomIn className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Pagination Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === selectedIndex ? 'w-6 bg-yellow-400' : 'bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Achievement Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {achievements.map((achieve, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel rounded-3xl p-8 relative overflow-hidden group hover:shadow-2xl transition-all card-hover"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${achieve.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
            
            <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start">
              <div className="p-4 bg-black/5 dark:bg-white/5 rounded-2xl border border-glass-border backdrop-blur-md shadow-inner shrink-0 group-hover:scale-110 transition-transform duration-300">
                {achieve.icon}
              </div>
              
              <div>
                {achieve.category && (
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-black/10 dark:bg-white/10 text-[10px] font-bold tracking-wider uppercase mb-2 border border-white/5">
                    {achieve.category}
                  </span>
                )}
                <h3 className="text-xl font-bold mb-2 display-font group-hover:text-text-main transition-colors">{achieve.title}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <div className="text-sm font-semibold text-text-main/60 uppercase tracking-wider">
                    {achieve.organization}
                  </div>
                  {achieve.year && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-text-main/30"></span>
                      <span className="text-sm font-bold text-text-main/50">{achieve.year}</span>
                    </>
                  )}
                </div>
                <p className="text-text-main/70 leading-relaxed text-sm">
                  {achieve.description}
                </p>
                {achieve.skills && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {achieve.skills.map((skill, i) => (
                      <span key={i} className="text-xs font-medium text-text-main/70 bg-black/5 dark:bg-white/5 border border-glass-border px-2 py-1 rounded-md">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
                {achieve.link && (
                  <div className="mt-4 pt-4 border-t border-glass-border">
                    <a 
                      href={achieve.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-text-main/70 hover:text-text-main transition-colors"
                    >
                      View Achievement <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={closeLightbox}
          >
            <button 
              className="absolute top-4 right-4 md:top-8 md:right-8 p-3 rounded-full bg-black/10 dark:bg-white/10 hover:bg-white/20 text-white transition-colors z-50"
              onClick={closeLightbox}
            >
              <X className="w-6 h-6" />
            </button>
            
            <button 
              className="absolute left-4 md:left-8 p-3 rounded-full bg-black/10 dark:bg-white/10 hover:bg-white/20 text-white transition-colors z-50 hidden sm:block"
              onClick={lightboxPrev}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center"
              onClick={e => e.stopPropagation()}
            >
              <img 
                src={awardsGallery[lightboxIndex].url} 
                alt={awardsGallery[lightboxIndex].alt}
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
              <div className="absolute bottom-4 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-white/80 text-sm font-medium">
                {lightboxIndex + 1} / {awardsGallery.length}
              </div>
            </motion.div>
            
            <button 
              className="absolute right-4 md:right-8 p-3 rounded-full bg-black/10 dark:bg-white/10 hover:bg-white/20 text-white transition-colors z-50 hidden sm:block"
              onClick={lightboxNext}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            {/* Mobile Swipe Navigation hint */}
            <div className="absolute bottom-12 flex justify-between w-full px-8 sm:hidden pointer-events-none">
              <button 
                className="p-3 rounded-full bg-black/10 dark:bg-white/10 hover:bg-white/20 text-white transition-colors pointer-events-auto"
                onClick={lightboxPrev}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                className="p-3 rounded-full bg-black/10 dark:bg-white/10 hover:bg-white/20 text-white transition-colors pointer-events-auto"
                onClick={lightboxNext}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
