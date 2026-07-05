const fs = require('fs');

let content = fs.readFileSync('src/pages/Certifications.tsx', 'utf8');

content = content.replace(/handleAction\(e, cert, 'view'\)/g, "handleAction(e, cert, 'view', idx)");
content = content.replace(/handleAction\(e, cert, 'download'\)/g, "handleAction(e, cert, 'download', idx)");

fs.writeFileSync('src/pages/Certifications.tsx', content);
