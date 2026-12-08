const fs = require('fs');
const p = 'frp-covers-manufacturer-in-pune/index.html';
let content = fs.readFileSync(p, 'utf8');
content = content.replace(/<script[^>]*src="\/_next\/static\/chunks\/[^"]+"[^>]*><\/script>/g, '');
content = content.replace(/<script>.*?self\.__next_f.*?<\/script>/gs, '');
fs.writeFileSync(p, content);
console.log('Fixed');
