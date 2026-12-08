const fs = require('fs');
const path = require('path');

const aboutPath = path.join(__dirname, 'about', 'index.html');
const newDir = path.join(__dirname, 'frp-gratings-manufacturer-in-bangalore');
if (!fs.existsSync(newDir)){
    fs.mkdirSync(newDir, { recursive: true });
}
const newPath = path.join(newDir, 'index.html');

let html = fs.readFileSync(aboutPath, 'utf8');

// Replace title and meta description
html = html.replace(/<title>.*?<\/title>/, '<title>FRP Grating Manufacturer in Bangalore | FibroDrain</title>');
html = html.replace(/<meta name="description" content=".*?"\/>/, '<meta name="description" content="FibroDrain manufactures FRP grating in Bangalore for suitable industrial, utility, drainage and infrastructure applications."/>');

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
                <span class="breadcrumb-current">FRP Grating Manufacturer in Bangalore</span>
            </div>
        </section>
        
        <section class="hero-section">
            <h1 class="hero-title">FRP Grating Manufacturer in Bangalore</h1>
            <p class="hero-subtitle">Industrial and infrastructure projects in Bangalore often require durable access surfaces for walkways, platforms, drainage areas and service trenches. In locations exposed to moisture or corrosive conditions, material selection becomes an important part of long-term maintenance planning.</p>
        </section>
        
        <section class="content-section">
            <div class="text-block">
                <p>FibroDrain manufactures FRP grating in Bangalore for suitable industrial, utility, drainage and infrastructure applications. FRP grating provides a practical combination of strength, lighter handling and corrosion resistance for areas where reliable access is required.</p>
                <p>Grating may be used for walkways, platforms, trenches and service areas. In locations exposed to water or demanding operating conditions, FRP can offer practical advantages over conventional metal grating. For contractors, consultants and project owners, this can make material selection more straightforward when site access and maintenance are part of the planning.</p>
                <p>The right grating should be selected according to span, support arrangement, expected loading and environment. FibroDrain focuses on application-based FRP solutions rather than treating every installation in the same way. FibroDrain approaches these requirements with practical product selection rather than using the same specification for every installation.</p>
            </div>

            <h2 class="section-heading">What is FRP Grating?</h2>
            <div class="text-block">
                <p>FRP grating is a structural composite surface made from Fibre Reinforced Polymer, with reinforcing fibres and resin forming the basis of its construction. It is used for suitable walkways, platforms, trenches and service access areas.</p>
            </div>
            
            <h2 class="section-heading">Why Choose FRP Gratings?</h2>
            <div class="text-block">
                <p>FibroDrain manufactures FRP grating for industrial, utility, drainage and infrastructure applications. It can be considered where a durable access surface with lighter handling and corrosion resistance is preferred, subject to the requirements of the installation.</p>
                <p>One of the key reasons to consider FRP is corrosion resistance. In wet, damp or chemically demanding areas, conventional metal grating may require protective coatings and maintenance. FRP avoids conventional ferrous-metal rusting. This makes the material useful for projects where the cover may remain exposed to damp conditions for long periods.</p>
                <p>FRP is also comparatively lightweight, which can simplify transportation, cutting where applicable, positioning and installation. The grating must nevertheless be specified for the actual load and support condition of the project. The final selection should follow the project drawing, chamber dimensions, expected loading and installation conditions.</p>
            </div>
            
            <h2 class="section-heading">Applications</h2>
            <div class="app-list">
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Industrial Walkways</h3>
                        <p class="app-text">Used for access and maintenance walkways in suitable industrial areas. The cover can be selected to suit the chamber location, access frequency and surrounding surface.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Platforms</h3>
                        <p class="app-text">Suitable for service platforms where the specified loading and support are appropriate. Correct sizing and load selection help the product work effectively with the overall project design.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Drainage Channels</h3>
                        <p class="app-text">Can be used over drainage channels to maintain access while covering the opening. It is suitable where regular inspection access is required without making routine handling unnecessarily difficult.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Cable Trenches</h3>
                        <p class="app-text">Provides a removable surface over suitable cable and service trenches. The application should be reviewed for traffic, moisture, installation depth and expected service conditions.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Utility Areas</h3>
                        <p class="app-text">Useful around service installations where moisture and corrosion resistance matter. Project teams can specify the configuration according to the purpose of the chamber and the available opening.</p>
                    </div>
                </div>
                <div class="app-item">
                    <div class="app-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div class="app-content">
                        <h3 class="app-title">Water-Exposed Locations</h3>
                        <p class="app-text">Can be considered for areas frequently exposed to water or damp conditions. Proper installation helps maintain alignment, stability and convenient access throughout the service period.</p>
                    </div>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Salient Features</h2>
            <div class="grid-cards">
                <div class="card">
                    <h3 class="card-title">FRP Composite Construction</h3>
                    <p class="card-text">Provides a practical combination of strength, durability and lighter handling. This supports dependable performance when the product is correctly specified for the intended location.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Corrosion Resistance</h3>
                    <p class="card-text">Suitable for wet and corrosive environments without conventional metal rusting. The design is intended to make routine site handling more practical for installation and maintenance teams.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Lightweight Design</h3>
                    <p class="card-text">Supports easier transportation, positioning and installation. This characteristic is especially useful in drainage, underground and outdoor environments exposed to moisture.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Durable Surface</h3>
                    <p class="card-text">Designed for regular access and service use when correctly specified. Load selection should always be based on the actual site condition and expected service requirement.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Load-Based Selection</h3>
                    <p class="card-text">Grating should be selected according to span, support and expected loading. The surface and overall construction can support practical day-to-day use around the access point.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Low Maintenance Requirement</h3>
                    <p class="card-text">Corrosion resistance can reduce the need for rust-prevention treatment. Available configurations help project teams coordinate the cover with chamber dimensions and site layout.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Versatile Application</h3>
                    <p class="card-text">Suitable for industrial, drainage, utility and infrastructure settings. These details can improve convenience while maintaining controlled access to the underground service area.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Neat Finish</h3>
                    <p class="card-text">Provides a clean and functional surface over suitable service areas. Regular inspection and correct installation remain important for dependable long-term performance.</p>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Benefits</h2>
            <div class="grid-cards">
                <div class="card">
                    <h3 class="card-title">Easy Handling</h3>
                    <p class="card-text">Lower weight can reduce manual handling effort during installation. This can make day-to-day project work more convenient for installation and maintenance teams.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Corrosion-Free Advantage</h3>
                    <p class="card-text">Useful where water, humidity or corrosive conditions affect conventional metal. Over the service period, this can help reduce avoidable maintenance effort related to the surrounding environment.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Lower Maintenance</h3>
                    <p class="card-text">Less rust-related treatment can simplify routine upkeep. It supports practical operation while keeping inspection and service access available when required.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Convenient Installation</h3>
                    <p class="card-text">Lighter components can be easier to position on prepared supports. This is useful for projects where moisture, outdoor exposure or demanding service conditions are expected.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Safe Access Surface</h3>
                    <p class="card-text">A properly specified surface can provide dependable access for service areas. The combination can support a more practical solution than a heavier conventional component in suitable applications.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Long-Term Practicality</h3>
                    <p class="card-text">FRP can offer durable service when correctly selected for the load and environment. Project teams can select the configuration according to the actual site, chamber and loading requirement.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Application Flexibility</h3>
                    <p class="card-text">Suitable for multiple industrial, utility and drainage requirements. A clean, purpose-designed installation can contribute to a professional finish around the service area.</p>
                </div>
                <div class="card">
                    <h3 class="card-title">Reduced Replacement Concerns</h3>
                    <p class="card-text">Resistance to corrosion can support longer service performance in demanding areas. Correct specification and installation help the product deliver its intended performance over its working life.</p>
                </div>
            </div>
            
            <h2 class="section-heading" style="margin-top: 60px;">Frequently Asked Question</h2>
            <div class="faq-container">
                <details class="faq-item">
                    <summary class="faq-question">What is FRP grating?</summary>
                    <p class="faq-answer">It is a Fibre Reinforced Polymer composite grating used for suitable walkways, platforms, trenches and service areas.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Why choose FRP grating over metal?</summary>
                    <p class="faq-answer">FRP offers lighter handling and corrosion resistance, which can be useful in wet or demanding environments.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Where can FRP grating be used?</summary>
                    <p class="faq-answer">It can be used for industrial walkways, platforms, drainage channels and service trenches.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">How is grating selected?</summary>
                    <p class="faq-answer">Consider span, support arrangement, expected loading and environmental conditions.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Does FRP grating require maintenance?</summary>
                    <p class="faq-answer">Routine inspection is still required, but corrosion resistance can reduce rust-related maintenance.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">What load class should be selected?</summary>
                    <p class="faq-answer">The load class should be selected after reviewing the installation location, expected traffic or service loading and the project specification.</p>
                </details>
                
                <details class="faq-item">
                    <summary class="faq-question">Is installation important for FRP products?</summary>
                    <p class="faq-answer">Yes. The frame, support, level and surrounding construction should be prepared correctly so the cover or chamber works as intended. Proper installation also supports convenient future inspection and maintenance.</p>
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
