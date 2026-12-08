const fs = require('fs');
const path = require('path');

const data = [
    {
        folder: 'frp-covers-manufacturer-in-pune',
        title: '<title>FRP Covers Manufacturer In Pune | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted FRP Covers Manufacturer In Pune, We are also Supplier and Exporter of FRP Manhole Covers In India"/>'
    },
    {
        folder: 'manhole-covers-manufacturer-in-pune',
        title: '<title>Manhole Covers Manufacturer In Pune | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Leading Manhole Covers Manufacturer In Pune,We are also Supplier and Exporter of Manhole Cover For Septic Tank In India"/>'
    },
    {
        folder: 'frp-manhole-covers-manufacturer-in-pune',
        title: '<title>FRP Manhole Covers Manufacturer In Pune | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted FRP Manhole Covers Manufacturer In Pune, We are also Supplier and Exporter of FRP Manhole Cover With Frame In India"/>'
    },
    {
        folder: 'frp-chamber-covers-manufacturer-in-pune',
        title: '<title>FRP Chamber Covers Manufacturer In Pune | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Leading FRP Chamber Covers Manufacturer In Pune, We are also Supplier and Exporter of FRP Chamber Cover For Earthing In India"/>'
    },
    {
        folder: 'frp-gratings-manufacturer-in-pune',
        title: '<title>FRP Gratings Manufacturer In Pune | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted FRP Gratings Manufacturer In Pune, We are also Supplier and Exporter of Frp Grating Covers In India"/>'
    },
    {
        folder: 'recessed-manhole-covers-manufacturer-in-pune',
        title: '<title>Recessed Manhole Covers Manufacturer In Pune | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Leading Recessed Manhole Covers Manufacturer In Pune, We are also Supplier and Exporter of GRP Recessed Manhole Covers In India"/>'
    },
    {
        folder: 'air-and-water-tight-manhole-covers-manufacturer-in-pune',
        title: '<title>Air And Water Tight Manhole Covers Manufacturer In Pune</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted Water Tight Manhole Covers Manufacturer In Pune, and Air Tight Manhole Covers Manufacturer,Supplier and Exporter In Pune"/>'
    },
    {
        folder: 'frp-covers-manufacturer-in-bangalore',
        title: '<title>FRP Covers Manufacturer In Bangalore | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Leading FRP Covers Manufacturer In Bangalore, We are also Supplier and Exporter of FRP Manhole Covers In India"/>'
    },
    {
        folder: 'manhole-covers-manufacturer-in-bangalore',
        title: '<title>Manhole Covers Manufacturer In Bangalore | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted Manhole Covers Manufacturer In Bangalore, We are also Supplier and Exporter of Manhole Cover For Water Tank In India"/>'
    },
    {
        folder: 'frp-manhole-covers-manufacturer-in-bangalore',
        title: '<title>FRP Manhole Covers Manufacturer In Bangalore | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Leading FRP Manhole Covers Manufacturer In Bangalore, We are also Supplier and Exporter of FRP Manhole Cover For Petrol Pump In India"/>'
    },
    {
        folder: 'frp-chamber-covers-manufacturer-in-bangalore',
        title: '<title>FRP Chamber Covers Manufacturer In Bangalore | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted FRP Chamber Covers Manufacturer In Bangalore, We are also Supplier and Exporter of FRP Chamber Cover With Frame In India"/>'
    },
    {
        folder: 'frp-gratings-manufacturer-in-bangalore',
        title: '<title>FRP Gratings Manufacturer In Bangalore | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Leading FRP Gratings Manufacturer In Bangalore, We are also Supplier and Exporter of FRP Grating Sheets In India"/>'
    },
    {
        folder: 'recessed-manhole-covers-manufacturer-in-bangalore',
        title: '<title>Recessed Manhole Covers Manufacturer In Bangalore,Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted Recessed Manhole Covers Manufacturer In Bangalore, We are also Supplier and Exporter of FRP Recessed Manhole Covers In India"/>'
    },
    {
        folder: 'air-and-water-tight-manhole-covers-manufacturer-in-bangalore',
        title: '<title>Air And Water Tight Manhole Covers Manufacturer In Bangalore</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted Water Tight Manhole Covers Manufacturer In Bangalore, and Air Tight Manhole Covers Manufacturer,Supplier and Exporter In Bangalore"/>'
    },
    {
        folder: 'frp-covers-manufacturer-in-hyderabad',
        title: '<title>FRP Covers Manufacturer In Hyderabad | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted FRP Covers Manufacturer In Hyderabad, We are also Supplier and Exporter of FRP Manhole Covers In India"/>'
    },
    {
        folder: 'manhole-covers-manufacturer-in-hyderabad',
        title: '<title>Manhole Covers Manufacturer In Hyderabad | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Leading Manhole Covers Manufacturer In Hyderabad,We are also Supplier and Exporter of Manhole Cover For Drainage In India"/>'
    },
    {
        folder: 'frp-manhole-covers-manufacturer-in-hyderabad',
        title: '<title>FRP Manhole Covers Manufacturer In Hyderabad | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted FRP Manhole Covers Manufacturer In Hyderabad,We are also Supplier and Exporter of FRP Manhole Cover For Car Parking In India"/>'
    },
    {
        folder: 'frp-chamber-covers-manufacturer-in-hyderabad',
        title: '<title>FRP Chamber Covers Manufacturer In Hyderabad | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Leading FRP Chamber Covers Manufacturer In Hyderabad, We are also Supplier and Exporter of FRP Chamber Cover For Drainage In India"/>'
    },
    {
        folder: 'frp-gratings-manufacturer-in-hyderabad',
        title: '<title>FRP Gratings Manufacturer In Hyderabad | Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted FRP Gratings Manufacturer In Hyderabad, We are also Supplier and Exporter of FRP Grating For Drain In India"/>'
    },
    {
        folder: 'recessed-manhole-covers-manufacturer-in-hyderabad',
        title: '<title>Recessed Manhole Covers Manufacturer In Hyderabad,Fibrodrain</title>',
        desc: '<meta name="description" content="Fibrodrain is Leading Recessed Manhole Covers Manufacturer In Hyderabad, We are also Supplier and Exporter of Recessed Manhole Covers With Frame In India"/>'
    },
    {
        folder: 'air-and-water-tight-manhole-covers-manufacturer-in-hyderabad',
        title: '<title>Air And Water Tight Manhole Covers Manufacturer In Hyderabad</title>',
        desc: '<meta name="description" content="Fibrodrain is Trusted Water Tight Manhole Covers Manufacturer In Hyderabad, and Air Tight Manhole Covers Manufacturer,Supplier and Exporter In Hyderabad"/>'
    }
];

data.forEach(item => {
    const indexPath = path.join(__dirname, item.folder, 'index.html');
    if (fs.existsSync(indexPath)) {
        let content = fs.readFileSync(indexPath, 'utf8');
        
        // Replace title
        content = content.replace(/<title>.*?<\/title>/, item.title);
        
        // Replace description
        content = content.replace(/<meta name="description" content=".*?"\s*\/?>/, item.desc);
        
        fs.writeFileSync(indexPath, content, 'utf8');
        console.log('Updated metadata in ' + item.folder);
    } else {
        console.log('File not found: ' + indexPath);
    }
});
