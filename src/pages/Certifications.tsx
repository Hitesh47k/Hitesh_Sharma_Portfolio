import { motion, AnimatePresence } from 'motion/react';
import { Calendar, ExternalLink, X, Loader2, Download, MapPin, Tag, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Move } from 'lucide-react';
import React, { useState, useEffect } from 'react';

const certifications = [
    {
      title: 'Junior Database Administrator (Jr. DBA)',
      issuer: 'Superwave Communication & Infrasolution Limited',
      duration: 'September 2025 – August 2026',
      location: 'Sector 69, Gurugram, Haryana',
      category: 'Database Administration',
      icon: '🗄️',
      fileUrl: '/certificates/jr-dba.jpg', // Example placeholder path
      type: 'image'
    },
    {
      title: 'Python Full Stack Internship',
      issuer: 'Softpro India Pvt. Ltd.',
      duration: 'March 2025 – August 2025',
      location: 'Sector 63, Noida, Uttar Pradesh',
      category: 'Python Full Stack Development',
      icon: '🐍',
      fileUrl: '/certificates/python-internship.jpg',
      type: 'image'
    },
    {
      title: 'Frontend Development',
      issuer: 'Divine Coding Classes',
      duration: 'July 2024 – December 2024',
      location: 'Bulandshahr, Uttar Pradesh',
      category: 'Frontend Web Development',
      icon: '⚛️',
      fileUrl: '/certificates/frontend.jpg',
      type: 'image'
    },
    {
      title: 'Core Java',
      issuer: 'Divine Coding Classes',
      duration: 'January 2024 – June 2024',
      location: 'Bulandshahr, Uttar Pradesh',
      category: 'Java Programming',
      icon: '☕',
      fileUrl: '/certificates/java.jpg',
      type: 'image'
    },
    {
      title: 'C Programming',
      issuer: 'Alpine Computer Academy',
      duration: 'July 2023 – December 2023',
      location: 'Bulandshahr, Uttar Pradesh',
      category: 'Programming Fundamentals',
      icon: '💻',
      fileUrl: '/certificates/c-programming.jpg',
      type: 'image'
    }
  ];

export default function Certifications() {
  const [selectedCertIndex, setSelectedCertIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const selectedCert = selectedCertIndex !== null ? certifications[selectedCertIndex] : null;
  const [isLoadingImage, setIsLoadingImage] = useState(true);
  const [imageError, setImageError] = useState(false);

  
  // Reset zoom when changing certificates
  useEffect(() => {
    setZoom(1);
  }, [selectedCertIndex]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedCertIndex === null) return;
      if (e.key === 'Escape') setSelectedCertIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCertIndex]);

  const handlePrev = () => {
    if (selectedCertIndex !== null && selectedCertIndex > 0) {
      setSelectedCertIndex(selectedCertIndex - 1);
      setIsLoadingImage(true);
      setImageError(false);
    }
  };

  const handleNext = () => {
    if (selectedCertIndex !== null && selectedCertIndex < certifications.length - 1) {
      setSelectedCertIndex(selectedCertIndex + 1);
      setIsLoadingImage(true);
      setImageError(false);
    }
  };

  const downloadCert = (cert: any) => {
    const filename = cert.title.replace(/[^a-zA-Z0-9]/g, '-') + '-Hitesh-Sharma.jpg';
    fetch(cert.fileUrl)
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      })
      .catch(() => {
        const a = document.createElement('a');
        a.href = cert.fileUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      });
  };

  const handleAction = (e: React.MouseEvent, cert: any, action: 'view' | 'download', idx: number) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (action === 'download') {
      downloadCert(cert);
      return;
    }

    setIsLoadingImage(true);
    setImageError(false);
    setSelectedCertIndex(idx);
  };


  

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold display-font mb-4">Professional <span className="text-secondary">Certifications</span></h1>
        <p className="text-text-main/60 max-w-2xl mx-auto">Continuous learning and skill validation through recognized certifications.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {certifications.map((cert, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="glass-panel rounded-3xl p-6 group hover:-translate-y-2 hover:shadow-xl hover:shadow-secondary/20 transition-all flex flex-col h-full relative overflow-hidden cursor-pointer card-hover"
            onClick={(e) => handleAction(e, cert, 'view', idx)}
          >
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-secondary/10 rounded-full blur-2xl group-hover:bg-secondary/20 transition-colors"></div>
            
            <div className="flex justify-between items-start mb-4 z-10">
              <div className="text-4xl">{cert.icon}</div>
              <span className="flex items-center gap-1 text-xs text-secondary font-medium bg-secondary/10 px-2.5 py-1 rounded-lg border border-secondary/20">
                <Tag className="w-3 h-3" /> {cert.category}
              </span>
            </div>
            
            <h3 className="font-bold text-xl mb-2 leading-tight display-font z-10 group-hover:text-secondary transition-colors">{cert.title}</h3>
            <p className="text-text-main/90 font-semibold mb-4 z-10">{cert.issuer}</p>
            
            <div className="space-y-2 mb-6 z-10 text-sm text-text-main/70">
              <div className="flex items-start gap-2">
                <Calendar className="w-4 h-4 shrink-0 mt-0.5 opacity-70" />
                <span>{cert.duration}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 opacity-70" />
                <span>{cert.location}</span>
              </div>
            </div>
            
            <div className="mt-auto pt-4 flex items-center gap-3 border-t border-glass-border z-10">
              <button 
                onClick={(e) => handleAction(e, cert, 'view', idx)}
                className="flex-1 flex items-center justify-center gap-2 bg-secondary/10 hover:bg-secondary text-secondary hover:text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors" 
              >
                <ExternalLink className="w-4 h-4" /> View
              </button>
              <button 
                onClick={(e) => handleAction(e, cert, 'download', idx)}
                className="flex items-center justify-center bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-text-main/80 hover:text-text-main px-4 py-2.5 rounded-xl text-sm font-medium transition-colors border border-glass-border btn-animate" 
                aria-label="Download Certificate"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

            <AnimatePresence>
        {selectedCert !== null && selectedCertIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8"
            onClick={() => setSelectedCertIndex(null)}
          >
            {/* Top Bar with Controls */}
            <div 
              className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-[110] bg-gradient-to-b from-black/80 to-transparent"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-white">
                <h3 className="font-bold text-lg md:text-xl display-font truncate max-w-[200px] md:max-w-[400px]">
                  {selectedCert.title}
                </h3>
                <p className="text-white/60 text-sm">{selectedCertIndex + 1} of {certifications.length}</p>
              </div>

              <div className="flex items-center gap-2 md:gap-4">
                <div className="hidden md:flex items-center gap-2 bg-white/10 rounded-xl p-1 backdrop-blur-sm border border-white/10">
                  <button 
                    onClick={() => setZoom(z => Math.max(0.5, z - 0.25))}
                    className="p-2 hover:bg-white/20 rounded-lg text-white transition-colors disabled:opacity-30"
                    disabled={zoom <= 0.5}
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-5 h-5" />
                  </button>
                  <span className="text-white text-sm font-medium w-12 text-center">{Math.round(zoom * 100)}%</span>
                  <button 
                    onClick={() => setZoom(z => Math.min(3, z + 0.25))}
                    className="p-2 hover:bg-white/20 rounded-lg text-white transition-colors disabled:opacity-30"
                    disabled={zoom >= 3}
                    title="Zoom In"
                  >
                    <ZoomIn className="w-5 h-5" />
                  </button>
                </div>
                
                <button
                  onClick={() => downloadCert(selectedCert)}
                  className="hidden md:flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/90 text-white rounded-xl text-sm font-medium transition-colors shadow-lg"
                >
                  <Download className="w-4 h-4" /> Download
                </button>
                
                {/* Mobile download icon */}
                <button
                  onClick={() => downloadCert(selectedCert)}
                  className="md:hidden p-2.5 bg-secondary hover:bg-secondary/90 text-white rounded-xl transition-colors shadow-lg"
                >
                  <Download className="w-5 h-5" />
                </button>

                <button 
                  onClick={() => setSelectedCertIndex(null)}
                  className="p-2.5 rounded-xl hover:bg-white/20 bg-white/10 text-white transition-colors border border-white/10"
                  aria-label="Close"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={(e) => { e.stopPropagation(); handlePrev(); }}
              disabled={selectedCertIndex === 0}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 transition-all z-[110] disabled:opacity-30 disabled:hover:bg-white/10"
              aria-label="Previous Certificate"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
              disabled={selectedCertIndex === certifications.length - 1}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 transition-all z-[110] disabled:opacity-30 disabled:hover:bg-white/10"
              aria-label="Next Certificate"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Image Container */}
            <div 
              className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden z-[105]"
              onClick={(e) => e.stopPropagation()}
            >
              {isLoadingImage && !imageError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white/50">
                  <Loader2 className="w-10 h-10 animate-spin text-secondary" />
                  <p className="font-medium">Loading high-quality certificate...</p>
                </div>
              )}
              {imageError ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white/50 p-8 text-center bg-black/40 rounded-3xl m-4 max-w-lg mx-auto h-fit my-auto border border-white/10">
                  <div className="w-16 h-16 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center mb-2">
                    <X className="w-8 h-8" />
                  </div>
                  <p className="font-bold text-xl text-white">Certificate Not Found</p>
                  <p className="text-sm">The certificate file could not be loaded. Please try again later or contact support.</p>
                </div>
              ) : (
                <motion.div
                  drag={zoom > 1}
                  dragConstraints={{ top: -500, left: -500, right: 500, bottom: 500 }}
                  onDragStart={() => setIsDragging(true)}
                  onDragEnd={() => setIsDragging(false)}
                  className={`w-full h-full flex items-center justify-center ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
                  animate={{ scale: zoom }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <img 
                    src={selectedCert.fileUrl} 
                    alt={selectedCert.title} 
                    className={`max-w-full max-h-full w-auto h-auto object-contain drop-shadow-2xl transition-opacity duration-500 ${isLoadingImage ? 'opacity-0 scale-95' : 'opacity-100 scale-100'} ${isDragging ? 'pointer-events-none' : ''}`}
                    onLoad={() => setIsLoadingImage(false)}
                    onError={() => {
                      setIsLoadingImage(false);
                      setImageError(true);
                    }}
                    draggable="false"
                  />
                </motion.div>
              )}
              
              {zoom > 1 && !isLoadingImage && !imageError && (
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/60 text-white/80 px-4 py-2 rounded-full backdrop-blur-md border border-white/10 pointer-events-none text-sm">
                  <Move className="w-4 h-4" /> You can drag to pan around
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
