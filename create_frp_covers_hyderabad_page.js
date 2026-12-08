const fs = require('fs');
const path = require('path');

const aboutPath = path.join(__dirname, 'about', 'index.html');
const newDir = path.join(__dirname, 'frp-covers-manufacturer-in-hyderabad');
if (!fs.existsSync(newDir)){
    fs.mkdirSync(newDir, { recursive: true });
}
const newPath = path.join(newDir, 'index.html');

let html = fs.readFileSync(aboutPath, 'utf8');

// Replace title and meta description
html = html.replace(/<title>.*?<\/title>/, '<title>FRP Cover Manufacturer in Hyderabad | FibroDrain</title>');
html = html.replace(/<meta name="description" content=".*?"\/>/, '<meta name="description" content="FibroDrain manufactures FRP drainage and access products in Hyderabad for projects that need a durable alternative to conventional materials."/>');

const newContent = `
<main><main>
    <style>
        .premium-page {
            font-family: 'Raleway', system-ui, -apple-system, sans-serif;
            color: #334155;
            line-height: 1.7;
            background-color: #fafaf9;
        }
        .breadcrumb-section {
            background: #fff;
            padding: 16px 20px;
            margin-top: 80px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.05);
            position: relative;
            z-index: 10;
        }
        .breadcrumb-container {
            max-width: 1200px;
            margin: 0 auto;
            font-size: 0.95rem;
            font-weight: 500;
            display: flex;
            align-items: center;
        }
        .breadcrumb-link {
            color: #64748b;
            text-decoration: none;
            transition: color 0.3s;
        }
        .breadcrumb-link:hover {
            color: #F58220;
        }
        .breadcrumb-separator {
            margin: 0 12px;
            color: #cbd5e1;
        }
        .breadcrumb-current {
            color: #F58220;
            font-weight: 600;
        }
        .hero-section {
            max-width: 1200px;
            margin: 60px auto 40px;
            padding: 0 20px;
            text-align: center;
        }
        .hero-title {
            font-size: 3rem;
            font-weight: 800;
            background: linear-gradient(135deg, #F58220 0%, #ea580c 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 24px;
            line-height: 1.2;
        }
        .hero-subtitle {
            font-size: 1.15rem;
            color: #475569;
            max-width: 800px;
            margin: 0 auto;
        }
        .content-section {
            max-width: 1200px;
            margin: 0 auto 60px;
            padding: 0 20px;
        }
        .section-heading {
            font-size: 2rem;
            font-weight: 700;
            color: #1e293b;
            margin: 40px 0 24px;
            position: relative;
            padding-bottom: 12px;
            text-align: center;
        }
        .section-heading::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 60px;
            height: 4px;
            background: #F58220;
            border-radius: 2px;
        }
        .grid-cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 24px;
            margin-top: 30px;
        }
        .card {
            background: linear-gradient(145deg, #ffffff, #f8fafc);
            border: 1px solid #e2e8f0;
            border-top: 4px solid #F58220;
            border-radius: 8px;
            padding: 32px;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
            transition: all 0.3s ease;
        }
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            border-top-color: #ea580c;
        }
        .card-title {
            font-size: 1.35rem;
            font-weight: 700;
            color: #1e293b;
            margin-bottom: 16px;
            position: relative;
            padding-bottom: 12px;
            display: block;
        }
        .card-title::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 40px;
            height: 3px;
            background: #e2e8f0;
            transition: background 0.3s ease, width 0.3s ease;
        }
        .card:hover .card-title::after {
            background: #F58220;
            width: 60px;
        }
        .card-text {
            color: #475569;
            font-size: 1rem;
            line-height: 1.6;
        }
        .app-list {
            display: flex;
            flex-direction: column;
            gap: 24px;
            margin-top: 30px;
        }
        .app-item {
            display: flex;
            align-items: flex-start;
            padding: 24px 0;
            border-bottom: 1px solid #e2e8f0;
            transition: background 0.3s ease, padding-left 0.3s ease;
        }
        .app-item:hover {
            background: #ffffff;
            padding-left: 20px;
            border-radius: 8px;
            box-shadow: -4px 0 0 #F58220;
            border-bottom-color: transparent;
        }
        .app-item:last-child {
            border-bottom: none;
        }
        .app-icon {
            flex-shrink: 0;
            width: 44px;
            height: 44px;
            background: rgba(245, 130, 32, 0.1);
            color: #F58220;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 20px;
            margin-top: 2px;
        }
        .app-icon svg {
            width: 20px;
            height: 20px;
            fill: currentColor;
        }
        .app-content {
            flex: 1;
        }
        .app-title {
            font-size: 1.25rem;
            font-weight: 700;
            color: #1e293b;
            margin-bottom: 6px;
        }
        .app-text {
            color: #475569;
            line-height: 1.6;
            margin: 0;
        }
        .faq-container {
            background: #ffffff;
            border-radius: 12px;
            padding: 40px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
            border: 1px solid #f1f5f9;
        }
        .faq-item {
            margin-bottom: 16px;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 16px;
        }
        .faq-item:last-child {
            margin-bottom: 0;
            border-bottom: none;
            padding-bottom: 0;
        }
        .faq-question {
            font-size: 1.15rem;
            font-weight: 700;
            color: #1e293b;
            cursor: pointer;
            padding: 8px 0;
            list-style: none;
            position: relative;
        }
        .faq-question::-webkit-details-marker {
            display: none;
        }
        .faq-question::after {
            content: '+';
            position: absolute;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
            font-size: 1.5rem;
            color: #F58220;
            transition: transform 0.3s ease;
        }
        .faq-item[open] .faq-question::after {
            content: '−';
            transform: translateY(-50%) rotate(180deg);
        }
        .faq-answer {
            color: #475569;
            padding-top: 12px;
            padding-bottom: 12px;
            animation: fadeIn 0.3s ease-in-out;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .text-block {
            background: #fff;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
            margin-bottom: 40px;
        }
        .text-block p {
            margin-bottom: 16px;
        }
        .text-block p:last-child {
            margin-bottom: 0;
        }
    </style>

    <div class="premium-page">
        <section class="breadcrumb-section">
            <div class="breadcrumb-container">
                <a class="breadcrumb-link" href="/">Home</a>
                <span class="breadcrumb-separator">/</span>
                <span class="breadcrumb-current">FRP Cover Manufacturer in Hyderabad</span>
            </div>
        </section>
        
        <section class="hero-section">
            <h1 class="hero-title">FRP Cover Manufacturer in Hyderabad</h1>
            <p class="hero-subtitle">Hyderabad has grown into one of India's busiest centres for technology, construction, manufacturing and infrastructure. Along with new buildings and roads, the city continues to expand its drainage, sewage, storm-water and utility networks. Every one of these systems needs safe access points that can remain dependable through rain, traffic, dust and everyday use. This is where a well-designed FRP cover can make a practical difference.</p>
        </section>
        
        <section class="content-section">
            <div class="text-block">
                <p>FRP covers are increasingly considered for residential developments, commercial buildings, industrial premises, utility areas and infrastructure projects because they combine strength with easier handling. FibroDrain manufactures FRP drainage and access products for projects that need a durable alternative to conventional materials. For customers in Hyderabad, the choice is not simply about replacing one type of cover with another. It is about selecting a product that suits the location, expected load, access requirement and surrounding environment.</p>
                <p>FibroDrain offers FRP covers that are available in different shapes, sizes and load capacities so that the cover can be selected according to the application. The company website describes FRP/GRP/composite covers as lightweight, corrosion resistant and suitable for many different drainage and utility applications. The exact product and load class should always be selected according to the project requirement and installation conditions.</p>
            </div>

            <h2 class="section-heading">What is FRP Cover?</h2>
            <div class="text-block">
                <p>FRP stands for Fibre Reinforced Polymer, a composite material made by combining reinforcing fibres with resin. FRP covers are manufactured in different shapes, sizes and load capacities for drainage and access applications.</p>
            </div>
            
            <h2 class="section-heading">Why Choose FRP Covers?</h2>
            <div class="text-block">
                <p>FibroDrain offers FRP/GRP/composite cover solutions that can be selected according to the project requirement. Their lighter weight can make handling easier during installation and maintenance, while corrosion resistance is useful in locations exposed to moisture and changing site conditions.</p>
                <p>Why choose FRP? The material offers a useful combination of lower weight, corrosion resistance and practical strength. It does not face conventional ferrous-metal rusting, making it suitable for areas exposed to water, soil and outdoor conditions. The lighter construction can also make transportation, positioning and routine opening easier. This makes the material useful for projects where the cover may remain exposed to damp conditions for long periods.</p>
                <p>FibroDrain supplies FRP cover solutions with attention to application and load requirements. The product should always be selected according to the actual site condition rather than by size alone. The final selection should follow the project drawing, chamber dimensions, expected loading and installation conditions.</p>
            </div>
            
            <h2 class="section-heading">Applications</h2>
            <div class="app-list">
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Residential Projects</h3>
                        <p class="app-text">Used for drainage, inspection and service access in housing developments, apartments and residential compounds. The cover can be selected to suit the chamber location, access frequency and surrounding surface.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Commercial Buildings</h3>
                        <p class="app-text">Suitable for service areas, drainage chambers and access points around offices, retail spaces and commercial developments. Correct sizing and load selection help the product work effectively with the overall project design.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Industrial Sites</h3>
                        <p class="app-text">Useful for utility and drainage areas where moisture and corrosion resistance are important. It is suitable where regular inspection access is required without making routine handling unnecessarily difficult.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Road & Infrastructure</h3>
                        <p class="app-text">Can be used for suitable utility and drainage access points when the selected load class matches site traffic. The application should be reviewed for traffic, moisture, installation depth and expected service conditions.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Storm-Water Drainage</h3>
                        <p class="app-text">Provides access to chambers and drainage points used for rainwater management. Project teams can specify the configuration according to the purpose of the chamber and the available opening.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Utility Chambers</h3>
                        <p class="app-text">Suitable for access to underground cable, telecom and other service chambers. Proper installation helps maintain alignment, stability and convenient access throughout the service period.</p>
                    </div>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Salient Features</h2>
            <div class="grid-cards">
                <div class="card">
                    <h3 class="card-title">FRP/GRP Composite Construction</h3>
                    <p class="card-text">Combines reinforcing fibres and resin to provide a practical balance of strength and durability. This supports dependable performance when the product is correctly specified for the intended location.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Lightweight Design</h3>
                    <p class="card-text">Compared with many conventional heavy covers, FRP can be easier to transport, position and remove. The design is intended to make routine site handling more practical for installation and maintenance teams.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Corrosion Resistance</h3>
                    <p class="card-text">Suitable for wet and demanding surroundings because FRP does not rust like ordinary ferrous metal. This characteristic is especially useful in drainage, underground and outdoor environments exposed to moisture.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Load Capacity Options</h3>
                    <p class="card-text">Different load classes allow the cover to be selected according to the application and expected loading. Load selection should always be based on the actual site condition and expected service requirement.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Slip-Resistant Surface</h3>
                    <p class="card-text">A suitable surface finish can support safer movement around access openings. The surface and overall construction can support practical day-to-day use around the access point.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Multiple Shapes & Sizes</h3>
                    <p class="card-text">Covers can be considered in circular, square and rectangular configurations depending on the chamber. Available configurations help project teams coordinate the cover with chamber dimensions and site layout.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Secure Access</h3>
                    <p class="card-text">Available cover arrangements can support controlled access to drainage and utility chambers. These details can improve convenience while maintaining controlled access to the underground service area.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Long Service Orientation</h3>
                    <p class="card-text">Composite construction is intended for dependable use with appropriate installation and maintenance. Regular inspection and correct installation remain important for dependable long-term performance.</p>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Benefits</h2>
            <div class="grid-cards">
                <div class="card">
                    <h3 class="card-title">Easier Installation</h3>
                    <p class="card-text">Lower component weight can reduce handling effort during transportation and positioning.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Lower Maintenance</h3>
                    <p class="card-text">Corrosion resistance can reduce maintenance associated with rust and protective coatings.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Practical Access</h3>
                    <p class="card-text">The cover can be opened for inspection and maintenance without the handling burden of very heavy conventional covers.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Suitable for Wet Areas</h3>
                    <p class="card-text">FRP is well suited to drainage and underground locations exposed to moisture.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Reduced Theft Appeal</h3>
                    <p class="card-text">FRP generally has lower scrap value than conventional metal, which can be useful for access-cover security. The combination can support a more practical solution than a heavier conventional component in suitable applications.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Project Flexibility</h3>
                    <p class="card-text">Different dimensions and load requirements make it easier to specify a cover for the intended location. Project teams can select the configuration according to the actual site, chamber and loading requirement.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Clean Appearance</h3>
                    <p class="card-text">Composite covers provide a neat, purpose-built finish for drainage and utility areas. A clean, purpose-designed installation can contribute to a professional finish around the service area.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Long-Term Value</h3>
                    <p class="card-text">A suitable FRP cover can provide practical service with less concern about metal corrosion. Correct specification and installation help the product deliver its intended performance over its working life.</p>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Frequently Asked Question</h2>
            <div class="faq-container">
                <details class="faq-item">
                    <summary class="faq-question">Q1. What is an FRP cover?</summary>
                    <p class="faq-answer">An FRP cover is an access or drainage cover made from Fibre Reinforced Polymer, a composite material that combines reinforcing fibres and resin. It is used to cover chambers, drains and utility access points.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Q2. Why are FRP covers suitable for Hyderabad?</summary>
                    <p class="faq-answer">They can be useful in Hyderabad because they are resistant to corrosion, relatively lightweight and available in different load capacities. They are commonly considered for residential, commercial, industrial and infrastructure applications.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Q3. Are FRP covers strong enough for vehicle areas?</summary>
                    <p class="faq-answer">Yes, suitable FRP covers are available for different load classes. The correct class must be selected according to the traffic and installation area. FibroDrain publishes load-tested options up to F900 for appropriate applications.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Q4. Are FRP covers resistant to rust?</summary>
                    <p class="faq-answer">FRP does not contain conventional ferrous metal, so it does not rust in the same way as cast iron or steel. This makes it useful in wet and corrosive environments.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Q5. Can FRP covers be made in different sizes?</summary>
                    <p class="faq-answer">Yes. FibroDrain's range includes circular, square and rectangular covers, with different dimensions and load capacities. Project-specific requirements can be discussed with the manufacturer.</p>
                </details>
            </div>
        </section>
    </div>
</main><!--$--><!--/$--></main>
`;

const startIndex = html.indexOf('<main><main>');
const endIndex = html.indexOf('</main><!--$--><!--/$--></main>');

if (startIndex !== -1 && endIndex !== -1) {
    const before = html.substring(0, startIndex);
    const after = html.substring(endIndex + '</main><!--$--><!--/$--></main>'.length);
    let finalHtml = before + newContent + after;
    
    // Strip Next.js hydration scripts to prevent overwriting
    finalHtml = finalHtml.replace(/<script[^>]*src="\/_next\/static\/chunks\/[^"]+"[^>]*><\/script>/g, '');
    finalHtml = finalHtml.replace(/<script>.*?self\.__next_f.*?<\/script>/gs, '');
    
    fs.writeFileSync(newPath, finalHtml, 'utf8');
    console.log('Successfully created ' + newPath);
} else {
    console.log('Failed to find main tags');
}
