const fs = require('fs');
const path = require('path');

const aboutPath = path.join(__dirname, 'about', 'index.html');
const newDir = path.join(__dirname, 'frp-chamber-covers-manufacturer-in-bangalore');
if (!fs.existsSync(newDir)){
    fs.mkdirSync(newDir, { recursive: true });
}
const newPath = path.join(newDir, 'index.html');

let html = fs.readFileSync(aboutPath, 'utf8');

// Replace title and meta description
html = html.replace(/<title>.*?<\/title>/, '<title>FRP Chamber Cover Manufacturer in Bangalore | FibroDrain</title>');
html = html.replace(/<meta name="description" content=".*?"\/>/, '<meta name="description" content="FibroDrain supplies FRP chamber covers in Bangalore for drainage and utility chambers. Their composite construction offers a practical option where lighter handling, durability and resistance to corrosion are important."/>');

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
                <span class="breadcrumb-current">FRP Chamber Cover Manufacturer in Bangalore</span>
            </div>
        </section>
        
        <section class="hero-section">
            <h1 class="hero-title">FRP Chamber Cover Manufacturer in Bangalore</h1>
            <p class="hero-subtitle">Underground service chambers are used across residential, commercial, industrial and infrastructure projects in Bangalore. These chambers need covers that protect the opening while still allowing convenient access for inspection and maintenance.</p>
        </section>
        
        <section class="content-section">
            <div class="text-block">
                <p>FibroDrain supplies FRP chamber covers in Bangalore for drainage and utility chambers. Their composite construction offers a practical option where lighter handling, durability and resistance to corrosion are important considerations for the project.</p>
                <p>FRP chamber covers are useful for projects where lighter handling and resistance to moisture are important. They can be selected in different dimensions and load capacities according to the chamber and surrounding area. For contractors, consultants and project owners, this can make material selection more straightforward when site access and maintenance are part of the planning.</p>
                <p>A well-specified chamber cover should fit the opening correctly and suit the expected loading. FibroDrain focuses on practical, application-based solutions for residential, commercial, industrial and infrastructure projects. FibroDrain approaches these requirements with practical product selection rather than using the same specification for every installation.</p>
            </div>

            <h2 class="section-heading">What is FRP Chamber Cover?</h2>
            <div class="text-block">
                <p>An FRP chamber cover is a Fibre Reinforced Polymer composite cover used to close and protect an underground chamber. It keeps the opening covered while allowing authorized personnel to reach the services below for inspection and maintenance.</p>
            </div>
            
            <h2 class="section-heading">Why Choose FRP Chamber Covers?</h2>
            <div class="text-block">
                <p>FibroDrain supplies chamber covers for suitable drainage and utility applications in different sizes and configurations. FRP can be considered where strength, lighter handling and corrosion resistance are important factors during product selection.</p>
                <p>The composite material combines reinforcing fibres and resin, providing strength without the excessive weight of some traditional covers. FRP also resists conventional rusting, making it suitable for wet and outdoor locations. This makes the material useful for projects where the cover may remain exposed to damp conditions for long periods.</p>
                <p>Why choose FibroDrain? The selection can be based on chamber size, shape, location and load requirement. This helps ensure that the cover is appropriate for the intended application rather than being treated as a one-size-fits-all component. The final selection should follow the project drawing, chamber dimensions, expected loading and installation conditions.</p>
            </div>
            
            <h2 class="section-heading">Applications</h2>
            <div class="app-list">
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Drainage Chambers</h3>
                        <p class="app-text">Used over drainage and inspection chambers for convenient service access. The cover can be selected to suit the chamber location, access frequency and surrounding surface.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Storm-Water Systems</h3>
                        <p class="app-text">Suitable for chambers connected with rainwater drainage networks. Correct sizing and load selection help the product work effectively with the overall project design.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Cable Chambers</h3>
                        <p class="app-text">Provides access to underground cable service chambers. It is suitable where regular inspection access is required without making routine handling unnecessarily difficult.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Telecom Chambers</h3>
                        <p class="app-text">Useful for access to telecom and communication utility chambers. The application should be reviewed for traffic, moisture, installation depth and expected service conditions.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Residential Projects</h3>
                        <p class="app-text">Suitable for service areas within housing developments and apartment projects. Project teams can specify the configuration according to the purpose of the chamber and the available opening.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Commercial & Industrial Sites</h3>
                        <p class="app-text">Can be used around buildings, plants and service areas where the load requirement is met. Proper installation helps maintain alignment, stability and convenient access throughout the service period.</p>
                    </div>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Salient Features</h2>
            <div class="grid-cards">
                <div class="card">
                    <h3 class="card-title">FRP/GRP Construction</h3>
                    <p class="card-text">Provides a practical combination of strength and durability. This supports dependable performance when the product is correctly specified for the intended location.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Lightweight Design</h3>
                    <p class="card-text">Makes the cover easier to transport and position. The design is intended to make routine site handling more practical for installation and maintenance teams.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Corrosion Resistance</h3>
                    <p class="card-text">Suitable for locations exposed to moisture and soil. This characteristic is especially useful in drainage, underground and outdoor environments exposed to moisture.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Load Class Options</h3>
                    <p class="card-text">Supports selection according to the intended service condition. Load selection should always be based on the actual site condition and expected service requirement.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Multiple Dimensions</h3>
                    <p class="card-text">Can be selected according to chamber opening requirements. The surface and overall construction can support practical day-to-day use around the access point.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Inspection Access</h3>
                    <p class="card-text">Allows the underground chamber to remain accessible for maintenance. Available configurations help project teams coordinate the cover with chamber dimensions and site layout.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Durable Surface</h3>
                    <p class="card-text">Designed for regular use in suitable service environments. These details can improve convenience while maintaining controlled access to the underground service area.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Practical Installation</h3>
                    <p class="card-text">Composite construction can support efficient site handling. Regular inspection and correct installation remain important for dependable long-term performance.</p>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Benefits</h2>
            <div class="grid-cards">
                <div class="card">
                    <h3 class="card-title">Lower Handling Effort</h3>
                    <p class="card-text">Lighter covers can be easier for workers to move and install. This can make day-to-day project work more convenient for installation and maintenance teams.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Reduced Rust Concerns</h3>
                    <p class="card-text">FRP does not experience conventional ferrous-metal rusting. Over the service period, this can help reduce avoidable maintenance effort related to the surrounding environment.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Maintenance Convenience</h3>
                    <p class="card-text">Easier handling can support routine inspection and access. It supports practical operation while keeping inspection and service access available when required.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Suitable for Moisture</h3>
                    <p class="card-text">Useful in drainage and underground service locations. This is useful for projects where moisture, outdoor exposure or demanding service conditions are expected.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Application Flexibility</h3>
                    <p class="card-text">Different sizes and load options support varied chamber requirements. The combination can support a more practical solution than a heavier conventional component in suitable applications.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Clean Appearance</h3>
                    <p class="card-text">Provides a neat finish around service and inspection openings. Project teams can select the configuration according to the actual site, chamber and loading requirement.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Reduced Theft Appeal</h3>
                    <p class="card-text">Lower scrap value than metal can be an advantage in some locations. A clean, purpose-designed installation can contribute to a professional finish around the service area.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Practical Project Value</h3>
                    <p class="card-text">Combines durability, handling convenience and corrosion resistance. Correct specification and installation help the product deliver its intended performance over its working life.</p>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Frequently Asked Question</h2>
            <div class="faq-container">
                <details class="faq-item">
                    <summary class="faq-question">What is an FRP chamber cover?</summary>
                    <p class="faq-answer">It is a Fibre Reinforced Polymer composite cover used to close an underground chamber.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Where are FRP chamber covers used?</summary>
                    <p class="faq-answer">They are used for drainage, cable, telecom, inspection and other utility chambers.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Are they suitable for outdoor locations?</summary>
                    <p class="faq-answer">Yes, FRP is suitable for outdoor and moisture-exposed areas when correctly specified.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">How should a chamber cover be selected?</summary>
                    <p class="faq-answer">Check the opening size, installation surface, expected loading and required configuration.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Why choose FibroDrain?</summary>
                    <p class="faq-answer">FibroDrain focuses on FRP drainage and access solutions selected for practical project requirements, according to the specific exposure and loading conditions.</p>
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
