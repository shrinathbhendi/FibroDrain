const fs = require('fs');
const path = require('path');

const aboutPath = path.join(__dirname, 'about', 'index.html');
const newDir = path.join(__dirname, 'frp-manhole-covers-manufacturer-in-bangalore');
if (!fs.existsSync(newDir)){
    fs.mkdirSync(newDir, { recursive: true });
}
const newPath = path.join(newDir, 'index.html');

let html = fs.readFileSync(aboutPath, 'utf8');

// Replace title and meta description
html = html.replace(/<title>.*?<\/title>/, '<title>FRP Manhole Cover Manufacturer in Bangalore | FibroDrain</title>');
html = html.replace(/<meta name="description" content=".*?"\/>/, '<meta name="description" content="FibroDrain manufactures FRP manhole covers in Bangalore for projects looking for a practical combination of strength, lighter handling and corrosion resistance."/>');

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
                <span class="breadcrumb-current">FRP Manhole Cover Manufacturer in Bangalore</span>
            </div>
        </section>
        
        <section class="hero-section">
            <h1 class="hero-title">FRP Manhole Cover Manufacturer in Bangalore</h1>
            <p class="hero-subtitle">Modern drainage and utility projects in Bangalore require access covers that can perform reliably in different site conditions. From residential developments to roads, industrial areas and service networks, manhole covers need to protect underground openings while allowing regular access.</p>
        </section>
        
        <section class="content-section">
            <div class="text-block">
                <p>FibroDrain manufactures FRP manhole covers in Bangalore for projects looking for a practical combination of strength, lighter handling and corrosion resistance. Product selection can be based on the application, required load capacity and installation conditions.</p>
                <p>For project teams, the practical advantage of an FRP manhole cover is the combination of composite strength and comparatively low weight. This can make installation and routine access more convenient while also reducing concerns about conventional metal corrosion. For contractors, consultants and project owners, this can make material selection more straightforward when site access and maintenance are part of the planning.</p>
                <p>FibroDrain focuses on selecting the cover according to the actual application. Load class, opening dimensions, location and surrounding conditions should be considered before finalizing the product. FibroDrain approaches these requirements with practical product selection rather than using the same specification for every installation.</p>
            </div>

            <h2 class="section-heading">What is a FRP Manhole Cover?</h2>
            <div class="text-block">
                <p>An FRP manhole cover is a composite access cover made using Fibre Reinforced Polymer, combining reinforcing fibres with resin to create a durable product. It is used to close underground access openings in suitable drainage and utility applications.</p>
            </div>
            
            <h2 class="section-heading">Why Choose FRP Manhole Cover?</h2>
            <div class="text-block">
                <p>FibroDrain provides FRP/GRP covers in different configurations and load capacities. The material is useful where projects require lighter handling and resistance to corrosion, while the final selection should always match the application and expected load.</p>
                <p>FRP is particularly useful where covers are exposed to moisture, soil or outdoor conditions. Unlike ordinary ferrous metal, it does not rust. Its lighter weight can also reduce handling effort during installation and maintenance. This makes the material useful for projects where the cover may remain exposed to damp conditions for long periods.</p>
                <p>FibroDrain offers different FRP manhole cover configurations and load options. The correct selection depends on whether the cover is installed in a pedestrian area, service location, road, industrial site or another specific environment. The final selection should follow the project drawing, chamber dimensions, expected loading and installation conditions.</p>
            </div>
            
            <h2 class="section-heading">Applications</h2>
            <div class="app-list">
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Drainage Chambers</h3>
                        <p class="app-text">Used to provide inspection access to underground drainage systems. The cover can be selected to suit the chamber location, access frequency and surrounding surface.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Sewerage Systems</h3>
                        <p class="app-text">Suitable for sewer chambers where routine inspection and maintenance are required. Correct sizing and load selection help the product work effectively with the overall project design.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Residential Areas</h3>
                        <p class="app-text">Useful for internal roads, service areas and drainage points in housing developments. It is suitable where regular inspection access is required without making routine handling unnecessarily difficult.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Commercial Areas</h3>
                        <p class="app-text">Can be used around commercial properties and service access locations. The application should be reviewed for traffic, moisture, installation depth and expected service conditions.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Utility Chambers</h3>
                        <p class="app-text">Suitable for cable, telecom and other underground utility access. Project teams can specify the configuration according to the purpose of the chamber and the available opening.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Infrastructure Projects</h3>
                        <p class="app-text">Applicable to suitable drainage and utility points within infrastructure works. Proper installation helps maintain alignment, stability and convenient access throughout the service period.</p>
                    </div>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Salient Features</h2>
            <div class="grid-cards">
                <div class="card">
                    <h3 class="card-title">FRP Composite Material</h3>
                    <p class="card-text">Combines reinforcing fibres and resin for a practical structural product. This supports dependable performance when the product is correctly specified for the intended location.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Lightweight Construction</h3>
                    <p class="card-text">Supports easier transportation and handling during installation and maintenance. The design is intended to make routine site handling more practical for installation and maintenance teams.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Corrosion Resistance</h3>
                    <p class="card-text">Suitable for damp surroundings without conventional ferrous-metal rusting. This characteristic is especially useful in drainage, underground and outdoor environments exposed to moisture.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Load-Bearing Options</h3>
                    <p class="card-text">Selection can be made according to expected loading and site conditions. Load selection should always be based on the actual site condition and expected service requirement.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Slip-Resistant Surface</h3>
                    <p class="card-text">Supports safer access when properly installed and maintained. The surface and overall construction can support practical day-to-day use around the access point.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Double-Seal Options</h3>
                    <p class="card-text">Suitable configurations can provide enhanced sealing where required. Available configurations help project teams coordinate the cover with chamber dimensions and site layout.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Locking Arrangements</h3>
                    <p class="card-text">Certain cover designs can incorporate locking systems for controlled access. These details can improve convenience while maintaining controlled access to the underground service area.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Non-Brittle Construction</h3>
                    <p class="card-text">Composite construction is designed to provide practical durability in service. Regular inspection and correct installation remain important for dependable long-term performance.</p>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Benefits</h2>
            <div class="grid-cards">
                <div class="card">
                    <h3 class="card-title">Easy Site Handling</h3>
                    <p class="card-text">Lower weight can reduce effort during delivery, positioning and removal. This can make day-to-day project work more convenient for installation and maintenance teams.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Reduced Corrosion Maintenance</h3>
                    <p class="card-text">The rust-free nature of FRP can lower the need for corrosion-related treatment. Over the service period, this can help reduce avoidable maintenance effort related to the surrounding environment.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Suitable for Wet Conditions</h3>
                    <p class="card-text">Useful for drainage and sewerage locations exposed to moisture. It supports practical operation while keeping inspection and service access available when required.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Convenient Inspection</h3>
                    <p class="card-text">Easier handling can support routine access for maintenance teams. This is useful for projects where moisture, outdoor exposure or demanding service conditions are expected.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Security Advantage</h3>
                    <p class="card-text">Low scrap value compared with metal can help discourage theft. The combination can support a more practical solution than a heavier conventional component in suitable applications.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Application Flexibility</h3>
                    <p class="card-text">Different sizes, shapes and load classes support varied projects. Project teams can select the configuration according to the actual site, chamber and loading requirement.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Neat Installation</h3>
                    <p class="card-text">A properly selected cover provides a clean and functional chamber finish. A clean, purpose-designed installation can contribute to a professional finish around the service area.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Long-Term Practicality</h3>
                    <p class="card-text">Correctly selected and installed FRP covers are intended for dependable service. Correct specification and installation help the product deliver its intended performance over its working life.</p>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Frequently Asked Question</h2>
            <div class="faq-container">
                <details class="faq-item">
                    <summary class="faq-question">What makes an FRP manhole cover different?</summary>
                    <p class="faq-answer">It combines Fibre Reinforced Polymer construction with lighter handling and corrosion resistance.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Can FRP manhole covers be used in drainage areas?</summary>
                    <p class="faq-answer">Yes. They are suitable for drainage and sewerage access when correctly specified.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">How is load capacity selected?</summary>
                    <p class="faq-answer">Load capacity should be selected according to the location, expected traffic and project requirements.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Are FRP covers difficult to maintain?</summary>
                    <p class="faq-answer">They generally require less rust-related maintenance, while routine inspection and cleaning remain important.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Can the covers be supplied in different sizes?</summary>
                    <p class="faq-answer">Yes. Selection can be based on the chamber opening, shape and application.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">What load class should be selected?</summary>
                    <p class="faq-answer">The load class should be selected after reviewing the installation location, expected traffic or service loading and the project specification. A correct match between the product and site condition is important for dependable performance.</p>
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
