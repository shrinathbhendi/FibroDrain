// Inject Chetana-style floating dock styles
(function() {
    let style = document.getElementById('fibro-floating-styles');
    if (!style) {
        style = document.createElement('style');
        style.id = 'fibro-floating-styles';
        document.head.appendChild(style);
    }
    style.textContent = `
/* CHETANA STYLE DOCKED FLOATING DOCK */
#fibroFloatingDock,
.fibro-floating-dock {
  position: fixed !important;
  right: 0 !important;
  top: 50% !important;
  bottom: auto !important;
  transform: translateY(-50%) !important;
  z-index: 99999 !important;
  background-color: #ffffff !important;
  padding: 14px 8px !important;
  border-top-left-radius: 30px !important;
  border-bottom-left-radius: 30px !important;
  border-top-right-radius: 0 !important;
  border-bottom-right-radius: 0 !important;
  box-shadow: -5px 0 25px rgba(0, 0, 0, 0.15) !important;
  border: none !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  gap: 10px !important;
  margin: 0 !important;
}

/* Hide any duplicate React wrapper or old elements */
div.FloatingButtons-module__ERG-XG__wrapper,
.FloatingButtons-module__ERG-XG__wrapper:not(#fibroFloatingDock),
.FloatingButtons-module__ERG-XG__verticalLabel,
button.FloatingButtons-module__ERG-XG__topButton,
a.FloatingButtons-module__ERG-XG__button,
button.FloatingButtons-module__ERG-XG__button {
  display: none !important;
  visibility: hidden !important;
  opacity: 0 !important;
  pointer-events: none !important;
  width: 0 !important;
  height: 0 !important;
}

#fibroFloatingDock .fibro-floating-btn {
  display: flex !important;
  visibility: visible !important;
  opacity: 1 !important;
  pointer-events: auto !important;
}

.fibro-floating-btn {
  width: 42px !important;
  height: 42px !important;
  border-radius: 50% !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  position: relative !important;
  cursor: pointer !important;
  text-decoration: none !important;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12) !important;
  transition: transform 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease !important;
  border: none !important;
  outline: none !important;
  padding: 0 !important;
}

.fibro-floating-btn:hover {
  transform: scale(1.08) !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2) !important;
}

/* Golden Amber Mail Button */
.fibro-btn-mail {
  background-color: #F4A500 !important;
  color: #000000 !important;
}
.fibro-btn-mail:hover {
  background-color: #E59400 !important;
}

/* Golden Amber Phone Button */
.fibro-btn-phone {
  background-color: #F4A500 !important;
  color: #000000 !important;
}
.fibro-btn-phone:hover {
  background-color: #E59400 !important;
}

/* WhatsApp Green Button */
.fibro-btn-whatsapp {
  background-color: #25D366 !important;
  color: #ffffff !important;
}
.fibro-btn-whatsapp:hover {
  background-color: #20ba5a !important;
}

.fibro-floating-tooltip {
  position: absolute !important;
  right: 50px !important;
  background: #0f0f0f !important;
  color: #ffffff !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  font-family: 'Poppins', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
  padding: 6px 12px !important;
  border-radius: 8px !important;
  border: 1px solid rgba(244, 165, 0, 0.35) !important;
  white-space: nowrap !important;
  opacity: 0 !important;
  pointer-events: none !important;
  transform: translateX(8px) !important;
  transition: opacity 0.25s ease, transform 0.25s ease !important;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35) !important;
  z-index: 100000 !important;
}

.fibro-floating-btn:hover .fibro-floating-tooltip {
  opacity: 1 !important;
  transform: translateX(0) !important;
}

/* Bottom-right scroll-to-top button */
.fibro-scroll-top-btn {
  position: fixed !important;
  bottom: 25px !important;
  right: 25px !important;
  width: 44px !important;
  height: 44px !important;
  border-radius: 50% !important;
  background-color: #111827 !important;
  color: #ffffff !important;
  border: none !important;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25) !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  cursor: pointer !important;
  z-index: 99998 !important;
  opacity: 0 !important;
  visibility: hidden !important;
  transform: translateY(12px) !important;
  transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease, background-color 0.2s ease !important;
}

.fibro-scroll-top-btn.visible {
  opacity: 1 !important;
  visibility: visible !important;
  transform: translateY(0) !important;
}

.fibro-scroll-top-btn:hover {
  background-color: #F4A500 !important;
  transform: translateY(-3px) !important;
}

html, body {
  overflow-x: hidden !important;
  max-width: 100% !important;
}

@media (max-width: 768px) {
  #fibroFloatingDock,
  .fibro-floating-dock {
    top: auto !important;
    bottom: 72px !important;
    transform: none !important;
    padding: 8px 5px !important;
    border-top-left-radius: 20px !important;
    border-bottom-left-radius: 20px !important;
    gap: 6px !important;
  }
  #fibroFloatingDock .fibro-floating-btn,
  .fibro-floating-btn {
    width: 34px !important;
    height: 34px !important;
  }
  .fibro-floating-tooltip {
    display: none !important;
  }
  .fibro-scroll-top-btn {
    bottom: 18px !important;
    right: 14px !important;
    width: 38px !important;
    height: 38px !important;
  }
}

/* Footer Google Review Button */
.fibro-footer-google-review-wrap {
  margin-top: 18px !important;
  display: flex !important;
  justify-content: flex-start !important;
}
.fibro-footer-google-review-btn {
  display: inline-flex !important;
  align-items: center !important;
  gap: 10px !important;
  background-color: #ffffff !important;
  color: #1f2937 !important;
  border: 1px solid rgba(255, 255, 255, 0.25) !important;
  border-radius: 999px !important;
  padding: 10px 18px !important;
  font-family: 'Poppins', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
  font-size: 0.9rem !important;
  font-weight: 600 !important;
  text-decoration: none !important;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25) !important;
  transition: transform 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease !important;
}
.fibro-footer-google-review-btn:hover {
  transform: translateY(-3px) !important;
  background-color: #fff7ed !important;
  box-shadow: 0 6px 20px rgba(245, 130, 32, 0.35) !important;
}
.fibro-footer-google-stars {
  color: #fbbc05 !important;
  font-size: 0.9rem !important;
  letter-spacing: 1px !important;
  line-height: 1 !important;
}
@media (max-width: 768px) {
  .fibro-footer-google-review-wrap {
    justify-content: center !important;
  }
}
/* Clean Single-Line Navbar & Get Quote CTA */
.navbar-module__aA2Bwq__navbar {
  gap: 24px !important;
  padding: 0 36px !important;
  min-height: 74px !important;
  box-sizing: border-box !important;
}
.navbar-module__aA2Bwq__logo {
  flex-shrink: 0 !important;
  display: flex !important;
  align-items: center !important;
}
.navbar-module__aA2Bwq__logo img {
  height: 64px !important;
  width: auto !important;
}
.navbar-module__aA2Bwq__navLinks {
  align-items: center !important;
  justify-content: flex-end !important;
  flex-wrap: nowrap !important;
  gap: 18px !important;
  margin: 0 !important;
  padding: 0 !important;
}
.navbar-module__aA2Bwq__navLinks li {
  flex-shrink: 0 !important;
}
.navbar-module__aA2Bwq__navLinks > li > a {
  white-space: nowrap !important;
  font-size: 14px !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 4px !important;
}
.navbar-module__aA2Bwq__navLinks > li > a.fibro-nav-quote-btn,
.fibro-nav-quote-btn {
  background: linear-gradient(135deg, #f58220 0%, #e06d0b 100%) !important;
  color: #ffffff !important;
  padding: 9px 18px !important;
  border-radius: 999px !important;
  font-size: 14px !important;
  font-weight: 600 !important;
  line-height: 1.2 !important;
  white-space: nowrap !important;
  box-shadow: 0 4px 12px rgba(245, 130, 32, 0.3) !important;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease !important;
}
.navbar-module__aA2Bwq__navLinks > li > a.fibro-nav-quote-btn:hover,
.fibro-nav-quote-btn:hover {
  background: linear-gradient(135deg, #ff9030 0%, #f58220 100%) !important;
  color: #ffffff !important;
  transform: translateY(-1px) !important;
  box-shadow: 0 6px 16px rgba(245, 130, 32, 0.42) !important;
}
/* Sleek Mega-Menu & Dropdown Redesign */
.navbar-module__aA2Bwq__dropdownMenu {
  border-radius: 16px !important;
  border: 1px solid #e2e8f0 !important;
  border-top: 3px solid #f58220 !important;
  background: #ffffff !important;
  padding: 8px !important;
  box-shadow: 0 22px 52px rgba(15, 23, 42, 0.18) !important;
  gap: 4px !important;
}
.navbar-module__aA2Bwq__dropdownMenu > li > a {
  border-radius: 10px !important;
  padding: 9px 14px !important;
  font-size: 13.5px !important;
  font-weight: 600 !important;
  color: #1e293b !important;
  transition: all 0.2s ease !important;
}
.navbar-module__aA2Bwq__dropdownMenu > li > a:hover {
  background: #fff7ed !important;
  color: #c2410c !important;
}
.navbar-module__aA2Bwq__navLinks li:hover > .navbar-module__aA2Bwq__dropdownMenu:has(> li > a[href="/product/"]) {
  display: grid !important;
}
.navbar-module__aA2Bwq__dropdownMenu:has(> li > a[href="/product/"]) {
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 8px !important;
  width: 650px !important;
  max-width: 92vw !important;
  padding: 14px !important;
  left: 50% !important;
  transform: translateX(-30%) !important;
}
.navbar-module__aA2Bwq__dropdownMenu:has(> li > a[href="/product/"]) > li:first-child {
  grid-column: 1 / -1 !important;
  margin-bottom: 2px !important;
}
.navbar-module__aA2Bwq__dropdownMenu:has(> li > a[href="/product/"]) > li:first-child > a {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%) !important;
  color: #ffffff !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  border-left: 4px solid #f58220 !important;
  border-radius: 12px !important;
  padding: 11px 16px !important;
  font-size: 14px !important;
  font-weight: 700 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
}
.navbar-module__aA2Bwq__dropdownMenu:has(> li > a[href="/product/"]) > li:first-child > a::after {
  content: "View Complete Range →";
  color: #ff9c42;
  font-size: 12px;
  font-weight: 700;
}
.navbar-module__aA2Bwq__dropdownMenu:has(> li > a[href="/product/"]) > li:first-child > a:hover {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%) !important;
  color: #ffffff !important;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.24) !important;
}
.navbar-module__aA2Bwq__dropdownMenu:has(> li > a[href="/product/"]) > li:not(:first-child) > a {
  display: flex !important;
  align-items: center !important;
  gap: 10px !important;
  background: #f8fafc !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 10px !important;
  padding: 10px 12px !important;
  color: #0f172a !important;
  font-size: 13px !important;
  font-weight: 600 !important;
  line-height: 1.35 !important;
  height: 100% !important;
}
.navbar-module__aA2Bwq__dropdownMenu:has(> li > a[href="/product/"]) > li:not(:first-child) > a::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: #f58220;
  flex-shrink: 0;
}
.navbar-module__aA2Bwq__dropdownMenu:has(> li > a[href="/product/"]) > li:not(:first-child) > a:hover {
  background: #fff7ed !important;
  border-color: #f58220 !important;
  color: #c2410c !important;
  transform: translateX(3px) !important;
  box-shadow: 0 4px 12px rgba(245, 130, 32, 0.14) !important;
}
@media (max-width: 960px) {
  .navbar-module__aA2Bwq__dropdownMenu:has(> li > a[href="/product/"]) {
    grid-template-columns: 1fr !important;
    width: 100% !important;
    left: 0 !important;
    transform: none !important;
    padding: 8px !important;
  }
}
@media (min-width: 1600px) {
  .navbar-module__aA2Bwq__navbar { padding: 0 64px !important; gap: 32px !important; }
  .navbar-module__aA2Bwq__logo img { height: 70px !important; }
  .navbar-module__aA2Bwq__navLinks { gap: 24px !important; }
  .navbar-module__aA2Bwq__navLinks > li > a { font-size: 15px !important; }
  .navbar-module__aA2Bwq__navLinks > li > a.fibro-nav-quote-btn,
  .fibro-nav-quote-btn { padding: 10px 20px !important; font-size: 15px !important; }
}
@media (max-width: 1360px) {
  .navbar-module__aA2Bwq__navbar { padding: 0 22px !important; gap: 14px !important; }
  .navbar-module__aA2Bwq__logo img { height: 58px !important; }
  .navbar-module__aA2Bwq__navLinks { gap: 12px !important; }
  .navbar-module__aA2Bwq__navLinks > li > a { font-size: 13px !important; }
  .navbar-module__aA2Bwq__navLinks > li > a.fibro-nav-quote-btn,
  .fibro-nav-quote-btn { padding: 8px 14px !important; font-size: 13px !important; }
}
@media (max-width: 1080px) {
  .navbar-module__aA2Bwq__navbar { background: #ffffff !important; padding: 12px 20px !important; }
  .navbar-module__aA2Bwq__logo img { height: 56px !important; }
  .navbar-module__aA2Bwq__menuToggle {
    cursor: pointer !important;
    z-index: 1003 !important;
    flex-direction: column !important;
    justify-content: space-between !important;
    width: 28px !important;
    height: 22px !important;
    display: flex !important;
  }
  .navbar-module__aA2Bwq__menuToggle span {
    background: #111111 !important;
    border-radius: 3px !important;
    height: 3px !important;
    display: block !important;
  }
  .navbar-module__aA2Bwq__navLinks {
    z-index: 1000 !important;
    background: #ffffff !important;
    flex-direction: column !important;
    align-items: stretch !important;
    justify-content: flex-start !important;
    gap: 0 !important;
    width: 260px !important;
    height: 100vh !important;
    padding: 90px 20px 30px !important;
    transition: left 0.4s !important;
    position: fixed !important;
    top: 0 !important;
    left: -280px !important;
    overflow-y: auto !important;
  }
  .navbar-module__aA2Bwq__navLinks.navbar-module__aA2Bwq__active { left: 0 !important; }
  .navbar-module__aA2Bwq__navLinks > li > a {
    justify-content: space-between !important;
    width: 100% !important;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06) !important;
    padding: 14px 16px !important;
    font-size: 15px !important;
  }
  .navbar-module__aA2Bwq__navLinks > li > a.fibro-nav-quote-btn,
  .fibro-nav-quote-btn {
    justify-content: center !important;
    width: 100% !important;
    margin-top: 14px !important;
    border-bottom: none !important;
    padding: 12px 18px !important;
    font-size: 15px !important;
  }
}
/* Top Utility Header Bar */
body {
  padding-top: 36px !important;
}
.navbar-module__aA2Bwq__navbar {
  top: 36px !important;
}
#fibroTopBar,
.fibro-top-bar {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  height: 36px !important;
  background: #0f172a !important;
  border-bottom: 2px solid #f58220 !important;
  color: #f8fafc !important;
  z-index: 1002 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  padding: 0 36px !important;
  box-sizing: border-box !important;
  font-family: 'Poppins', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
  font-size: 12.5px !important;
}
.fibro-top-bar-left,
.fibro-top-bar-right {
  display: flex !important;
  align-items: center !important;
  gap: 16px !important;
}
.fibro-top-marquee-track {
  display: flex !important;
  align-items: center !important;
  gap: 16px !important;
}
.fibro-top-marquee-dup {
  display: none !important;
}
.fibro-top-contact-link {
  display: inline-flex !important;
  align-items: center !important;
  gap: 6px !important;
  color: #f8fafc !important;
  text-decoration: none !important;
  font-weight: 500 !important;
  white-space: nowrap !important;
  transition: color 0.2s ease !important;
}
.fibro-top-contact-link:hover {
  color: #ff9c42 !important;
}
.fibro-top-contact-link svg {
  color: #f58220 !important;
  flex-shrink: 0 !important;
}
.fibro-top-divider {
  width: 1px !important;
  height: 14px !important;
  background: rgba(255, 255, 255, 0.22) !important;
}
.fibro-top-bar-right {
  gap: 10px !important;
}
.fibro-top-social-link {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 24px !important;
  height: 24px !important;
  border-radius: 50% !important;
  background: rgba(255, 255, 255, 0.1) !important;
  color: #ffffff !important;
  text-decoration: none !important;
  transition: background-color 0.2s ease, transform 0.2s ease !important;
}
.fibro-top-social-link:hover {
  background: #f58220 !important;
  color: #ffffff !important;
  transform: translateY(-1px) !important;
}
@media (min-width: 1600px) {
  #fibroTopBar, .fibro-top-bar { padding: 0 64px !important; }
}
@media (max-width: 1360px) {
  #fibroTopBar, .fibro-top-bar { padding: 0 22px !important; }
}
@keyframes fibroTopMarquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@media (max-width: 768px) {
  body { padding-top: 34px !important; }
  .navbar-module__aA2Bwq__navbar { top: 34px !important; }
  #fibroTopBar, .fibro-top-bar { height: 34px !important; padding: 0 10px !important; font-size: 12px !important; gap: 8px !important; }
  .fibro-top-bar-left {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    overflow: hidden !important;
    gap: 0 !important;
    -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 8px, #000 calc(100% - 12px), transparent 100%);
    mask-image: linear-gradient(90deg, transparent 0%, #000 8px, #000 calc(100% - 12px), transparent 100%);
  }
  .fibro-top-marquee-track {
    display: inline-flex !important;
    align-items: center !important;
    gap: 14px !important;
    width: max-content !important;
    animation: fibroTopMarquee 16s linear infinite !important;
    will-change: transform;
  }
  .fibro-top-marquee-track:hover,
  .fibro-top-marquee-track:active {
    animation-play-state: paused !important;
  }
  .fibro-top-marquee-dup {
    display: inline-flex !important;
    align-items: center !important;
    gap: 14px !important;
  }
  .fibro-top-secondary { display: inline-flex !important; }
  .fibro-top-divider.fibro-top-secondary { display: inline-block !important; }
  .fibro-top-bar-right { flex-shrink: 0 !important; gap: 7px !important; }
  .fibro-top-social-link { width: 22px !important; height: 22px !important; }
}
/* Footer Location Map */
.fibro-footer-map-wrap {
  display: flex !important;
  flex-direction: column !important;
  gap: 10px !important;
  margin-top: 8px !important;
}
.fibro-footer-map-wrap iframe {
  width: 100% !important;
  height: 215px !important;
  border: 2px solid rgba(245, 130, 32, 0.55) !important;
  border-radius: 12px !important;
  background: #0f172a !important;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35) !important;
  display: block !important;
}
.fibro-footer-directions-btn {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 6px !important;
  align-self: flex-start !important;
  background: #f58220 !important;
  color: #ffffff !important;
  padding: 8px 16px !important;
  border-radius: 999px !important;
  font-size: 13px !important;
  font-weight: 600 !important;
  text-decoration: none !important;
  box-shadow: 0 4px 12px rgba(245, 130, 32, 0.35) !important;
  transition: background-color 0.2s ease, transform 0.2s ease !important;
}
.fibro-footer-directions-btn:hover {
  background: #e06d0b !important;
  color: #ffffff !important;
  transform: translateY(-1px) !important;
}
/* Product Hero Inline Breadcrumb (Bottom-Left) */
section[class*="Thermodrain"][class*="hero"] {
  position: relative !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  padding-bottom: 56px !important;
}
.fibro-product-hero-breadcrumb {
  position: absolute !important;
  left: 28px !important;
  bottom: 14px !important;
  z-index: 3 !important;
  display: inline-flex !important;
  align-items: center !important;
  flex-wrap: wrap !important;
  justify-content: flex-start !important;
  gap: 8px !important;
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(30, 41, 59, 0.88)) !important;
  border: 1.5px solid rgba(245, 130, 32, 0.55) !important;
  border-radius: 999px !important;
  padding: 5px 16px !important;
  font-size: 13.5px !important;
  font-weight: 500 !important;
  color: #ffffff !important;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.28) !important;
  backdrop-filter: blur(6px) !important;
}
@media (max-width: 768px) {
  section[class*="Thermodrain"][class*="hero"] {
    padding-bottom: 50px !important;
  }
  .fibro-product-hero-breadcrumb {
    left: 14px !important;
    bottom: 12px !important;
    padding: 4px 12px !important;
    font-size: 12px !important;
  }
}
.fibro-product-hero-breadcrumb a {
  color: #ffffff !important;
  text-decoration: none !important;
  font-weight: 600 !important;
}
.fibro-product-hero-breadcrumb a:hover {
  color: #ff9c42 !important;
}
.fibro-product-hero-breadcrumb-sep {
  color: rgba(255, 255, 255, 0.6) !important;
}
.fibro-product-hero-breadcrumb-curr {
  color: #ff9c42 !important;
  font-weight: 700 !important;
}
/* Balanced Full-Width Product Page Layout (Zero Empty Left Column) */
.fibro-prod-redesigned-wrap {
  max-width: 1200px !important;
  margin: 0 auto !important;
  padding: 40px 20px 60px !important;
  box-sizing: border-box !important;
}
.fibro-prod-top-grid {
  display: grid !important;
  grid-template-columns: 420px 1fr !important;
  gap: 44px !important;
  align-items: start !important;
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 20px !important;
  padding: 32px !important;
  box-shadow: 0 12px 34px rgba(15, 23, 42, 0.06) !important;
  max-width: 1200px !important;
  margin: 32px auto 0 !important;
  box-sizing: border-box !important;
}
.fibro-prod-redesigned-wrap > .fibro-prod-top-grid {
  margin-top: 0 !important;
}
.fibro-prod-top-grid > [class*="imageWrapper"] {
  width: 100% !important;
  max-width: 100% !important;
  opacity: 1 !important;
  transform: none !important;
  flex: none !important;
}
.fibro-prod-top-grid > [class*="imageWrapper"] img[class*="productImage"] {
  width: 100% !important;
  height: auto !important;
  border-radius: 14px !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08) !important;
  display: block !important;
}
.fibro-prod-top-grid > [class*="imageWrapper"] [class*="enquireWrapper"] {
  margin-top: 20px !important;
}
.fibro-prod-top-grid > [class*="imageWrapper"] [class*="enquireBtn"] {
  width: 100% !important;
  padding: 14px 28px !important;
  font-size: 1rem !important;
  font-weight: 700 !important;
  border-radius: 999px !important;
  background: linear-gradient(135deg, #f58220 0%, #d96408 100%) !important;
  color: #ffffff !important;
  border: none !important;
  cursor: pointer !important;
  box-shadow: 0 8px 20px rgba(245, 130, 32, 0.3) !important;
}
.fibro-prod-overview {
  width: 100% !important;
  max-width: 100% !important;
  flex: none !important;
}
.fibro-prod-overview h2 {
  color: #0f172a !important;
  font-size: 1.75rem !important;
  font-weight: 800 !important;
  margin: 0 0 16px 0 !important;
  line-height: 1.25 !important;
}
.fibro-prod-overview p {
  color: #475569 !important;
  font-size: 0.98rem !important;
  line-height: 1.75 !important;
  margin: 0 0 14px 0 !important;
}
.fibro-prod-overview p:last-child {
  margin-bottom: 0 !important;
}
.fibro-prod-sections-grid {
  display: grid !important;
  grid-template-columns: repeat(2, 1fr) !important;
  gap: 24px !important;
  max-width: 1200px !important;
  margin: 28px auto 0 !important;
  box-sizing: border-box !important;
}
.fibro-prod-card {
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  border-top: 4px solid #f58220 !important;
  border-radius: 16px !important;
  padding: 26px 28px !important;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05) !important;
}
.fibro-prod-card-wide {
  grid-column: 1 / -1 !important;
}
.fibro-prod-card h3,
.fibro-prod-card h4 {
  color: #0f172a !important;
  font-size: 1.28rem !important;
  font-weight: 700 !important;
  margin: 0 0 14px 0 !important;
  padding-bottom: 10px !important;
  border-bottom: 1px solid #f1f5f9 !important;
}
.fibro-prod-card p {
  color: #475569 !important;
  font-size: 0.96rem !important;
  line-height: 1.7 !important;
  margin: 0 0 12px 0 !important;
}
.fibro-prod-card ul {
  margin: 0 !important;
  padding-left: 20px !important;
}
.fibro-prod-card li {
  color: #475569 !important;
  font-size: 0.96rem !important;
  line-height: 1.7 !important;
  margin-bottom: 8px !important;
}
.fibro-prod-card li::marker {
  color: #f58220 !important;
}
.fibro-prod-faq-wrap {
  max-width: 1200px !important;
  margin: 28px auto 32px !important;
  box-sizing: border-box !important;
  background: #ffffff !important;
  border: 1px solid #e2e8f0 !important;
  border-left: 5px solid #f58220 !important;
  border-radius: 16px !important;
  padding: 28px 32px !important;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05) !important;
}
.fibro-prod-faq-wrap h3,
.fibro-prod-faq-wrap h4 {
  color: #0f172a !important;
  font-size: 1.35rem !important;
  font-weight: 700 !important;
  margin: 0 0 16px 0 !important;
}
@media (max-width: 960px) {
  .fibro-prod-top-grid {
    grid-template-columns: 1fr !important;
    gap: 28px !important;
    padding: 22px !important;
  }
  .fibro-prod-sections-grid {
    grid-template-columns: 1fr !important;
    gap: 20px !important;
  }
  .fibro-prod-faq-wrap {
    padding: 22px !important;
  }
}
/* Balanced FRP Gratings Showcase Card (Zero Empty Space) */
.fg-showcase-card {
  padding: 28px !important;
  border-radius: 20px !important;
  border: 1px solid #e2e8f0 !important;
  box-shadow: 0 12px 34px rgba(15, 23, 42, 0.06) !important;
}
.fg-showcase-card .fg-showcase-grid {
  align-items: center !important;
  gap: 36px !important;
}
.fg-quick-specs-full {
  display: grid !important;
  grid-template-columns: repeat(4, 1fr) !important;
  gap: 14px !important;
  margin-top: 24px !important;
}
.fg-quick-specs-full .fg-quick-spec-item {
  margin: 0 !important;
  background: #f8fafc !important;
  border: 1px solid #e2e8f0 !important;
  border-top: 3px solid #f58220 !important;
  border-radius: 12px !important;
  padding: 14px !important;
}
.fg-bottom-cards-row {
  display: grid !important;
  grid-template-columns: 1fr 1fr !important;
  gap: 18px !important;
  margin-top: 18px !important;
  align-items: stretch !important;
}
.fg-bottom-cards-row > div {
  margin-bottom: 0 !important;
  background: #fffaf5 !important;
  border: 1px solid #fed7aa !important;
  border-left: 4px solid #f58220 !important;
  border-radius: 14px !important;
  padding: 18px 22px !important;
}
@media (max-width: 960px) {
  .fg-quick-specs-full {
    grid-template-columns: repeat(2, 1fr) !important;
  }
  .fg-bottom-cards-row {
    grid-template-columns: 1fr !important;
  }
}
@media (max-width: 560px) {
  .fg-quick-specs-full {
    grid-template-columns: 1fr !important;
  }
}
/* Clean Editorial Location Page Design (matching reference layout, preserving FibroDrain theme & all text/headings) */
.premium-page,
.fg-page {
  background-color: #ffffff !important;
  color: #334155 !important;
  font-family: 'Raleway', system-ui, -apple-system, sans-serif !important;
}
.premium-page .hero-banner,
.fg-page .hero-banner {
  background: linear-gradient(135deg, #f58220 0%, #c2550a 100%) !important;
  padding: 30px 20px 36px !important;
  text-align: center !important;
}
.premium-page .hero-banner .hero-title,
.fg-page .hero-banner .hero-title {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
  background: none !important;
  font-size: 2.15rem !important;
  font-weight: 800 !important;
  line-height: 1.25 !important;
  margin: 0 !important;
}
.premium-page .breadcrumb-pill,
.fg-page .breadcrumb-pill {
  margin-bottom: 10px !important;
  background: rgba(255, 255, 255, 0.16) !important;
  border-color: rgba(255, 255, 255, 0.25) !important;
}
.premium-page .content-section {
  max-width: 1160px !important;
  margin: 0 auto 56px !important;
  padding: 0 24px !important;
  text-align: left !important;
}
.premium-page .intro-card {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  padding: 0 !important;
  margin: 34px 0 28px !important;
}
.premium-page .intro-split {
  display: grid !important;
  grid-template-columns: 310px 1fr !important;
  gap: 36px !important;
  align-items: start !important;
}
.premium-page .intro-media {
  gap: 12px !important;
}
.premium-page .intro-photo-box {
  border: none !important;
  padding: 0 !important;
  background: transparent !important;
  border-radius: 12px !important;
  overflow: hidden !important;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08) !important;
}
.premium-page .intro-photo-box img {
  width: 100% !important;
  height: 300px !important;
  object-fit: cover !important;
  border-radius: 12px !important;
}
.premium-page .intro-actions {
  display: grid !important;
  grid-template-columns: 1fr 1fr !important;
  gap: 10px !important;
}
.premium-page .intro-btn-enq,
.premium-page .intro-btn-wa {
  border-radius: 999px !important;
  padding: 10px 14px !important;
  font-size: 0.86rem !important;
  font-weight: 600 !important;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08) !important;
}
.premium-page .intro-btn-enq {
  background: #f58220 !important;
}
.premium-page .intro-btn-wa {
  background: #25D366 !important;
}
.premium-page .intro-text p,
.premium-page .intro-h2,
.premium-page .text-block p,
.premium-page .section-intro {
  color: #475569 !important;
  font-size: 0.97rem !important;
  line-height: 1.72 !important;
  max-width: none !important;
  margin: 0 0 10px 0 !important;
  text-align: left !important;
}
.premium-page .text-block {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  padding: 0 !important;
  margin: 0 0 18px 0 !important;
}
.premium-page .section-heading,
.fg-page .section-heading {
  font-size: 1.55rem !important;
  font-weight: 700 !important;
  color: #111827 !important;
  margin: 24px 0 10px !important;
  padding-bottom: 0 !important;
  border: none !important;
  text-align: left !important;
}
.premium-page .section-heading::after,
.fg-page .section-heading::after {
  display: none !important;
}
.premium-page .grid-cards,
.fg-page .grid-cards {
  display: flex !important;
  flex-direction: column !important;
  gap: 14px !important;
  margin-top: 14px !important;
}
.premium-page .card,
.fg-page .card {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  padding: 0 !important;
  box-shadow: none !important;
  transform: none !important;
}
.premium-page .card:hover,
.fg-page .card:hover {
  transform: none !important;
  box-shadow: none !important;
}
.premium-page .card-title,
.fg-page .card-title {
  font-size: 1rem !important;
  font-weight: 700 !important;
  color: #111827 !important;
  margin: 0 0 4px !important;
  padding-bottom: 0 !important;
}
.premium-page .card-title::after,
.fg-page .card-title::after {
  display: none !important;
}
.premium-page .card-text,
.fg-page .card-text {
  font-size: 0.96rem !important;
  color: #475569 !important;
  line-height: 1.7 !important;
  margin: 0 !important;
}
.premium-page .app-list,
.fg-page .app-list {
  display: flex !important;
  flex-direction: column !important;
  gap: 14px !important;
  margin-top: 14px !important;
}
.premium-page .app-item,
.fg-page .app-item {
  display: block !important;
  padding: 0 !important;
  border-bottom: none !important;
  background: transparent !important;
  box-shadow: none !important;
}
.premium-page .app-item:hover,
.fg-page .app-item:hover {
  background: transparent !important;
  padding-left: 0 !important;
  box-shadow: none !important;
}
.premium-page .app-icon,
.fg-page .app-icon {
  display: none !important;
}
.premium-page .app-title,
.fg-page .app-title {
  font-size: 1rem !important;
  font-weight: 700 !important;
  color: #111827 !important;
  margin: 0 0 4px !important;
}
.premium-page .app-text,
.fg-page .app-text {
  font-size: 0.96rem !important;
  color: #475569 !important;
  line-height: 1.7 !important;
  margin: 0 !important;
}
.premium-page .guide-list,
.premium-page .text-block ul {
  list-style: disc !important;
  padding-left: 22px !important;
  margin: 10px 0 18px !important;
}
.premium-page .guide-list li,
.premium-page .text-block ul li {
  color: #475569 !important;
  font-size: 0.96rem !important;
  line-height: 1.7 !important;
  margin-bottom: 8px !important;
}
.premium-page .safety-note {
  background: #fff7ed !important;
  border: 1px solid #fed7aa !important;
  border-left: 1px solid #fed7aa !important;
  border-radius: 8px !important;
  padding: 12px 16px !important;
  color: #334155 !important;
  font-size: 0.94rem !important;
  margin: 20px 0 !important;
}
.premium-page .faq-container {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  padding: 0 !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 12px !important;
  margin-top: 10px !important;
}
.premium-page .faq-item {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  padding: 0 !important;
  box-shadow: none !important;
}
.premium-page .faq-question {
  font-size: 1rem !important;
  font-weight: 700 !important;
  color: #111827 !important;
  padding: 0 0 6px !important;
  list-style: none !important;
  cursor: default !important;
}
.premium-page .faq-question::-webkit-details-marker,
.premium-page .faq-question::after {
  display: none !important;
  content: none !important;
}
.premium-page .faq-answer {
  font-size: 0.96rem !important;
  color: #475569 !important;
  line-height: 1.7 !important;
  padding: 0 !important;
  margin: 0 !important;
  border: none !important;
}
.premium-page .cta-card {
  background: #fff7ed !important;
  border: 1px solid #fed7aa !important;
  border-left: 4px solid #f58220 !important;
  border-radius: 10px !important;
  padding: 22px 26px !important;
  margin-top: 32px !important;
  box-shadow: none !important;
}
@media (max-width: 768px) {
  .premium-page .hero-banner .hero-title,
  .fg-page .hero-banner .hero-title {
    font-size: 1.6rem !important;
  }
  .premium-page .intro-split {
    grid-template-columns: 1fr !important;
    gap: 20px !important;
  }
  .premium-page .intro-media {
    max-width: 280px !important;
    margin: 0 auto !important;
    width: 100% !important;
  }
}
`;
})();

const fibroDockInnerHtml = `  <!-- Email Us -->
  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=fibrodrain@gmail.com" target="_blank" rel="noopener noreferrer" class="fibro-floating-btn fibro-btn-mail" aria-label="Send Email" title="Email Us">
    <span class="fibro-floating-tooltip">Email Us</span>
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="fibro-icon-mail">
      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>
  </a>

  <!-- Call Us -->
  <a href="tel:+919637819378" class="fibro-floating-btn fibro-btn-phone" aria-label="Call FibroDrain" title="Call Us">
    <span class="fibro-floating-tooltip">Call +91 96378 19378</span>
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#000000" stroke="none" class="fibro-icon-phone">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
  </a>

  <!-- WhatsApp Us -->
  <a href="https://wa.me/919637819378?text=Hi%20FibroDrain%2C%20I%20would%20like%20to%20enquire%20about%20your%20products." target="_blank" rel="noopener noreferrer" class="fibro-floating-btn fibro-btn-whatsapp" aria-label="Contact on WhatsApp" title="WhatsApp Us">
    <span class="fibro-floating-tooltip">WhatsApp Us</span>
    <svg viewBox="0 0 24 24" width="20" height="20" fill="#ffffff" class="fibro-icon-wa" style="overflow:visible;">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 1.72.43 3.33 1.2 4.76L1.5 22.5l5.96-1.52C8.83 21.64 10.36 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
      <path d="M16.75 13.96c-.29-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.37-1.46-.88-.78-1.47-1.75-1.64-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.65-1.56-.9-2.14-.23-.55-.47-.48-.65-.49-.17 0-.37-.01-.55-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.71 2-.1.25-.69.25-1.28.17-1.4-.07-.12-.27-.2-.56-.35z" fill="#ffffff"></path>
    </svg>
  </a>`;

function checkAndInjectFloatingIcons() {
    // Remove any duplicate old wrapper elements
    document.querySelectorAll('[class*="FloatingButtons-module"], [class*="verticalLabel"], [class*="topButton"]').forEach(el => {
        if (el.id !== 'fibroFloatingDock' && !el.closest('#fibroFloatingDock')) {
            el.style.display = 'none';
            el.remove();
        }
    });

    let dock = document.getElementById('fibroFloatingDock');
    if (!dock) {
        dock = document.createElement('aside');
        dock.id = 'fibroFloatingDock';
        dock.className = 'fibro-floating-dock';
        dock.setAttribute('aria-label', 'Contact and Social Links');
        document.body.appendChild(dock);
    }
    
    // Ensure the dock has the exact 3 Chetana-style buttons
    if (!dock.querySelector('.fibro-btn-mail')) {
        dock.innerHTML = fibroDockInnerHtml;
    }
    
    // Ensure Top Header Bar exists above navbar
    let topBar = document.getElementById('fibroTopBar');
    if (!topBar) {
        topBar = document.createElement('div');
        topBar.id = 'fibroTopBar';
        topBar.className = 'fibro-top-bar';
        topBar.setAttribute('aria-label', 'Top Contact and Social Bar');
        topBar.innerHTML = `
          <div class="fibro-top-bar-left">
            <div class="fibro-top-marquee-track">
              <a href="tel:+919637819378" class="fibro-top-contact-link" aria-label="Call +91 96378 19378">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span>+91 96378 19378</span>
              </a>
              <span class="fibro-top-divider fibro-top-secondary"></span>
              <a href="tel:+919697378378" class="fibro-top-contact-link fibro-top-secondary" aria-label="Call +91 96973 78378">
                <span>+91 96973 78378</span>
              </a>
              <span class="fibro-top-divider fibro-top-secondary"></span>
              <a href="mailto:fibrodrain@gmail.com" class="fibro-top-contact-link fibro-top-secondary" aria-label="Email fibrodrain@gmail.com">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <span>fibrodrain@gmail.com</span>
              </a>
              <span class="fibro-top-marquee-dup" aria-hidden="true">
                <span class="fibro-top-divider"></span>
                <a href="tel:+919637819378" class="fibro-top-contact-link" tabindex="-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <span>+91 96378 19378</span>
                </a>
                <span class="fibro-top-divider"></span>
                <a href="tel:+919697378378" class="fibro-top-contact-link" tabindex="-1">
                  <span>+91 96973 78378</span>
                </a>
                <span class="fibro-top-divider"></span>
                <a href="mailto:fibrodrain@gmail.com" class="fibro-top-contact-link" tabindex="-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <span>fibrodrain@gmail.com</span>
                </a>
              </span>
            </div>
          </div>
          <div class="fibro-top-bar-right">
            <a href="https://www.instagram.com/fibrodrain" target="_blank" rel="noopener noreferrer" class="fibro-top-social-link" aria-label="Instagram" title="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://www.facebook.com/people/Fibrodrain-FRP-Products/61555971689060/" target="_blank" rel="noopener noreferrer" class="fibro-top-social-link" aria-label="Facebook" title="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
            </a>
            <a href="https://wa.me/919637819378?text=Hi%20FibroDrain%2C%20I%20would%20like%20to%20enquire%20about%20your%20products." target="_blank" rel="noopener noreferrer" class="fibro-top-social-link" aria-label="WhatsApp" title="WhatsApp">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.08c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.86-.11-.43-.14-.99-.32-1.7-.63-2.98-1.29-4.93-4.31-5.08-4.51-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4.01.57.01.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.12.08.72-.16 1.4z"/></svg>
            </a>
          </div>
        `;
        document.body.prepend(topBar);
    }

    // Remove floating Get Quote button if present
    const existingQuoteBtn = document.getElementById('fibroFloatingQuoteBtn');
    if (existingQuoteBtn) existingQuoteBtn.remove();

    // Ensure scroll-to-top button exists
    let scrollBtn = document.getElementById('fibroScrollToTopBtn');
    if (!scrollBtn) {
        scrollBtn = document.createElement('button');
        scrollBtn.id = 'fibroScrollToTopBtn';
        scrollBtn.type = 'button';
        scrollBtn.setAttribute('aria-label', 'Scroll to top');
        scrollBtn.setAttribute('title', 'Scroll to top');
        scrollBtn.className = 'fibro-scroll-top-btn';
        scrollBtn.onclick = function() { window.scrollTo({ top: 0, behavior: 'smooth' }); };
        scrollBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
        document.body.appendChild(scrollBtn);
    }
}

// Scroll listener for top button
window.addEventListener('scroll', function() {
    const btn = document.getElementById('fibroScrollToTopBtn');
    if (btn) {
        if (window.scrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }
}, { passive: true });

function checkAndInjectFooterGoogleReview() {
    const socialsContainers = document.querySelectorAll('.footer-module__b7Z0WW__socials');
    socialsContainers.forEach(socials => {
        const logoSection = socials.closest('.footer-module__b7Z0WW__logoSection') || socials.parentElement;
        if (!logoSection || logoSection.querySelector('.fibro-footer-google-review-wrap')) return;
        const wrap = document.createElement('div');
        wrap.className = 'fibro-footer-google-review-wrap';
        wrap.innerHTML = `<a href="https://g.page/r/CeOwei-OkQJOEBM/review?utm_source=gbp&utm_medium=reviews&utm_campaign=qr" target="_blank" rel="noopener noreferrer" class="fibro-footer-google-review-btn" aria-label="Google Review">
            <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            <span>Google Review</span>
            <span class="fibro-footer-google-stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
        </a>`;
        socials.after(wrap);
    });
}

function checkAndInjectCustomerReviews() {
    // 1. Inject into Quick Links in footer if not present
    const quickLinksUls = document.querySelectorAll('.footer-module__b7Z0WW__linksSection ul');
    quickLinksUls.forEach(ul => {
        const h4 = ul.previousElementSibling;
        if (h4 && h4.textContent && h4.textContent.trim().toLowerCase().includes('quick links')) {
            if (!ul.querySelector('a[href*="customer-reviews"]')) {
                const contactA = ul.querySelector('a[href*="/contact"]');
                const contactLi = contactA ? contactA.closest('li') : null;
                const newLi = document.createElement('li');
                newLi.innerHTML = '<a href="/customer-reviews.html">Customer Reviews</a>';
                if (contactLi && contactLi.parentNode === ul) {
                    contactLi.after(newLi);
                } else {
                    ul.appendChild(newLi);
                }
            }
        }
    });

    // 2. Remove Customer Reviews from top navbar and ensure Get Quote button is last
    const navLinksUls = document.querySelectorAll('.navbar-module__aA2Bwq__navLinks');
    navLinksUls.forEach(ul => {
        ul.querySelectorAll('a[href*="customer-reviews"]').forEach(a => {
            const li = a.closest('li');
            if (li && li.parentNode === ul) li.remove();
        });
        if (!ul.querySelector('a.fibro-nav-quote-btn')) {
            const quoteLi = document.createElement('li');
            quoteLi.className = 'fibro-nav-quote-li';
            quoteLi.innerHTML = '<a href="/get-quote/" class="fibro-nav-quote-btn">Get Quote</a>';
            ul.appendChild(quoteLi);
        }
    });
}


const locationsHTML = `
<style>
.locations-section {
    background-color: #e6f2ff;
    color: #333;
    font-family: 'Raleway', system-ui, -apple-system, sans-serif;
    margin-top: 40px;
    border-top: 1px solid #cfe2f7;
    border-bottom: 1px solid #cfe2f7;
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
    border-bottom: 1px solid #cfe2f7;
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
                <li><a href="/grp-manhole-covers-manufacturer-in-pune/">» GRP Manhole Covers</a></li>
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
                <li><a href="/grp-manhole-covers-manufacturer-in-bangalore/">» GRP Manhole Covers</a></li>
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
                <li><a href="/grp-manhole-covers-manufacturer-in-hyderabad/">» GRP Manhole Covers</a></li>
            </ul>
        </div>
        <div class="location-column">
            <h4>Oman</h4>
            <ul>
                <li><a href="/frp-covers-manufacturer-in-oman/">» FRP Covers</a></li>
                <li><a href="/manhole-covers-manufacturer-in-oman/">» Manhole Covers</a></li>
                <li><a href="/frp-manhole-covers-manufacturer-in-oman/">» FRP Manhole Covers</a></li>
                <li><a href="/frp-chamber-covers-manufacturer-in-oman/">» FRP Chamber Covers</a></li>
                <li><a href="/frp-gratings-manufacturer-in-oman/">» FRP Gratings</a></li>
                <li><a href="/recessed-manhole-covers-manufacturer-in-oman/">» Recessed Manhole Covers</a></li>
                <li><a href="/air-and-water-tight-manhole-covers-manufacturer-in-oman/">» Air & Water Tight Manhole Covers</a></li>
                <li><a href="/grp-manhole-covers-manufacturer-in-oman/">» GRP Manhole Covers</a></li>
            </ul>
        </div>
    </div>
</section>
`;

function checkAndInjectLocations() {
    const path = window.location.pathname;
    const shouldShowLocations = path === '/' || path === '/index.html' || path === '/product' || path.startsWith('/product/') || path.includes('/products/') || path.includes('-manufacturer-in-');
    if (shouldShowLocations) {
        if (!document.querySelector('.locations-section')) {
            const footer = document.querySelector('footer');
            if (footer && footer.parentNode) {
                const section = document.createElement('div');
                section.innerHTML = locationsHTML;
                footer.parentNode.insertBefore(section, footer);
            }
        }
        if (path.includes('-manufacturer-in-')) {
            document.querySelectorAll('.premium-page details.faq-item').forEach(el => {
                if (!el.hasAttribute('open')) el.setAttribute('open', '');
            });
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
    } else {
        const existing = document.querySelector('.locations-section');
        if (existing) {
            const wrapper = existing.parentElement;
            if (wrapper && wrapper.tagName === 'DIV' && wrapper.children.length === 1) {
                wrapper.remove();
            } else {
                existing.remove();
            }
        }
    }
}

function checkAndMoveProductBreadcrumbIntoHero() {
    const hero = document.querySelector('section[class*="Thermodrain"][class*="hero"]');
    if (!hero) return;
    const next = hero.nextElementSibling;
    if (next && next.tagName === 'DIV' && !next.classList.contains('locations-section')) {
        const homeA = next.querySelector('a[href="/"]');
        const currSpan = next.querySelector('span[style*="FF7A00"], span:last-child');
        if (homeA && currSpan) {
            if (!hero.querySelector('.fibro-product-hero-breadcrumb')) {
                const pill = document.createElement('div');
                pill.className = 'fibro-product-hero-breadcrumb';
                pill.innerHTML = `<a href="/">Home</a><span class="fibro-product-hero-breadcrumb-sep">/</span><span class="fibro-product-hero-breadcrumb-curr">${currSpan.textContent.trim()}</span>`;
                const h1 = hero.querySelector('h1');
                if (h1) hero.insertBefore(pill, h1);
                else hero.prepend(pill);
            }
            next.remove();
        }
    }
}

function checkAndEnsureInnerHeroBreadcrumbs() {
    const indHero = document.querySelector('.IndustriesServed-module__PeCU-a__industriesHero');
    if (indHero) {
        document.querySelectorAll('.IndustriesServed-module__PeCU-a__breadcrumbSection').forEach(el => el.remove());
        if (!indHero.querySelector('.fibro-product-hero-breadcrumb')) {
            const pill = document.createElement('div');
            pill.className = 'fibro-product-hero-breadcrumb';
            pill.innerHTML = '<a href="/">Home</a><span class="fibro-product-hero-breadcrumb-sep">/</span><span class="fibro-product-hero-breadcrumb-curr">Industries Served</span>';
            indHero.appendChild(pill);
        }
    }
    const cmpHero = document.querySelector('.Comparative-module__a9mrhq__comparativeHero');
    if (cmpHero) {
        document.querySelectorAll('.Comparative-module__a9mrhq__breadcrumbSection').forEach(el => el.remove());
        if (!cmpHero.querySelector('.fibro-product-hero-breadcrumb')) {
            const pill = document.createElement('div');
            pill.className = 'fibro-product-hero-breadcrumb';
            pill.innerHTML = '<a href="/">Home</a><span class="fibro-product-hero-breadcrumb-sep">/</span><span class="fibro-product-hero-breadcrumb-curr">Comparative Chart</span>';
            cmpHero.appendChild(pill);
        }
    }
    const expHero = document.querySelector('.ExportMarket-module__VrB4YW__hero');
    if (expHero) {
        document.querySelectorAll('.ExportMarket-module__VrB4YW__exportPage .breadcrumb-module__cojpUW__breadcrumbWrapper').forEach(el => el.remove());
        if (!expHero.querySelector('.fibro-product-hero-breadcrumb')) {
            const pill = document.createElement('div');
            pill.className = 'fibro-product-hero-breadcrumb';
            pill.innerHTML = '<a href="/">Home</a><span class="fibro-product-hero-breadcrumb-sep">/</span><span class="fibro-product-hero-breadcrumb-curr">Export Market</span>';
            expHero.appendChild(pill);
        }
    }
    const contactHero = document.querySelector('.contact-module__IeTX0a__hero');
    if (contactHero) {
        document.querySelectorAll('.contact-module__IeTX0a__contactPage .breadcrumb-module__cojpUW__breadcrumbWrapper').forEach(el => el.remove());
        if (!contactHero.querySelector('.fibro-product-hero-breadcrumb')) {
            const pill = document.createElement('div');
            pill.className = 'fibro-product-hero-breadcrumb';
            pill.innerHTML = '<a href="/">Home</a><span class="fibro-product-hero-breadcrumb-sep">/</span><span class="fibro-product-hero-breadcrumb-curr">Contact</span>';
            contactHero.appendChild(pill);
        }
    }
    const prodSec = document.querySelector('.ProductPage-module__Yj5Hna__productSection');
    if (prodSec && prodSec.parentElement) {
        document.querySelectorAll('.ProductPage-module__Yj5Hna__breadcrumbSection').forEach(el => el.remove());
        if (!document.querySelector('.fibro-products-hero')) {
            const hero = document.createElement('section');
            hero.className = 'fibro-products-hero';
            hero.innerHTML = '<h1>Our Products</h1><p>Explore FibroDrain\'s complete range of FRP &amp; GRP manhole covers, gratings, chambers, and drainage solutions.</p><div class="fibro-product-hero-breadcrumb"><a href="/">Home</a><span class="fibro-product-hero-breadcrumb-sep">/</span><span class="fibro-product-hero-breadcrumb-curr">Products</span></div>';
            prodSec.parentElement.insertBefore(hero, prodSec);
        }
        const innerH1 = prodSec.querySelector('h1.ProductPage-module__Yj5Hna__heading');
        if (innerH1) {
            const h2 = document.createElement('h2');
            h2.className = innerH1.className;
            h2.textContent = 'Complete Product Range';
            innerH1.replaceWith(h2);
        }
    }
    const aboutHeroSec = document.querySelector('.aboutHero-module__dG-omq__aboutHero');
    if (aboutHeroSec && aboutHeroSec.parentElement) {
        const prev = aboutHeroSec.previousElementSibling;
        if (prev && prev.tagName === 'SECTION' && !prev.classList.contains('fibro-about-banner') && prev.querySelector('a[href="/"]')) {
            prev.remove();
        }
        if (!document.querySelector('.fibro-about-banner')) {
            const banner = document.createElement('section');
            banner.className = 'fibro-about-banner';
            banner.innerHTML = '<h2>About FibroDrain</h2><p>Trusted Indian manufacturer and global exporter of high-strength FRP &amp; GRP manhole covers, gratings, and drainage solutions.</p><div class="fibro-product-hero-breadcrumb"><a href="/">Home</a><span class="fibro-product-hero-breadcrumb-sep">/</span><span class="fibro-product-hero-breadcrumb-curr">About</span></div>';
            aboutHeroSec.parentElement.insertBefore(banner, aboutHeroSec);
        }
        const leftImgCol = aboutHeroSec.querySelector('.aboutHero-module__dG-omq__leftImage');
        if (leftImgCol && !leftImgCol.querySelector('.fibro-about-multi-grid')) {
            leftImgCol.innerHTML = `<div class="fibro-about-multi-grid">
              <div class="fibro-about-box fibro-about-box-main"><img src="/gallery/about_02.webp" alt="FibroDrain FRP Manhole Covers"/></div>
              <div class="fibro-about-stat-bar">
                <div><div class="fibro-about-stat-val">2.5T–90T</div><div class="fibro-about-stat-lbl">Load Classes</div></div>
                <div><div class="fibro-about-stat-val">100%</div><div class="fibro-about-stat-lbl">Corrosion Proof</div></div>
                <div><div class="fibro-about-stat-val">Global</div><div class="fibro-about-stat-lbl">Export Supply</div></div>
              </div>
            </div>`;
        }
    }
    const missionRight = document.querySelector('.missionSection-module__oiRsQW__rightImages');
    if (missionRight && !missionRight.querySelector('.fibro-mission-circles')) {
        missionRight.innerHTML = `<div class="fibro-mission-circles">
          <div class="fibro-mission-circle-main">
            <img src="/product_img/hinged_overhead.webp" alt="FibroDrain Manhole Cover"/>
          </div>
          <div class="fibro-mission-circle-stack">
            <div class="fibro-mission-circle-sm"><img src="/images/FRP%20Cover.webp" alt="FRP Cover"/></div>
            <div class="fibro-mission-circle-sm fibro-mission-circle-offset"><img src="/product_img/water_gully_cover.webp" alt="Water Gully Cover"/></div>
            <div class="fibro-mission-circle-sm"><img src="/product_img/tree_grating.webp" alt="FRP Tree Grating"/></div>
          </div>
        </div>`;
    }
    const prodSection = document.querySelector('.productSlider-module__QOP5eW__productSection');
    const prodSwiper = prodSection ? prodSection.querySelector('.swiper') : null;
    if (prodSection && prodSwiper && !prodSection.querySelector('.fibro-prod-nav-prev')) {
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'fibro-prod-nav-btn fibro-prod-nav-prev';
        prevBtn.setAttribute('aria-label', 'Previous products');
        prevBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>';

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'fibro-prod-nav-btn fibro-prod-nav-next';
        nextBtn.setAttribute('aria-label', 'Next products');
        nextBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>';

        const alignButtons = () => {
            const centerTop = prodSwiper.offsetTop + Math.round(prodSwiper.offsetHeight / 2);
            if (centerTop > 0) {
                prevBtn.style.top = centerTop + 'px';
                nextBtn.style.top = centerTop + 'px';
            }
        };

        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (prodSwiper.swiper && typeof prodSwiper.swiper.slidePrev === 'function') {
                prodSwiper.swiper.slidePrev();
            } else {
                prodSwiper.scrollBy({ left: -320, behavior: 'smooth' });
            }
        });
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (prodSwiper.swiper && typeof prodSwiper.swiper.slideNext === 'function') {
                prodSwiper.swiper.slideNext();
            } else {
                prodSwiper.scrollBy({ left: 320, behavior: 'smooth' });
            }
        });

        prodSection.appendChild(prevBtn);
        prodSection.appendChild(nextBtn);
        requestAnimationFrame(alignButtons);
        setTimeout(alignButtons, 300);
        window.addEventListener('resize', alignButtons);
    }
}

// Ensure MindAxis CRM script is active
if (!window.MindAxisCRM && !document.querySelector('script[src*="mindaxis-crm.js"]')) {
    const crmScript = document.createElement('script');
    crmScript.src = '/mindaxis-crm.js';
    crmScript.async = true;
    document.head.appendChild(crmScript);
}

// Observe DOM for Next.js client-side navigation
const observer = new MutationObserver(() => {
    if (!document.body) return;
    checkAndInjectLocations();
    checkAndInjectCustomerReviews();
    checkAndInjectFooterGoogleReview();
    checkAndInjectFloatingIcons();
    checkAndMoveProductBreadcrumbIntoHero();
    checkAndEnsureInnerHeroBreadcrumbs();
    checkAndEnsureLoadTestingHero();
    checkAndRedesignFgShowcase();
    checkAndRedesignProductPages();
});
observer.observe(document.body || document.documentElement, { subtree: true, childList: true });
if (document.body) {
    checkAndInjectLocations();
    checkAndInjectCustomerReviews();
    checkAndInjectFooterGoogleReview();
    checkAndInjectFloatingIcons();
    checkAndMoveProductBreadcrumbIntoHero();
    checkAndEnsureInnerHeroBreadcrumbs();
    checkAndEnsureLoadTestingHero();
    checkAndRedesignFgShowcase();
    checkAndRedesignProductPages();
}


// Force full browser navigation for FRP grating & Customer Reviews links to bypass Next.js client-side SPA routing
document.addEventListener('click', function(e) {
    const targetEl = (e.target && e.target.nodeType === 3) ? e.target.parentElement : e.target;
    const anchor = targetEl && targetEl.closest ? targetEl.closest('a') : null;
    if (!anchor) return;
    const href = anchor.getAttribute('href') || anchor.href || '';
    if (!href) return;

    if (anchor.classList.contains('fibro-nav-quote-btn') || href === '/get-quote' || href === '/get-quote/') {
        const path = window.location.pathname.replace(/\/+$/, '') || '/';
        if (path === '/get-quote' || path === '/get-quote.html') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        window.location.assign('/get-quote/');
        return false;
    }

    if (href.includes('customer-reviews')) {
        if (window.location.pathname.includes('customer-reviews')) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        window.location.assign('/customer-reviews.html');
        return false;
    }

    if (href.includes('-manufacturer-in-')) {
        if (href.includes('frp-grating') || href.includes('frp-gratings')) {
            if (!href.includes('bangalore') && !href.includes('hyderabad') && !href.includes('oman')) {
                if (window.location.pathname === '/products/frp-gratings-manufacturer-in-pune/' ||
                    window.location.pathname === '/products/frp-gratings-manufacturer-in-pune') {
                    return;
                }
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                window.location.assign('/products/frp-gratings-manufacturer-in-pune/');
                return false;
            }
        }
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        window.location.assign(href);
        return false;
    }

    if (href.includes('frp-grating') || href.includes('frp-gratings')) {
        if (!href.includes('bangalore') && !href.includes('hyderabad') && !href.includes('oman')) {
            if (window.location.pathname === '/products/frp-gratings-manufacturer-in-pune/' ||
                window.location.pathname === '/products/frp-gratings-manufacturer-in-pune') {
                return;
            }
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            window.location.assign('/products/frp-gratings-manufacturer-in-pune/');
            return false;
        }
    }
}, true);

// Reload if user navigates back/forward via browser history into FRP grating page
window.addEventListener('popstate', function() {
    if (window.location.pathname.includes('frp-grating') || window.location.pathname.includes('frp-gratings')) {
        window.location.reload();
    }
});

let didScrollToContactHash = false;
function handleContactFormHashScroll() {
    if (didScrollToContactHash) return;
    if (window.location.hash === '#contact-enquiry-form') {
        const targetForm = document.getElementById('contact-enquiry-form') || document.querySelector('.contact-module__IeTX0a__formCard');
        if (targetForm) {
            didScrollToContactHash = true;
            setTimeout(() => {
                targetForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 150);
        }
    }
}

function checkAndEnsureLoadTestingHero() {
    const page = document.querySelector('.loadTestingPage');
    if (!page) return;
    const oldBc = page.querySelector('.breadcrumbSection');
    if (oldBc) oldBc.remove();
    if (!page.querySelector('.fibro-load-hero')) {
        const hero = document.createElement('section');
        hero.className = 'fibro-load-hero';
        hero.innerHTML = '<h1>Fibrodrain Load Testing</h1><p>Tested to BS EN 124, IS 1726 &amp; AASHTO standards across 2.5T to 90T load classes for reliable structural performance.</p><div class="fibro-product-hero-breadcrumb"><a href="/">Home</a><span class="fibro-product-hero-breadcrumb-sep">/</span><span class="fibro-product-hero-breadcrumb-curr">Load Testing</span></div>';
        page.prepend(hero);
    }
    const intro = page.querySelector('.fibrodrainIntro');
    if (intro) {
        const introH1 = intro.querySelector('h1');
        if (introH1) {
            const h2 = document.createElement('h2');
            h2.textContent = 'Load Testing Standards & Process';
            introH1.replaceWith(h2);
        }
    }
}

function checkAndRedesignFgShowcase() {
    const card = document.querySelector('.fg-showcase-card');
    if (!card || card.dataset.fgBalanced === '1') return;
    const grid = card.querySelector('.fg-showcase-grid');
    const gallery = card.querySelector('.fg-gallery');
    const info = card.querySelector('.fg-showcase-info');
    if (!grid || !gallery || !info) return;

    card.dataset.fgBalanced = '1';

    const quickSpecs = gallery.querySelector('.fg-quick-specs');
    if (quickSpecs) {
        quickSpecs.classList.add('fg-quick-specs-full');
        grid.after(quickSpecs);
    }

    const extraBoxes = Array.from(info.children).filter(el => el.tagName === 'DIV' && el.querySelector('h4'));
    if (extraBoxes.length > 0) {
        const row = document.createElement('div');
        row.className = 'fg-bottom-cards-row';
        extraBoxes.forEach(box => row.appendChild(box));
        const anchor = card.querySelector('.fg-quick-specs-full') || grid;
        anchor.after(row);
    }
}

function checkAndRedesignProductPages() {
    const container = document.querySelector('[class*="Thermodrain"][class*="productContainer"], [class*="Thermodrain"][class*="mainContent"]');
    if (!container || container.dataset.fibroRedesigned === '1') return;
    const imageWrapper = container.querySelector('[class*="imageWrapper"]');
    if (!imageWrapper) return;
    const contentWrapper = imageWrapper.nextElementSibling;
    if (!contentWrapper) return;

    container.dataset.fibroRedesigned = '1';
    container.classList.add('fibro-prod-top-grid');
    imageWrapper.style.opacity = '1';
    imageWrapper.style.transform = 'none';
    contentWrapper.style.opacity = '1';
    contentWrapper.style.transform = 'none';
    contentWrapper.classList.add('fibro-prod-overview');

    const parentSection = container.parentElement;
    if (parentSection && parentSection.tagName === 'SECTION') {
        parentSection.classList.add('fibro-prod-redesigned-wrap');
        parentSection.style.padding = '';
    }

    // Extract FAQ block from left column if present
    let faqEl = imageWrapper.querySelector('[class*="productFaq"]');
    if (!faqEl) {
        const divs = Array.from(imageWrapper.children);
        faqEl = divs.find(d => {
            const heading = d.querySelector('h3, h4');
            return heading && heading.textContent && heading.textContent.toLowerCase().includes('frequently asked');
        }) || null;
    }

    // Group h3/h4 sections from contentWrapper into full-width grid cards
    const children = Array.from(contentWrapper.children);
    const firstSubIdx = children.findIndex(el => el.tagName === 'H3' || el.tagName === 'H4');
    const sections = [];
    if (firstSubIdx !== -1) {
        let current = null;
        for (let i = firstSubIdx; i < children.length; i++) {
            const el = children[i];
            if (el.tagName === 'H3' || el.tagName === 'H4') {
                current = document.createElement('div');
                current.className = 'fibro-prod-card';
                sections.push(current);
            }
            if (current) {
                current.appendChild(el);
                if (el.querySelector && el.querySelector('table')) {
                    current.classList.add('fibro-prod-card-wide');
                }
            }
        }
    }

    if (sections.length > 0) {
        const grid = document.createElement('div');
        grid.className = 'fibro-prod-sections-grid';
        sections.forEach(card => grid.appendChild(card));
        container.after(grid);
    }

    if (faqEl) {
        const faqWrap = document.createElement('div');
        faqWrap.className = 'fibro-prod-faq-wrap';
        faqEl.style.marginTop = '0';
        faqEl.style.padding = '0';
        faqEl.style.boxShadow = 'none';
        faqEl.style.border = 'none';
        faqEl.style.background = 'transparent';
        faqWrap.appendChild(faqEl);
        const anchor = (container.nextElementSibling && container.nextElementSibling.classList.contains('fibro-prod-sections-grid'))
            ? container.nextElementSibling
            : container;
        anchor.after(faqWrap);
    }
}

function checkAndEnhanceEnquireButtons() {
    if (!document.getElementById('fibro-prod-dual-actions-style')) {
        const style = document.createElement('style');
        style.id = 'fibro-prod-dual-actions-style';
        style.textContent = `
.fibro-prod-enquire-row {
  display: flex !important;
  flex-wrap: wrap !important;
  align-items: center !important;
  gap: 12px !important;
  margin-top: 24px !important;
  width: 100% !important;
}
.fibro-prod-action-btn {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 8px !important;
  flex: 1 1 160px !important;
  padding: 13px 24px !important;
  border-radius: 999px !important;
  font-family: 'Raleway', system-ui, -apple-system, sans-serif !important;
  font-size: 15px !important;
  font-weight: 700 !important;
  text-decoration: none !important;
  cursor: pointer !important;
  border: none !important;
  transition: transform 0.22s ease, box-shadow 0.22s ease, background-color 0.22s ease !important;
  box-sizing: border-box !important;
  white-space: nowrap !important;
}
.fibro-prod-quote-btn {
  background: linear-gradient(135deg, #ff9436 0%, #f58220 55%, #d96408 100%) !important;
  color: #ffffff !important;
  box-shadow: 0 8px 22px rgba(245, 130, 32, 0.32) !important;
}
.fibro-prod-quote-btn:hover {
  color: #ffffff !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 12px 26px rgba(245, 130, 32, 0.45) !important;
}
.fibro-prod-wa-btn {
  background: #25D366 !important;
  color: #ffffff !important;
  box-shadow: 0 8px 22px rgba(37, 211, 102, 0.3) !important;
}
.fibro-prod-wa-btn:hover {
  background: #1ebe5b !important;
  color: #ffffff !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 12px 26px rgba(37, 211, 102, 0.42) !important;
}
@media (max-width: 480px) {
  .fibro-prod-action-btn {
    flex: 1 1 130px !important;
    padding: 12px 16px !important;
    font-size: 14px !important;
  }
}`;
        document.head.appendChild(style);
    }

    const wrappers = document.querySelectorAll('[class*="enquireWrapper"]');
    wrappers.forEach((wrapper) => {
        if (wrapper.dataset.fibroDualActions === '1') return;
        wrapper.dataset.fibroDualActions = '1';
        wrapper.classList.add('fibro-prod-enquire-row');

        const productTitle = (document.querySelector('h1')?.textContent || 'FibroDrain product').trim();
        const waText = encodeURIComponent(`Hi FibroDrain, I would like to get a quote for ${productTitle}.`);
        const waHref = `https://wa.me/919637819378?text=${waText}`;

        wrapper.innerHTML = `
          <a href="/get-quote/" class="fibro-prod-action-btn fibro-prod-quote-btn">Get Quote</a>
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="fibro-prod-action-btn fibro-prod-wa-btn" aria-label="Chat on WhatsApp">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.84.5 3.57 1.37 5.06L2 22l5.08-1.33A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.8 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.1.98 2.02 1.28 2.31 1.43.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.2-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z"></path>
            </svg>
            <span>WhatsApp</span>
          </a>
        `;
    });
}

function runAllInjections() {
    checkAndInjectLocations();
    checkAndInjectCustomerReviews();
    checkAndInjectFooterGoogleReview();
    checkAndInjectFloatingIcons();
    checkAndMoveProductBreadcrumbIntoHero();
    checkAndEnsureInnerHeroBreadcrumbs();
    checkAndEnsureLoadTestingHero();
    checkAndRedesignFgShowcase();
    checkAndRedesignProductPages();
    checkAndEnhanceEnquireButtons();
    handleContactFormHashScroll();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runAllInjections);
} else {
    runAllInjections();
}
window.addEventListener('load', runAllInjections);

// Repeat check for first 3 seconds to guarantee instant consistency after hydration
let initInterval = setInterval(runAllInjections, 300);
setTimeout(() => clearInterval(initInterval), 3000);
