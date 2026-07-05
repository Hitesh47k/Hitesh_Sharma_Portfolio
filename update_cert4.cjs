const fs = require('fs');

let content = fs.readFileSync('src/pages/Certifications.tsx', 'utf8');

const newModal = `      <AnimatePresence>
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
                  className={\`w-full h-full flex items-center justify-center \${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''}\`}
                  animate={{ scale: zoom }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <img 
                    src={selectedCert.fileUrl} 
                    alt={selectedCert.title} 
                    className={\`max-w-full max-h-full w-auto h-auto object-contain drop-shadow-2xl transition-opacity duration-500 \${isLoadingImage ? 'opacity-0 scale-95' : 'opacity-100 scale-100'} \${isDragging ? 'pointer-events-none' : ''}\`}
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
}`;

content = content.replace(/<AnimatePresence>.*<\/AnimatePresence>.*<\/div>.*?\);/s, newModal);

fs.writeFileSync('src/pages/Certifications.tsx', content);
