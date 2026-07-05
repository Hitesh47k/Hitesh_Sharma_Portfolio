const fs = require('fs');

let content = fs.readFileSync('src/pages/Certifications.tsx', 'utf8');

// The new download handler
const handleActionReplacement = `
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
`;

content = content.replace(
  /const handleAction =.*?};/s, 
  handleActionReplacement
);

fs.writeFileSync('src/pages/Certifications.tsx', content);
