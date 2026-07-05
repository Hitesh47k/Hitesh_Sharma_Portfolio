const fs = require('fs');
const path = require('path');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace <motion.div with <motion.div viewport={{ once: true, margin: "-50px" }} if it has whileInView
  // Or just add a utility class
  
  // Cards hover: find className="... glass-panel ..." or "bg-white/5 border border-glass-border"
  content = content.replace(/className="([^"]*(?:glass-panel|bg-white\/5 border border-glass-border)[^"]*)"/g, (match, p1) => {
    if (p1.includes('p-') && p1.includes('rounded-') && !p1.includes('card-hover') && !p1.includes('nav')) {
      return `className="${p1} card-hover"`;
    }
    return match;
  });

  // Buttons hover
  content = content.replace(/className="([^"]*(?:bg-primary|bg-accent|border-primary|bg-white\/5|btn)[^"]*)"/g, (match, p1) => {
    if ((p1.includes('flex') && p1.includes('items-center') && p1.includes('justify-center')) || p1.includes('px-4') || match.includes('button')) {
       if (!p1.includes('btn-animate') && !p1.includes('card-hover') && !p1.includes('nav') && !p1.includes('fixed')) {
         return `className="${p1} btn-animate"`;
       }
    }
    return match;
  });

  // For floating buttons (fixed)
  content = content.replace(/className="([^"]*fixed[^"]*flex[^"]*items-center[^"]*)"/g, (match, p1) => {
    if (!p1.includes('floating-btn')) {
      return `className="${p1} floating-btn"`;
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
walkDir('./src/components');
