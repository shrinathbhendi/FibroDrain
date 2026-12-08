const fs = require('fs');
const path = require('path');

const folders = [
    'frp-covers-manufacturer-in-pune',
    'manhole-covers-manufacturer-in-pune',
    'frp-manhole-covers-manufacturer-in-pune',
    'frp-chamber-covers-manufacturer-in-pune',
    'frp-gratings-manufacturer-in-pune',
    'recessed-manhole-covers-manufacturer-in-pune',
    'air-and-water-tight-manhole-covers-manufacturer-in-pune',
    'frp-covers-manufacturer-in-bangalore',
    'manhole-covers-manufacturer-in-bangalore',
    'frp-manhole-covers-manufacturer-in-bangalore',
    'frp-chamber-covers-manufacturer-in-bangalore',
    'frp-gratings-manufacturer-in-bangalore',
    'recessed-manhole-covers-manufacturer-in-bangalore',
    'air-and-water-tight-manhole-covers-manufacturer-in-bangalore',
    'frp-covers-manufacturer-in-hyderabad',
    'manhole-covers-manufacturer-in-hyderabad',
    'frp-manhole-covers-manufacturer-in-hyderabad',
    'frp-chamber-covers-manufacturer-in-hyderabad',
    'frp-gratings-manufacturer-in-hyderabad',
    'recessed-manhole-covers-manufacturer-in-hyderabad',
    'air-and-water-tight-manhole-covers-manufacturer-in-hyderabad'
];

folders.forEach(folder => {
    const indexPath = path.join(__dirname, folder, 'index.html');
    if (fs.existsSync(indexPath)) {
        let content = fs.readFileSync(indexPath, 'utf8');
        
        const oldCanonical1 = '<link rel="canonical" href="https://fibrodrain.in/about/"/>';
        const oldCanonical2 = '<link rel="canonical" href="https://fibrodrain.in/about"/>';
        
        const newCanonical = '<link rel="canonical" href="https://fibrodrain.in/' + folder + '"/>';
        
        let changed = false;
        
        if (content.includes(oldCanonical1)) {
            content = content.replace(oldCanonical1, newCanonical);
            changed = true;
        } else if (content.includes(oldCanonical2)) {
            content = content.replace(oldCanonical2, newCanonical);
            changed = true;
        } else {
            const regex = /<link rel="canonical" href="[^"]+"\s*\/?>/;
            if (regex.test(content)) {
                content = content.replace(regex, newCanonical);
                changed = true;
            }
        }
        
        if (changed) {
            fs.writeFileSync(indexPath, content, 'utf8');
            console.log('Updated canonical in ' + folder);
        } else {
            console.log('No canonical found to update in ' + folder);
        }
    } else {
        console.log('File not found: ' + indexPath);
    }
});
