const fs = require('fs');
const path = require('path');

const aboutPath = path.join(__dirname, 'about', 'index.html');
const newDir = path.join(__dirname, 'frp-covers-manufacturer-in-pune');
const newPath = path.join(newDir, 'index.html');

let html = fs.readFileSync(aboutPath, 'utf8');

// Replace title and meta description
html = html.replace(/<title>.*?<\/title>/, '<title>FRP Cover Manufacturer in Pune | FibroDrain</title>');
html = html.replace(/<meta name="description" content=".*?"\/>/, '<meta name="description" content="FibroDrain manufactures high-quality FRP covers for drainage and utility networks in Pune."/>');

// The main content is between <main><main> ... </main><!--$--><!--/$--></main>
const startMarker = "<main><main>";
const endMarker = "</main><!--$--><!--/$--></main>";

const startIdx = html.indexOf(startMarker);
const endIdx = html.indexOf(endMarker);

if (startIdx !== -1 && endIdx !== -1) {
    const before = html.substring(0, startIdx + startMarker.length);
    const after = html.substring(endIdx);
    
    const newContent = `
    <section style="background:#Fff;padding:18px 20px;margin-top:80px">
        <div style="max-width:1200px;margin:0 auto;font-size:0.95rem;font-weight:500;display:flex;align-items:center;font-family:Raleway, sans-serif">
            <a style="color:#444;text-decoration:none;transition:0.3s" href="/">Home</a>
            <span style="margin:0 8px;color:#999">/</span>
            <span style="color:#F58220;font-weight:600">FRP Cover Manufacturer in Pune</span>
        </div>
    </section>
    
    <section style="max-width:1200px;margin:40px auto;padding:0 20px;font-family:Raleway, sans-serif;color:#333;line-height:1.6;">
        <h1 style="color:#F58220;font-size:2.5rem;margin-bottom:20px;">FRP Cover Manufacturer in Pune</h1>
        <p>Pune has grown into one of India's busiest centres for technology, construction, manufacturing and infrastructure. Along with new buildings and roads, the city continues to expand its drainage, sewage, storm-water and utility networks. Every one of these systems needs safe access points that can remain dependable through rain, traffic, dust and everyday use. This is where a well-designed FRP cover can make a practical difference.</p>
        <p>FRP covers are increasingly considered for residential developments, commercial buildings, industrial premises, utility areas and infrastructure projects because they combine strength with easier handling. FibroDrain manufactures FRP drainage and access products for projects that need a durable alternative to conventional materials. For customers in Pune, the choice is not simply about replacing one type of cover with another. It is about selecting a product that suits the location, expected load, access requirement and surrounding environment.</p>
        
        <h2 style="color:#F58220;font-size:1.8rem;margin-top:30px;margin-bottom:15px;">What is FRP Cover?</h2>
        <p>FRP stands for Fibre Reinforced Polymer, a composite material made by combining reinforcing fibres with resin. FRP covers are manufactured in different shapes, sizes and load capacities for drainage and access applications.</p>
        
        <h2 style="color:#F58220;font-size:1.8rem;margin-top:30px;margin-bottom:15px;">Why Choose FRP Covers?</h2>
        <p>FibroDrain offers FRP/GRP/composite cover solutions that can be selected according to the project requirement. Their lighter weight can make handling easier during installation and maintenance, while corrosion resistance is useful in locations exposed to moisture and changing site conditions.</p>
        <p>Why choose FRP? The material offers a useful combination of lower weight, corrosion resistance and practical strength. It does not face conventional ferrous-metal rusting, making it suitable for areas exposed to water, soil and outdoor conditions. The lighter construction can also make transportation, positioning and routine opening easier. This makes the material useful for projects where the cover may remain exposed to damp conditions for long periods.</p>
        <p>FibroDrain supplies FRP cover solutions with attention to application and load requirements. The product should always be selected according to the actual site condition rather than by size alone. The final selection should follow the project drawing, chamber dimensions, expected loading and installation conditions.</p>
        
        <h2 style="color:#F58220;font-size:1.8rem;margin-top:30px;margin-bottom:15px;">Applications</h2>
        <ul style="list-style-type:disc;margin-left:20px;margin-bottom:20px;">
            <li style="margin-bottom:10px;"><b>Residential Projects:</b> Used for drainage, inspection and service access in housing developments, apartments and residential compounds. The cover can be selected to suit the chamber location, access frequency and surrounding surface.</li>
            <li style="margin-bottom:10px;"><b>Commercial Buildings:</b> Suitable for service areas, drainage chambers and access points around offices, retail spaces and commercial developments. Correct sizing and load selection help the product work effectively with the overall project design.</li>
            <li style="margin-bottom:10px;"><b>Industrial Sites:</b> Useful for utility and drainage areas where moisture and corrosion resistance are important. It is suitable where regular inspection access is required without making routine handling unnecessarily difficult.</li>
            <li style="margin-bottom:10px;"><b>Road & Infrastructure:</b> Can be used for suitable utility and drainage access points when the selected load class matches site traffic. The application should be reviewed for traffic, moisture, installation depth and expected service conditions.</li>
            <li style="margin-bottom:10px;"><b>Storm-Water Drainage:</b> Provides access to chambers and drainage points used for rainwater management. Project teams can specify the configuration according to the purpose of the chamber and the available opening.</li>
            <li style="margin-bottom:10px;"><b>Utility Chambers:</b> Suitable for access to underground cable, telecom and other service chambers. Proper installation helps maintain alignment, stability and convenient access throughout the service period.</li>
        </ul>
        
        <h2 style="color:#F58220;font-size:1.8rem;margin-top:30px;margin-bottom:15px;">Salient Features</h2>
        <ul style="list-style-type:disc;margin-left:20px;margin-bottom:20px;">
            <li style="margin-bottom:10px;"><b>FRP/GRP Composite Construction:</b> Combines reinforcing fibres and resin to provide a practical balance of strength and durability. This supports dependable performance when the product is correctly specified for the intended location.</li>
            <li style="margin-bottom:10px;"><b>Lightweight Design:</b> Compared with many conventional heavy covers, FRP can be easier to transport, position and remove. The design is intended to make routine site handling more practical for installation and maintenance teams.</li>
            <li style="margin-bottom:10px;"><b>Corrosion Resistance:</b> Suitable for wet and demanding surroundings because FRP does not rust like ordinary ferrous metal. This characteristic is especially useful in drainage, underground and outdoor environments exposed to moisture.</li>
            <li style="margin-bottom:10px;"><b>Load Capacity Options:</b> Different load classes allow the cover to be selected according to the application and expected loading. Load selection should always be based on the actual site condition and expected service requirement.</li>
            <li style="margin-bottom:10px;"><b>Slip-Resistant Surface:</b> A suitable surface finish can support safer movement around access openings. The surface and overall construction can support practical day-to-day use around the access point.</li>
            <li style="margin-bottom:10px;"><b>Multiple Shapes & Sizes:</b> Covers can be considered in circular, square and rectangular configurations depending on the chamber. Available configurations help project teams coordinate the cover with chamber dimensions and site layout.</li>
            <li style="margin-bottom:10px;"><b>Secure Access:</b> Available cover arrangements can support controlled access to drainage and utility chambers. These details can improve convenience while maintaining controlled access to the underground service area.</li>
            <li style="margin-bottom:10px;"><b>Long Service Orientation:</b> Composite construction is intended for dependable use with appropriate installation and maintenance. Regular inspection and correct installation remain important for dependable long-term performance.</li>
        </ul>
        
        <h2 style="color:#F58220;font-size:1.8rem;margin-top:30px;margin-bottom:15px;">Benefits</h2>
        <ul style="list-style-type:disc;margin-left:20px;margin-bottom:20px;">
            <li style="margin-bottom:10px;"><b>Easier Installation:</b> Lower component weight can reduce handling effort during transportation and positioning.</li>
            <li style="margin-bottom:10px;"><b>Lower Maintenance:</b> Corrosion resistance can reduce maintenance associated with rust and protective coatings.</li>
            <li style="margin-bottom:10px;"><b>Practical Access:</b> The cover can be opened for inspection and maintenance without the handling burden of very heavy conventional covers.</li>
            <li style="margin-bottom:10px;"><b>Suitable for Wet Areas:</b> FRP is well suited to drainage and underground locations exposed to moisture.</li>
            <li style="margin-bottom:10px;"><b>Reduced Theft Appeal:</b> FRP generally has lower scrap value than conventional metal, which can be useful for access-cover security. The combination can support a more practical solution than a heavier conventional component in suitable applications.</li>
            <li style="margin-bottom:10px;"><b>Project Flexibility:</b> Different dimensions and load requirements make it easier to specify a cover for the intended location. Project teams can select the configuration according to the actual site, chamber and loading requirement.</li>
            <li style="margin-bottom:10px;"><b>Clean Appearance:</b> Composite covers provide a neat, purpose-built finish for drainage and utility areas. A clean, purpose-designed installation can contribute to a professional finish around the service area.</li>
            <li style="margin-bottom:10px;"><b>Long-Term Value:</b> A suitable FRP cover can provide practical service with less concern about metal corrosion. Correct specification and installation help the product deliver its intended performance over its working life.</li>
        </ul>
        
        <h2 style="color:#F58220;font-size:1.8rem;margin-top:30px;margin-bottom:15px;">Frequently Asked Questions</h2>
        <div style="margin-bottom:20px;">
            <h4 style="margin-bottom:5px;">Q1. What is an FRP cover?</h4>
            <p style="margin-bottom:15px;">An FRP cover is an access or drainage cover made from Fibre Reinforced Polymer, a composite material that combines reinforcing fibres and resin. It is used to cover chambers, drains and utility access points.</p>
            
            <h4 style="margin-bottom:5px;">Q2. Why are FRP covers suitable for Pune?</h4>
            <p style="margin-bottom:15px;">They can be useful in Pune because they are resistant to corrosion, relatively lightweight and available in different load capacities. They are commonly considered for residential, commercial, industrial and infrastructure applications.</p>
            
            <h4 style="margin-bottom:5px;">Q3. Are FRP covers strong enough for vehicle areas?</h4>
            <p style="margin-bottom:15px;">Yes, suitable FRP covers are available for different load classes. The correct class must be selected according to the traffic and installation area. FibroDrain publishes load-tested options up to F900 for appropriate applications.</p>
            
            <h4 style="margin-bottom:5px;">Q4. Are FRP covers resistant to rust?</h4>
            <p style="margin-bottom:15px;">FRP does not contain conventional ferrous metal, so it does not rust in the same way as cast iron or steel. This makes it useful in wet and corrosive environments.</p>
            
            <h4 style="margin-bottom:5px;">Q5. Can FRP covers be made in different sizes?</h4>
            <p style="margin-bottom:15px;">Yes. FibroDrain's range includes circular, square and rectangular covers, with different dimensions and load capacities. Project-specific requirements can be discussed with the manufacturer.</p>
        </div>
    </section>
    `;
    
    const finalHtml = before + newContent + after;
    
    fs.writeFileSync(newPath, finalHtml, 'utf8');
    
    console.log("Successfully created " + newPath);
} else {
    console.log("Could not find main tags in about HTML.");
}
