const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, 'products/frp-manhole-cover-with-frame/index.html');
let content = fs.readFileSync(targetFile, 'utf8');

// Also strip out Next.js hydration scripts to prevent React from overwriting the injected HTML
content = content.replace(/<script[^>]*src="\/_next\/static\/chunks\/[^"]+"[^>]*><\/script>/g, '');
content = content.replace(/<script>.*?self\.__next_f.*?<\/script>/gs, '');

fs.writeFileSync(targetFile, content, 'utf8');
console.log('Hydration scripts removed.');
