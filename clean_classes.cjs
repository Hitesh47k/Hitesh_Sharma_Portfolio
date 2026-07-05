const fs = require('fs');
const path = require('path');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Remove the old injected string classes
  content = content.replace(/ transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95/g, '');
  content = content.replace(/ transition-all duration-300 hover:-translate-y-1 hover:scale-\[1\.02\] hover:shadow-xl/g, '');
  // Remove duplicates
  content = content.replace(/card-hover card-hover/g, 'card-hover');
  content = content.replace(/btn-animate btn-animate/g, 'btn-animate');
  content = content.replace(/floating-btn floating-btn/g, 'floating-btn');
  // Remove AnimatedSection wrapper logic if it's there? The first script failed before importing AnimatedSection probably, or did it?
  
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
