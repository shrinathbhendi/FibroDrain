const fs = require('fs');
const path = require('path');

const data = [
  { url: 'frp-covers-manufacturer-in-pune', h1: 'FRP Covers Manufacturer In Pune', h2: 'Fibrodrain is Leading FRP Covers Manufacturer, Supplier, Exporter In Pune' },
  { url: 'manhole-covers-manufacturer-in-pune', h1: 'Manhole Covers Manufacturer In Pune', h2: 'Fibrodrain is Top Manhole Covers Manufacturer, Supplier, Exporter In Pune' },
  { url: 'frp-manhole-covers-manufacturer-in-pune', h1: 'FRP Manhole Covers Manufacturer In Pune', h2: 'Fibrodrain is Trusted FRP Manhole Covers Manufacturer, Supplier, Exporter In Pune' },
  { url: 'frp-chamber-covers-manufacturer-in-pune', h1: 'FRP Chamber Covers Manufacturer In Pune', h2: 'Fibrodrain is Top FRP Chamber Covers Manufacturer, Supplier, Exporter In Pune' },
  { url: 'frp-gratings-manufacturer-in-pune', h1: 'FRP Gratings Manufacturer In Pune', h2: 'Fibrodrain is Leading FRP Gratings Manufacturer, Supplier, Exporter In Pune' },
  { url: 'recessed-manhole-covers-manufacturer-in-pune', h1: 'Recessed Manhole Covers Manufacturer In Pune', h2: 'Fibrodrain is Trusted Recessed Manhole Covers Manufacturer, Supplier, Exporter In Pune' },
  { url: 'air-and-water-tight-manhole-covers-manufacturer-in-pune', h1: 'Air And Water Tight Manhole Covers Manufacturer In Pune', h2: 'Fibrodrain is Leading Air And Water Tight Manhole Covers Manufacturer, Supplier, Exporter In Pune' },
  { url: 'frp-covers-manufacturer-in-bangalore', h1: 'FRP Covers Manufacturer In Bangalore', h2: 'Fibrodrain is Top FRP Covers Manufacturer, Supplier, Exporter In Bangalore' },
  { url: 'manhole-covers-manufacturer-in-bangalore', h1: 'Manhole Covers Manufacturer In Bangalore', h2: 'Fibrodrain is Trusted Manhole Covers Manufacturer, Supplier, Exporter In Bangalore' },
  { url: 'frp-manhole-covers-manufacturer-in-bangalore', h1: 'FRP Manhole Covers Manufacturer In Bangalore', h2: 'Fibrodrain is Top FRP Manhole Covers Manufacturer, Supplier, Exporter In Bangalore' },
  { url: 'frp-chamber-covers-manufacturer-in-bangalore', h1: 'FRP Chamber Covers Manufacturer In Bangalore', h2: 'Fibrodrain is Leading FRP Chamber Covers Manufacturer, Supplier, Exporter In Bangalore' },
  { url: 'frp-gratings-manufacturer-in-bangalore', h1: 'FRP Gratings Manufacturer In Bangalore', h2: 'Fibrodrain is Top FRP Gratings Manufacturer, Supplier, Exporter In Bangalore' },
  { url: 'recessed-manhole-covers-manufacturer-in-bangalore', h1: 'Recessed Manhole Covers Manufacturer In Bangalore', h2: 'Fibrodrain is Trusted Recessed Manhole Covers Manufacturer, Supplier, Exporter In Bangalore' },
  { url: 'air-and-water-tight-manhole-covers-manufacturer-in-bangalore', h1: 'Air And Water Tight Manhole Covers Manufacturer In Bangalore', h2: 'Fibrodrain is Top Air And Water Tight Manhole Covers Manufacturer, Supplier, Exporter In Bangalore' },
  { url: 'frp-covers-manufacturer-in-hyderabad', h1: 'FRP Covers Manufacturer In Hyderabad', h2: 'Fibrodrain is Leading FRP Covers Manufacturer, Supplier, Exporter In Hyderabad' },
  { url: 'manhole-covers-manufacturer-in-hyderabad', h1: 'Manhole Covers Manufacturer In Hyderabad', h2: 'Fibrodrain is Trusted Manhole Covers Manufacturer, Supplier, Exporter In Hyderabad' },
  { url: 'frp-manhole-covers-manufacturer-in-hyderabad', h1: 'FRP Manhole Covers Manufacturer In Hyderabad', h2: 'Fibrodrain is Trusted FRP Manhole Covers Manufacturer, Supplier, Exporter In Hyderabad' },
  { url: 'frp-chamber-covers-manufacturer-in-hyderabad', h1: 'FRP Chamber Covers Manufacturer In Hyderabad', h2: 'Fibrodrain is Top FRP Chamber Covers Manufacturer, Supplier, Exporter In Hyderabad' },
  { url: 'frp-gratings-manufacturer-in-hyderabad', h1: 'FRP Gratings Manufacturer In Hyderabad', h2: 'Fibrodrain is Leading FRP Gratings Manufacturer, Supplier, Exporter In Hyderabad' },
  { url: 'recessed-manhole-covers-manufacturer-in-hyderabad', h1: 'Recessed Manhole Covers Manufacturer In Hyderabad', h2: 'Fibrodrain is Top Recessed Manhole Covers Manufacturer, Supplier, Exporter In Hyderabad' },
  { url: 'air-and-water-tight-manhole-covers-manufacturer-in-hyderabad', h1: 'Air And Water Tight Manhole Covers Manufacturer In Hyderabad', h2: 'Fibrodrain is Trusted Air And Water Tight Manhole Covers Manufacturer, Supplier, Exporter In Hyderabad' }
];

data.forEach(item => {
  const dirPath = path.join(__dirname, item.url);
  const indexPath = path.join(dirPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    let content = fs.readFileSync(indexPath, 'utf8');
    
    // Replace H1
    content = content.replace(/<h1 class="hero-title">.*?<\/h1>/, `<h1 class="hero-title">${item.h1}</h1>`);
    
    // Add or replace H2
    if (!content.includes('<h2 class="hero-subtitle"')) {
       // Insert H2 right after H1
       content = content.replace(/(<h1 class="hero-title">.*?<\/h1>)/, `$1\n            <h2 class="hero-subtitle" style="margin-top: 15px; font-weight: 600; color: #ea580c; font-size: 1.15rem;">${item.h2}</h2>`);
    } else {
       // update it
       content = content.replace(/<h2 class="hero-subtitle".*?>.*?<\/h2>/, `<h2 class="hero-subtitle" style="margin-top: 15px; font-weight: 600; color: #ea580c; font-size: 1.15rem;">${item.h2}</h2>`);
    }

    fs.writeFileSync(indexPath, content, 'utf8');
    console.log('Updated index.html in ' + item.url);
  } else {
    console.log('Not found: ' + indexPath);
  }
});
