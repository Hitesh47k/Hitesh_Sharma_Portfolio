const fs = require('fs');

let content = fs.readFileSync('src/pages/Certifications.tsx', 'utf8');

const certRegex = /const certifications = \[\s*\{[\s\S]*?\}\s*\];/;
const certMatch = content.match(certRegex);

if (certMatch) {
  content = content.replace(certRegex, '');
  content = content.replace(
    'export default function Certifications() {', 
    certMatch[0] + '\n\nexport default function Certifications() {'
  );
  fs.writeFileSync('src/pages/Certifications.tsx', content);
} else {
  console.log("Could not find certifications array");
}

