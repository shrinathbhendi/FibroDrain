const fs = require('fs');
const path = require('path');

function processHtml(dir) {
  let count = 0;
  for (const item of fs.readdirSync(dir)) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory() && !full.includes('node_modules') && !full.includes('.git') && !full.includes('_next')) {
      count += processHtml(full);
    } else if (item.endsWith('.html')) {
      let content = fs.readFileSync(full, 'utf8');
      if (!content.includes('mindaxis-crm.js')) {
        if (content.includes('custom_locations_observer.js')) {
          content = content.replace('/custom_locations_observer.js"></script>', '/custom_locations_observer.js"></script><script src="/mindaxis-crm.js"></script>');
        } else {
          content = content.replace('</head>', '<script src="/mindaxis-crm.js"></script></head>');
        }
        fs.writeFileSync(full, content, 'utf8');
        count++;
      }
    }
  }
  return count;
}

const updated = processHtml(__dirname);
console.log('Injected mindaxis-crm.js into HTML files:', updated);
