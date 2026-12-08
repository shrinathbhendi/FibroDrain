const fs = require('fs');
const path = require('path');

const schemas = [
    {
        folder: "frp-covers-manufacturer-in-pune",
        name: "FRP Covers Manufacturer In Pune",
        desc: "FibroDrain is a leading FRP covers manufacturer in Pune, offering durable, lightweight, corrosion-resistant and non-rusting FRP covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "manhole-covers-manufacturer-in-pune",
        name: "Manhole Covers Manufacturer In Pune",
        desc: "FibroDrain is a leading manhole covers manufacturer in Pune, offering durable, lightweight, corrosion-resistant and non-rusting manhole covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "frp-manhole-covers-manufacturer-in-pune",
        name: "FRP Manhole Covers Manufacturer In Pune",
        desc: "FibroDrain is a leading manufacturer of FRP manhole covers in Pune, offering durable, lightweight, corrosion-resistant and non-rusting manhole covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "frp-chamber-covers-manufacturer-in-pune",
        name: "FRP Chamber Covers Manufacturer In Pune",
        desc: "FibroDrain is a leading manufacturer of FRP chamber covers in Pune, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "frp-gratings-manufacturer-in-pune",
        name: "FRP Gratings Manufacturer In Pune",
        desc: "FibroDrain is a leading manufacturer of FRP gratings in Pune, offering durable, lightweight, corrosion-resistant and non-rusting FRP gratings for industrial, drainage, walkway and infrastructure applications."
    },
    {
        folder: "recessed-manhole-covers-manufacturer-in-pune",
        name: "Recessed Manhole Covers Manufacturer In Pune",
        desc: "FibroDrain is a leading manufacturer of recessed manhole covers in Pune, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "air-and-water-tight-manhole-covers-manufacturer-in-pune",
        name: "Air & Water Tight Manhole Covers Manufacturer In Pune",
        desc: "FibroDrain is a leading manufacturer of air and water tight manhole covers in Pune, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "frp-covers-manufacturer-in-bangalore",
        name: "FRP Covers Manufacturer In Bangalore",
        desc: "FibroDrain is a leading manufacturer of FRP covers in Bangalore, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "manhole-covers-manufacturer-in-bangalore",
        name: "Manhole Covers Manufacturer In Bangalore",
        desc: "FibroDrain is a leading manufacturer of manhole covers in Bangalore, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "frp-manhole-covers-manufacturer-in-bangalore",
        name: "FRP Manhole Covers Manufacturer In Bangalore",
        desc: "FibroDrain is a leading manufacturer of FRP manhole covers in Bangalore, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "frp-chamber-covers-manufacturer-in-bangalore",
        name: "FRP Chamber Covers Manufacturer In Bangalore",
        desc: "FibroDrain is a leading manufacturer of FRP chamber covers in Bangalore, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "frp-gratings-manufacturer-in-bangalore",
        name: "FRP Gratings Manufacturer In Bangalore",
        desc: "FibroDrain is a leading manufacturer of FRP gratings in Bangalore, offering durable, lightweight, corrosion-resistant and non-rusting gratings for industrial, drainage, utility and infrastructure applications."
    },
    {
        folder: "recessed-manhole-covers-manufacturer-in-bangalore",
        name: "Recessed Manhole Covers Manufacturer In Bangalore",
        desc: "FibroDrain is a leading manufacturer of recessed manhole covers in Bangalore, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "air-and-water-tight-manhole-covers-manufacturer-in-bangalore",
        name: "Air & Water Tight Manhole Covers Manufacturer In Bangalore",
        desc: "FibroDrain is a leading manufacturer of air and water tight manhole covers in Bangalore, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "frp-covers-manufacturer-in-hyderabad",
        name: "FRP Covers Manufacturer In Hyderabad",
        desc: "FibroDrain is a leading manufacturer of FRP covers in Hyderabad, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "manhole-covers-manufacturer-in-hyderabad",
        name: "Manhole Covers Manufacturer In Hyderabad",
        desc: "FibroDrain is a leading manufacturer of manhole covers in Hyderabad, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "frp-manhole-covers-manufacturer-in-hyderabad",
        name: "FRP Manhole Covers Manufacturer In Hyderabad",
        desc: "FibroDrain is a leading manufacturer of FRP manhole covers in Hyderabad, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "frp-chamber-covers-manufacturer-in-hyderabad",
        name: "FRP Chamber Covers Manufacturer In Hyderabad",
        desc: "FibroDrain is a leading manufacturer of FRP chamber covers in Hyderabad, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "frp-gratings-manufacturer-in-hyderabad",
        name: "FRP Gratings Manufacturer In Hyderabad",
        desc: "FibroDrain is a leading manufacturer of FRP gratings in Hyderabad, offering durable, lightweight, corrosion-resistant and non-rusting gratings for industrial, drainage, utility and infrastructure applications."
    },
    {
        folder: "recessed-manhole-covers-manufacturer-in-hyderabad",
        name: "Recessed Manhole Covers Manufacturer In Hyderabad",
        desc: "FibroDrain is a leading manufacturer of recessed manhole covers in Hyderabad, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    },
    {
        folder: "air-and-water-tight-manhole-covers-manufacturer-in-hyderabad",
        name: "Air & Water Tight Manhole Covers Manufacturer In Hyderabad",
        desc: "FibroDrain is a leading manufacturer of air and water tight manhole covers in Hyderabad, offering durable, lightweight, corrosion-resistant and non-rusting covers for drainage, utility and infrastructure applications."
    }
];

schemas.forEach(item => {
    const indexPath = path.join(__dirname, item.folder, 'index.html');
    if (fs.existsSync(indexPath)) {
        let content = fs.readFileSync(indexPath, 'utf8');
        
        // Remove old schema if we run this multiple times
        content = content.replace(/<!-- SCHEMA_START -->[\s\S]*?<!-- SCHEMA_END -->\n?/g, '');
        
        const url = 'https://fibrodrain.in/' + item.folder;
        
        const schemaObj1 = {
            "@context" : "https://schema.org/",
            "@type" : "Product",
            "name" : item.name,
            "image" : "https://fibrodrain.in/images/logo_2.webp",
            "description" : item.desc,
            "brand" : {
                "@type" : "Brand",
                "name" : "FibroDrain"
            },
            "offers" : {
                "@type" : "Offer",
                "url" : url,
                "priceCurrency" : "INR",
                "price" : "0",
                "priceSpecification" : {
                    "@type" : "PriceSpecification",
                    "priceCurrency" : "INR",
                    "price" : "0",
                    "valueAddedTaxIncluded" : "false"
                },
                "availability" : "https://schema.org/InStock",
                "description" : "Price On Request"
            }
        };

        const schemaObj2 = {
            "@context" : "https://schema.org",
            "@type" : "BreadcrumbList",
            "itemListElement" : [{
                "@type" : "ListItem",
                "position" : 1,
                "name" : "Home",
                "item" : "https://fibrodrain.in/"
            },{
                "@type" : "ListItem",
                "position" : 2,
                "name" : item.name,
                "item" : url
            }]
        };

        const schemaHTML = '<!-- SCHEMA_START -->\n' +
        '<script type="application/ld+json">\n' +
        JSON.stringify(schemaObj1, null, 2) + '\n' +
        '</script>\n' +
        '<script type="application/ld+json">\n' +
        JSON.stringify(schemaObj2, null, 2) + '\n' +
        '</script>\n' +
        '<!-- SCHEMA_END -->\n';

        // Insert right before </head>
        content = content.replace('</head>', schemaHTML + '</head>');
        
        fs.writeFileSync(indexPath, content, 'utf8');
        console.log('Added schema to ' + item.folder);
    } else {
        console.log('File not found: ' + indexPath);
    }
});
