const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, 'products/frp-manhole-cover-with-frame/index.html');
let content = fs.readFileSync(targetFile, 'utf8');

const newSection = `
<style>
.locations-section {
    background-color: #3b4282;
    color: white;
    font-family: 'Raleway', system-ui, -apple-system, sans-serif;
    margin-top: 40px;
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
    border-bottom: 1px solid rgba(255,255,255,0.1);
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
    color: white;
}
.location-column ul {
    list-style: none;
    padding: 0;
    margin: 0;
}
.location-column li {
    margin-bottom: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(255,255,255,0.1);
}
.location-column li:last-child {
    border-bottom: none;
}
.location-column a {
    color: #cbd5e1;
    text-decoration: none;
    font-size: 0.95rem;
    transition: color 0.3s ease;
}
.location-column a:hover {
    color: #F58220;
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
`;

if (!content.includes('locations-section')) {
    content = content.replace('</section></div><!--$--><!--/$--></main>', '</section></div>' + newSection + '<!--$--><!--/$--></main>');
    fs.writeFileSync(targetFile, content, 'utf8');
    console.log('Locations section added.');
} else {
    console.log('Locations section already exists.');
}
