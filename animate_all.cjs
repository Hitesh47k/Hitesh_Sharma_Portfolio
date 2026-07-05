const fs = require('fs');
const path = require('path');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace <motion.section with <AnimatedSection
  // but wait, some files might not have it imported.
  // Actually, replacing <section className="..." with <AnimatedSection className="..."
  // Let's do this carefully.
  
  const hasSection = content.includes('<section');
  if (hasSection) {
    // We'll replace <section with <AnimatedSection
    // and import AnimatedSection
    if (!content.includes('AnimatedSection')) {
      const importPath = filePath.includes('components') ? './AnimatedSection' : '../components/AnimatedSection';
      content = `import AnimatedSection from '${importPath}';\n` + content;
    }
    content = content.replace(/<section/g, '<AnimatedSection');
    content = content.replace(/<\/section>/g, '</AnimatedSection>');
  }

  // Add hover effects to buttons
  content = content.replace(/className="([^"]*(?:btn|button|bg-gradient)[^"]*)"/g, (match, p1) => {
    if (!p1.includes('hover:scale-105') && (p1.includes('rounded') || p1.includes('btn'))) {
      return `className="${p1} transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"`;
    }
    return match;
  });

  // Add hover effects to cards
  // We identify cards by glass-panel or bg-white/5 usually
  content = content.replace(/className="([^"]*(?:glass-panel|bg-white\/5 border border-glass-border)[^"]*)"/g, (match, p1) => {
    if (p1.includes('p-') && p1.includes('rounded-') && !p1.includes('hover:-translate-y-1') && !p1.includes('nav')) {
      return `className="${p1} transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl"`;
    }
    return match;
  });

  fs.writeFileSync(filePath, content, 'utf8');
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      processFile(fullPath);
    }
  }
}

walkDir('./src/pages');
