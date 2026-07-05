const fs = require('fs');
let code = fs.readFileSync('src/pages/Certifications.tsx', 'utf8');

// Replace .pdf with .jpg and 'pdf' with 'image' in the certifications array
code = code.replace(/\.pdf/g, '.jpg').replace(/type: 'pdf'/g, "type: 'image'");

fs.writeFileSync('src/pages/Certifications.tsx', code);
