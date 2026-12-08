const fs = require('fs');
const path = require('path');

const aboutPath = path.join(__dirname, 'about', 'index.html');
const newDir = path.join(__dirname, 'recessed-manhole-covers-manufacturer-in-hyderabad');
if (!fs.existsSync(newDir)){
    fs.mkdirSync(newDir, { recursive: true });
}
const newPath = path.join(newDir, 'index.html');

let html = fs.readFileSync(aboutPath, 'utf8');

// Replace title and meta description
html = html.replace(/<title>.*?<\/title>/, '<title>Recessed Manhole Cover Manufacturer in Hyderabad | FibroDrain</title>');
html = html.replace(/<meta name="description" content=".*?"\/>/, '<meta name="description" content="FibroDrain supplies recessed manhole covers in Hyderabad with a recessed top section that can accommodate compatible finishing material."/>');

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
                <span class="breadcrumb-current">Recessed Manhole Cover Manufacturer in Hyderabad</span>
            </div>
        </section>
        
        <section class="hero-section">
            <h1 class="hero-title">Recessed Manhole Cover Manufacturer in Hyderabad</h1>
            <p class="hero-subtitle">Finished floors and paved areas often require access to underground chambers without creating an obvious break in the surrounding surface. This is particularly relevant in residential, commercial and public developments where appearance and practical maintenance both need to be considered.</p>
        </section>
        
        <section class="content-section">
            <div class="text-block">
                <p>FibroDrain supplies recessed manhole covers in Hyderabad with a recessed top section that can accommodate compatible finishing material. These covers provide a practical access solution while helping the chamber opening integrate with the surrounding finished area.</p>
                <p>The recessed top provides space for suitable tiles, concrete or other compatible surface material. This allows the access point to visually integrate with the surrounding area while retaining access for inspection and maintenance. For contractors, consultants and project owners, this can make material selection more straightforward when site access and maintenance are part of the planning.</p>
                <p>As with any access cover, selection should consider the opening size, recess requirement, installation method and expected loading. The finished surface and cover should work together as part of the overall installation. FibroDrain approaches these requirements with practical product selection rather than using the same specification for every installation.</p>
            </div>

            <h2 class="section-heading">What is Recessed Manhole Cover?</h2>
            <div class="text-block">
                <p>A recessed manhole cover has a recessed top section designed to accommodate compatible finishing material such as tiles or concrete. This allows the access cover to sit more naturally within a finished floor or paved surface.</p>
            </div>
            
            <h2 class="section-heading">Why Choose Recessed Manhole Covers?</h2>
            <div class="text-block">
                <p>FibroDrain supplies recessed manhole covers in different shapes and load capacities for suitable residential, commercial and public applications. The cover can be selected according to the surrounding finish, access requirement and expected loading.</p>
                <p>The main advantage is visual integration. Instead of leaving a contrasting cover surface, suitable tiles or finishing material can be placed within the recess to blend with the surrounding floor. The cover still provides access when maintenance is required. This makes the material useful for projects where the cover may remain exposed to damp conditions for long periods.</p>
                <p>FibroDrain offers recessed cover solutions in different configurations and load capacities. The correct product should be selected according to the opening, surface type, loading and project requirements. The final selection should follow the project drawing, chamber dimensions, expected loading and installation conditions.</p>
            </div>
            
            <h2 class="section-heading">Applications</h2>
            <div class="app-list">
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Commercial Buildings</h3>
                        <p class="app-text">Suitable for finished floors in offices, retail spaces and commercial developments. The cover can be selected to suit the chamber location, access frequency and surrounding surface.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Residential Projects</h3>
                        <p class="app-text">Useful in apartments, housing developments and landscaped residential areas. Correct sizing and load selection help the product work effectively with the overall project design.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Public Spaces</h3>
                        <p class="app-text">Can be considered for suitable paved and finished public areas. It is suitable where regular inspection access is required without making routine handling unnecessarily difficult.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Malls & Similar Facilities</h3>
                        <p class="app-text">Useful where access points need to coordinate with decorative flooring. The application should be reviewed for traffic, moisture, installation depth and expected service conditions.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Paved Areas</h3>
                        <p class="app-text">Can be integrated with suitable paving or surface materials. Project teams can specify the configuration according to the purpose of the chamber and the available opening.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Inspection Chambers</h3>
                        <p class="app-text">Provides access to underground chambers while supporting a neat finished surface. Proper installation helps maintain alignment, stability and convenient access throughout the service period.</p>
                    </div>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Salient Features</h2>
            <div class="grid-cards">
                <div class="card">
                    <h3 class="card-title">Recessed Top</h3>
                    <p class="card-text">Provides space for compatible tiles, concrete or other finishing material. This supports dependable performance when the product is correctly specified for the intended location.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">FRP Composite Construction</h3>
                    <p class="card-text">Offers practical strength with lighter handling. The design is intended to make routine site handling more practical for installation and maintenance teams.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Lightweight Design</h3>
                    <p class="card-text">Supports easier positioning and future access. This characteristic is especially useful in drainage, underground and outdoor environments exposed to moisture.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Load Capacity Options</h3>
                    <p class="card-text">Allows selection according to the intended location. Load selection should always be based on the actual site condition and expected service requirement.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Multiple Shapes & Sizes</h3>
                    <p class="card-text">Can be selected to suit suitable chamber openings. The surface and overall construction can support practical day-to-day use around the access point.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Neat Surface Integration</h3>
                    <p class="card-text">Helps the finished cover blend with surrounding flooring. Available configurations help project teams coordinate the cover with chamber dimensions and site layout.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Corrosion Resistance</h3>
                    <p class="card-text">Suitable for damp or outdoor areas without conventional metal rust. These details can improve convenience while maintaining controlled access to the underground service area.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Maintenance Access</h3>
                    <p class="card-text">Retains practical access to the chamber below. Regular inspection and correct installation remain important for dependable long-term performance.</p>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Benefits</h2>
            <div class="grid-cards">
                <div class="card">
                    <h3 class="card-title">Improved Appearance</h3>
                    <p class="card-text">The recess can accommodate matching surface material for a cleaner overall finish. This can make day-to-day project work more convenient for installation and maintenance teams.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Easier Handling</h3>
                    <p class="card-text">Lower weight can make installation and maintenance access more convenient. Over the service period, this can help reduce avoidable maintenance effort related to the surrounding environment.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Reduced Corrosion Concerns</h3>
                    <p class="card-text">FRP resists conventional ferrous-metal rusting. It supports practical operation while keeping inspection and service access available when required.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Suitable for Finished Areas</h3>
                    <p class="card-text">Useful where visual continuity is important. This is useful for projects where moisture, outdoor exposure or demanding service conditions are expected.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Maintenance Convenience</h3>
                    <p class="card-text">The cover remains removable for inspection and service work. The combination can support a more practical solution than a heavier conventional component in suitable applications.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Flexible Specification</h3>
                    <p class="card-text">Different dimensions and load classes support varied applications. Project teams can select the configuration according to the actual site, chamber and loading requirement.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Long-Term Practicality</h3>
                    <p class="card-text">A properly selected cover can provide durable access service. A clean, purpose-designed installation can contribute to a professional finish around the service area.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Project Coordination</h3>
                    <p class="card-text">The recessed design can be planned alongside the surrounding flooring or paving. Correct specification and installation help the product deliver its intended performance over its working life.</p>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Frequently Asked Question</h2>
            <div class="faq-container">
                <details class="faq-item">
                    <summary class="faq-question">Q1.What is a recessed manhole cover?</summary>
                    <p class="faq-answer">It is a manhole cover with a recessed top designed to accommodate compatible surface finishing material.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Q2.Where are recessed covers used?</summary>
                    <p class="faq-answer">They are commonly considered for finished floors, paved areas, residential and commercial projects.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Q3.Can tiles be placed in the recess?</summary>
                    <p class="faq-answer">Suitable tiles or other compatible materials can be used according to the cover design and installation requirement.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Q4.Why choose a recessed FRP cover?</summary>
                    <p class="faq-answer">It combines practical access with the ability to blend the cover into the surrounding surface.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Q5.How should it be selected?</summary>
                    <p class="faq-answer">Check opening dimensions, recess requirements, loading, surface finish and installation conditions.</p>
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
