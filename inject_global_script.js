const fs = require('fs');
const path = require('path');

const observerScriptContent = `
const locationsHTML = \`
<style>
.locations-section {
    background-color: #FDF9F5;
    color: #333;
    font-family: 'Raleway', system-ui, -apple-system, sans-serif;
    margin-top: 40px;
    border-top: 1px solid #eaeaea;
    border-bottom: 1px solid #eaeaea;
}
.locations-header {
    text-align: center;
    padding: 20px;
    font-size: 1.5rem;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-bottom: 1px solid #eaeaea;
    color: #1e293b;
    transition: color 0.3s ease;
}
.locations-header:hover {
    color: #FF7A00;
}
.locations-header svg {
    transition: transform 0.3s ease;
}
.locations-header.active svg {
    transform: rotate(180deg);
}
.locations-content {
    display: none;
    padding: 40px 20px;
    max-width: 1200px;
    margin: 0 auto;
}
.locations-content.active {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 30px;
}
.location-column h4 {
    font-size: 1.25rem;
    font-weight: 700;
    margin-bottom: 20px;
    color: #1e293b;
    border-bottom: 2px solid #FF7A00;
    padding-bottom: 8px;
    display: inline-block;
}
.location-column ul {
    list-style: none;
    padding: 0;
    margin: 0;
}
.location-column li {
    margin-bottom: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid #eaeaea;
}
.location-column li:last-child {
    border-bottom: none;
}
.location-column a {
    color: #475569;
    text-decoration: none;
    font-size: 0.95rem;
    transition: color 0.3s ease;
}
.location-column a:hover {
    color: #FF7A00;
}
</style>
<section class="locations-section">
    <div class="locations-header" onclick="document.getElementById('loc-content').classList.toggle('active'); this.classList.toggle('active');">
        Locations 
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <div id="loc-content" class="locations-content">
        <div class="location-column">
            <h4>Pune</h4>
            <ul>
                <li><a href="/frp-covers-manufacturer-in-pune/">» FRP Covers</a></li>
                <li><a href="/manhole-covers-manufacturer-in-pune/">» Manhole Covers</a></li>
                <li><a href="/frp-manhole-covers-manufacturer-in-pune/">» FRP Manhole Covers</a></li>
                <li><a href="/frp-chamber-covers-manufacturer-in-pune/">» FRP Chamber Covers</a></li>
                <li><a href="/products/frp-gratings-manufacturer-in-pune/">» FRP Gratings</a></li>
                <li><a href="/recessed-manhole-covers-manufacturer-in-pune/">» Recessed Manhole Covers</a></li>
                <li><a href="/air-and-water-tight-manhole-covers-manufacturer-in-pune/">» Air & Water Tight Manhole Covers</a></li>
            </ul>
        </div>
        <div class="location-column">
            <h4>Bangalore</h4>
            <ul>
                <li><a href="/frp-covers-manufacturer-in-bangalore/">» FRP Covers</a></li>
                <li><a href="/manhole-covers-manufacturer-in-bangalore/">» Manhole Covers</a></li>
                <li><a href="/frp-manhole-covers-manufacturer-in-bangalore/">» FRP Manhole Covers</a></li>
                <li><a href="/frp-chamber-covers-manufacturer-in-bangalore/">» FRP Chamber Covers</a></li>
                <li><a href="/frp-gratings-manufacturer-in-bangalore/">» FRP Gratings</a></li>
                <li><a href="/recessed-manhole-covers-manufacturer-in-bangalore/">» Recessed Manhole Covers</a></li>
                <li><a href="/air-and-water-tight-manhole-covers-manufacturer-in-bangalore/">» Air & Water Tight Manhole Covers</a></li>
            </ul>
        </div>
        <div class="location-column">
            <h4>Hyderabad</h4>
            <ul>
                <li><a href="/frp-covers-manufacturer-in-hyderabad/">» FRP Covers</a></li>
                <li><a href="/manhole-covers-manufacturer-in-hyderabad/">» Manhole Covers</a></li>
                <li><a href="/frp-manhole-covers-manufacturer-in-hyderabad/">» FRP Manhole Covers</a></li>
                <li><a href="/frp-chamber-covers-manufacturer-in-hyderabad/">» FRP Chamber Covers</a></li>
                <li><a href="/frp-gratings-manufacturer-in-hyderabad/">» FRP Gratings</a></li>
                <li><a href="/recessed-manhole-covers-manufacturer-in-hyderabad/">» Recessed Manhole Covers</a></li>
                <li><a href="/air-and-water-tight-manhole-covers-manufacturer-in-hyderabad/">» Air & Water Tight Manhole Covers</a></li>
            </ul>
        </div>
    </div>
</section>
\`;

function checkAndInjectLocations() {
    if (window.location.pathname.includes('/products/frp-manhole-cover-with-frame')) {
        if (!document.querySelector('.locations-section')) {
            const main = document.querySelector('main');
            if (main) {
                const section = document.createElement('div');
                section.innerHTML = locationsHTML;
                main.appendChild(section);
            }
        }
        
        // Ensure the H1 and Image stay visible if React hydration runs
        const h1 = document.querySelector('h1');
        if (h1) {
            h1.style.opacity = '1';
            h1.style.transform = 'none';
        }
        const imgWrapper = document.querySelector('.ThermodrainProductPage-module__KeAhWa__imageWrapper');
        if (imgWrapper) {
            const imgDiv = imgWrapper.querySelector('div');
            if(imgDiv && imgDiv.style.opacity === '0') {
               imgDiv.style.opacity = '1';
            }
        }
    }
}

// Observe DOM for Next.js client-side navigation
const observer = new MutationObserver(() => {
    checkAndInjectLocations();
});
observer.observe(document.body || document.documentElement, { subtree: true, childList: true });
checkAndInjectLocations();
`;

fs.writeFileSync(path.join(__dirname, 'custom_locations_observer.js'), observerScriptContent, 'utf8');

function processHtmlFiles(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory() && !fullPath.includes('node_modules') && !fullPath.includes('.git') && !fullPath.includes('_next')) {
            processHtmlFiles(fullPath);
        } else if (file.endsWith('.html')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            if (!content.includes('custom_locations_observer.js')) {
                content = content.replace('</head>', '<script src="/custom_locations_observer.js"></script></head>');
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log('Injected into:', fullPath);
            }
        }
    }
}

processHtmlFiles(__dirname);
console.log('Global script injection complete.');
