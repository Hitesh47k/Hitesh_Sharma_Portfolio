const fs = require('fs');
let c = fs.readFileSync('src/pages/Home.tsx', 'utf8');
c = c.replace(/<Mail className="w-5 h-5" \/>\n\s*<\/a>\n\s*<\/div>/g, '<Mail className="w-5 h-5" />\n            </a>\n          </motion.div>');
fs.writeFileSync('src/pages/Home.tsx', c);
