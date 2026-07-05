const fs = require('fs');

const content = `import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, ExternalLink, Calendar, Download, Award, ShieldCheck, Tag, FileText, User } from 'lucide-react';

export default function ResearchPaper() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const researchPapers = [
    {
      id: 'ijfmr-2025',
      title: 'AI Techniques for Spam Email Detection',
      authors: ['Hitesh Sharma'],
      journal: 'International Journal For Multidisciplinary Research (IJFMR)',
      year: 2025,
      abstract: 'The research focuses on the use of Artificial Intelligence and Machine Learning techniques for identifying and filtering spam emails, improving email security, enhancing classification accuracy, and reducing unwanted communications through intelligent detection methods.',
      keywords: ['Artificial Intelligence', 'Machine Learning', 'Spam Detection', 'Cybersecurity', 'Email Security'],
      researchArea: 'Artificial Intelligence & Cybersecurity',
      status: 'Published',
      pdfUrl: '/research_paper.pdf',
      publicationUrl: 'https://www.ijfmr.com/papers/2025/3/46377.pdf'
    }
  ];

  const handleDownload = (e: React.MouseEvent, paper: any) => {
    e.preventDefault();
    setDownloadingId(paper.id);
    
    fetch(paper.pdfUrl)
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'research_paper.pdf';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        setDownloadingId(null);
      })
      .catch((err) => {
        console.error('Download failed', err);
        // Fallback for download
        const a = document.createElement('a');
        a.href = paper.pdfUrl;
        a.download = 'research_paper.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setDownloadingId(null);
      });
  };

  const handleViewCertificate = (e: React.MouseEvent, paper: any) => {
    e.preventDefault();
    window.open(paper.pdfUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 pb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 transform rotate-3 btn-animate">
          <BookOpen className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold display-font mb-4">
          Research <span className="text-primary">Papers</span>
        </h1>
        <p className="text-text-main/60 max-w-2xl mx-auto text-lg">
          Advancing the field of technology through academic research and practical applications.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-8">
        {researchPapers.map((paper, idx) => (
          <motion.div
            key={paper.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden group card-hover"
          >
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-transform duration-500 group-hover:scale-110"></div>
            
            <div className="relative z-10 flex flex-col lg:flex-row gap-8">
              {/* Left Column: Details */}
              <div className="flex-1 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> {paper.status}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-text-main/60 bg-black/5 dark:bg-white/5 px-4 py-1.5 rounded-full border border-glass-border">
                    <Calendar className="w-3.5 h-3.5" /> {paper.year}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-secondary font-medium bg-secondary/10 px-4 py-1.5 rounded-full border border-secondary/20">
                    <Tag className="w-3.5 h-3.5" /> {paper.researchArea}
                  </span>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold display-font leading-tight group-hover:text-primary transition-colors">
                  {paper.title}
                </h2>
                
                <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-text-main/80">
                  <div className="flex items-center gap-2 bg-black/5 dark:bg-white/5 px-4 py-2 rounded-xl border border-glass-border">
                    <User className="w-4 h-4 text-primary" />
                    <span>{paper.authors.join(', ')}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/5 dark:bg-white/5 px-4 py-2 rounded-xl border border-glass-border">
                    <Award className="w-4 h-4 text-accent" />
                    <span>{paper.journal}</span>
                  </div>
                </div>

                <div className="bg-black/5 dark:bg-white/5 border border-glass-border rounded-2xl p-5 relative">
                  <p className="text-text-main/70 leading-relaxed text-sm italic">
                    "{paper.abstract}"
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {paper.keywords.map((keyword, kidx) => (
                    <span key={kidx} className="text-xs text-text-main/50 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-lg border border-glass-border">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Actions */}
              <div className="lg:w-64 flex flex-col gap-3 justify-center border-t lg:border-t-0 lg:border-l border-glass-border pt-6 lg:pt-0 lg:pl-8">
                <button
                  onClick={(e) => handleDownload(e, paper)}
                  disabled={downloadingId === paper.id}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-white px-5 py-3 rounded-xl text-sm font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95 disabled:opacity-70"
                >
                  <Download className="w-4 h-4" />
                  {downloadingId === paper.id ? 'Downloading...' : 'Download Paper'}
                </button>

                <a
                  href={paper.publicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 hover:bg-secondary hover:text-white px-5 py-3 rounded-xl text-sm font-medium transition-all active:scale-95 group/btn"
                >
                  View Publication 
                  <ExternalLink className="w-4 h-4 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </a>

                <button
                  onClick={(e) => handleViewCertificate(e, paper)}
                  className="w-full flex items-center justify-center gap-2 bg-accent/10 text-accent border border-accent/20 hover:bg-accent hover:text-white px-5 py-3 rounded-xl text-sm font-medium transition-all active:scale-95"
                >
                  <FileText className="w-4 h-4" /> View Certificate
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/ResearchPaper.tsx', content);
