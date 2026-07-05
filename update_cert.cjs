const fs = require('fs');

let content = fs.readFileSync('src/pages/Certifications.tsx', 'utf8');

// Replace state
content = content.replace(
  "const [selectedCert, setSelectedCert] = useState<{url: string, type: string, title: string} | null>(null);",
  "const [selectedCertIndex, setSelectedCertIndex] = useState<number | null>(null);\n  const [zoom, setZoom] = useState(1);\n  const [isDragging, setIsDragging] = useState(false);\n  const selectedCert = selectedCertIndex !== null ? certifications[selectedCertIndex] : null;"
);

// Add missing lucide icons to import
content = content.replace(
  "import { Calendar, ExternalLink, X, Loader2, Download, MapPin, Tag } from 'lucide-react';",
  "import { Calendar, ExternalLink, X, Loader2, Download, MapPin, Tag, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Move } from 'lucide-react';"
);

// Add React hook useEffect
content = content.replace(
  "import React, { useState } from 'react';",
  "import React, { useState, useEffect } from 'react';"
);

fs.writeFileSync('src/pages/Certifications.tsx', content);
