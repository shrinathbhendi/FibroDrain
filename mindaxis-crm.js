/**
 * MindAxis CRM Integration for FibroDrain
 * ----------------------------------------------------
 * Integrated Endpoints:
 *  1. Website Enquiries: POST https://api.mindaxissoftware.com/api/website-enquiries
 *  2. WhatsApp Enquiries: POST https://api.mindaxissoftware.com/api/whatsapp-enquiries
 *  3. Website Interactions: POST https://api.mindaxissoftware.com/api/website-interactions
 * 
 * Company Code: CMP#121
 * Preserves all UI design, validations, responsive layout, and branding.
 */

(function () {
  'use strict';

  // ==========================================
  // 1. CENTRAL CONFIGURATION
  // ==========================================
  const MIND_AXIS_CONFIG = {
    // API Base URL (already contains /api - no duplicate /api segment)
    baseUrl: 'https://api.mindaxissoftware.com/api',

    // Company Code: CMP#121
    companyCode: 'CMP#121',

    // Endpoints relative to baseUrl
    endpoints: {
      websiteEnquiries: '/website-enquiries',
      whatsappEnquiries: '/whatsapp-enquiries',
      websiteInteractions: '/website-interactions'
    },

    // Business Contact Details (Preserved from original project)
    businessWhatsApp: '919637819378',
    businessPhones: ['+91 96378 19378', '+91 96973 78378'],
    businessEmail: 'fibrodrain@gmail.com',
    companyName: 'FibroDrain'
  };

  // Expose configuration globally for inspection or runtime overrides
  window.MindAxisConfig = MIND_AXIS_CONFIG;

  // Debounce tracker for interaction clicks
  const interactionDebounce = new Map();

  // ==========================================
  // 2. API CLIENT HELPER
  // ==========================================
  function getApiUrl(endpoint) {
    const base = MIND_AXIS_CONFIG.baseUrl.replace(/\/+$/, '');
    const path = endpoint.replace(/^\/+/, '');
    return `${base}/${path}`;
  }

  async function postJson(endpoint, data) {
    const url = getApiUrl(endpoint);
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    const text = await response.text();
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      parsed = text;
    }

    if (!response.ok) {
      let errorMessage = 'Request failed with status ' + response.status;
      if (parsed && typeof parsed === 'object') {
        if (parsed.errors) {
          const fieldErrors = Object.entries(parsed.errors)
            .map(([field, errs]) => `${field}: ${Array.isArray(errs) ? errs.join(', ') : errs}`)
            .join(' | ');
          errorMessage = fieldErrors || parsed.title || errorMessage;
        } else if (parsed.title) {
          errorMessage = parsed.title;
        } else if (parsed.message) {
          errorMessage = parsed.message;
        }
      }
      const err = new Error(errorMessage);
      err.status = response.status;
      err.responseBody = parsed;
      throw err;
    }

    return parsed;
  }

  // ==========================================
  // 3. REUSABLE MESSAGE BUILDER FOR EXTRA FIELDS
  // ==========================================
  function buildEnquiryMessage(primaryMessage, extraFields) {
    const lines = [];
    if (primaryMessage && String(primaryMessage).trim()) {
      lines.push(`Requirement: ${String(primaryMessage).trim()}`);
    }
    for (const [key, val] of Object.entries(extraFields || {})) {
      if (val !== undefined && val !== null && String(val).trim() !== '') {
        lines.push(`${key}: ${String(val).trim()}`);
      }
    }
    return lines.join('\n') || 'Enquiry submitted from website.';
  }

  // ==========================================
  // 4. INTERACTION TRACKING
  // ==========================================
  async function trackInteraction(interactionType) {
    if (!interactionType) return;

    // Debounce identical clicks within 2.5 seconds
    const now = Date.now();
    const lastTime = interactionDebounce.get(interactionType) || 0;
    if (now - lastTime < 2500) {
      return;
    }
    interactionDebounce.set(interactionType, now);

    try {
      await postJson(MIND_AXIS_CONFIG.endpoints.websiteInteractions, {
        companyCode: MIND_AXIS_CONFIG.companyCode,
        interactionType: interactionType
      });
    } catch (err) {
      // Non-blocking: fail quietly on interactions so user journey is never disrupted
      console.warn('[MindAxis CRM] Interaction tracking note:', err.message || err);
    }
  }

  // ==========================================
  // 5. WEBSITE ENQUIRY INTEGRATION (API ONLY)
  // ==========================================
  async function sendWebsiteEnquiry({ name, phoneNumber, email, message }) {
    if (!name || !phoneNumber || !message) {
      throw new Error('Name, Phone Number, and Message are required.');
    }

    return await postJson(MIND_AXIS_CONFIG.endpoints.websiteEnquiries, {
      companyCode: MIND_AXIS_CONFIG.companyCode,
      name: String(name).trim(),
      phoneNumber: String(phoneNumber).trim(),
      email: email ? String(email).trim() : '',
      message: String(message).trim()
    });
  }

  // ==========================================
  // 6. WHATSAPP ENQUIRY INTEGRATION
  // ==========================================
  async function sendWhatsAppEnquiry({ name, phoneNumber, service }) {
    if (!name || !phoneNumber || !service) {
      throw new Error('Name, Phone Number, and Service are required.');
    }

    // Backend WhatsAppEnquiryCreateDto accepts: companyCode, name, phoneNumber, service
    return await postJson(MIND_AXIS_CONFIG.endpoints.whatsappEnquiries, {
      companyCode: MIND_AXIS_CONFIG.companyCode,
      name: String(name).trim(),
      phoneNumber: String(phoneNumber).trim(),
      service: String(service).trim()
    });
  }

  // ==========================================
  // 7. WHATSAPP ENQUIRY MODAL UI
  // ==========================================
  const modalStyles = `
    .maxis-modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(15, 23, 42, 0.72);
      backdrop-filter: blur(5px);
      -webkit-backdrop-filter: blur(5px);
      z-index: 999999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.25s ease, visibility 0.25s ease;
      box-sizing: border-box;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .maxis-modal-overlay.active {
      opacity: 1;
      visibility: visible;
    }
    .maxis-modal-card {
      background: #ffffff;
      width: 100%;
      max-width: 480px;
      border-radius: 16px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35);
      overflow: hidden;
      transform: scale(0.95);
      transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      display: flex;
      flex-direction: column;
      max-height: 90vh;
      box-sizing: border-box;
    }
    .maxis-modal-overlay.active .maxis-modal-card {
      transform: scale(1);
    }
    .maxis-modal-header {
      background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
      color: #ffffff;
      padding: 20px 24px;
      position: relative;
      border-bottom: 3px solid #f58220;
    }
    .maxis-modal-header h3 {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 10px;
      color: #ffffff;
    }
    .maxis-modal-header h3 svg {
      width: 24px;
      height: 24px;
      fill: #25D366;
    }
    .maxis-modal-header p {
      margin: 6px 0 0 0;
      font-size: 0.875rem;
      color: #94a3b8;
    }
    .maxis-modal-close {
      position: absolute;
      top: 16px;
      right: 16px;
      background: rgba(255, 255, 255, 0.1);
      border: none;
      color: #cbd5e1;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      transition: background 0.2s, color 0.2s;
    }
    .maxis-modal-close:hover {
      background: rgba(255, 255, 255, 0.25);
      color: #ffffff;
    }
    .maxis-modal-body {
      padding: 24px;
      overflow-y: auto;
      box-sizing: border-box;
    }
    .maxis-field {
      margin-bottom: 16px;
    }
    .maxis-field label {
      display: block;
      font-size: 0.85rem;
      font-weight: 600;
      color: #334155;
      margin-bottom: 6px;
    }
    .maxis-field input,
    .maxis-field select,
    .maxis-field textarea {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 0.95rem;
      color: #1e293b;
      background-color: #f8fafc;
      transition: border-color 0.2s, background-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
      font-family: inherit;
    }
    .maxis-field input:focus,
    .maxis-field select:focus,
    .maxis-field textarea:focus {
      outline: none;
      border-color: #f58220;
      background-color: #ffffff;
      box-shadow: 0 0 0 3px rgba(245, 130, 32, 0.15);
    }
    .maxis-field textarea {
      resize: vertical;
      min-height: 70px;
    }
    .maxis-btn-submit {
      width: 100%;
      background: #25D366;
      color: #ffffff;
      border: none;
      padding: 12px 18px;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: background-color 0.2s, transform 0.1s;
      box-shadow: 0 4px 12px rgba(37, 211, 102, 0.35);
    }
    .maxis-btn-submit:hover:not(:disabled) {
      background: #20ba59;
      transform: translateY(-1px);
    }
    .maxis-btn-submit:disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }
    .maxis-alert {
      padding: 12px 14px;
      border-radius: 8px;
      font-size: 0.875rem;
      margin-bottom: 16px;
      display: none;
      line-height: 1.4;
    }
    .maxis-alert.error {
      display: block;
      background: #fef2f2;
      color: #991b1b;
      border: 1px solid #fecaca;
    }
    .maxis-alert.success {
      display: block;
      background: #f0fdf4;
      color: #166534;
      border: 1px solid #bbf7d0;
    }
    .maxis-fallback-actions {
      margin-top: 10px;
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .maxis-fallback-actions button {
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      border: none;
    }
    .maxis-btn-retry {
      background: #f58220;
      color: #fff;
    }
    .maxis-btn-continue {
      background: #0284c7;
      color: #fff;
    }
    .maxis-footer-note {
      text-align: center;
      font-size: 0.75rem;
      color: #64748b;
      margin-top: 12px;
    }
  `;

  const modalHtml = `
    <div id="mindaxis-whatsapp-modal" class="maxis-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="maxis-modal-title">
      <div class="maxis-modal-card">
        <div class="maxis-modal-header">
          <h3 id="maxis-modal-title">
            <svg viewBox="0 0 448 512" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
            Connect on WhatsApp
          </h3>
          <p>Direct enquiry to FibroDrain technical & sales team</p>
          <button type="button" class="maxis-modal-close" aria-label="Close modal">&times;</button>
        </div>
        <div class="maxis-modal-body">
          <div id="maxis-modal-alert" class="maxis-alert"></div>
          
          <form id="maxis-whatsapp-form">
            <div class="maxis-field">
              <label for="maxis-name">Your Full Name *</label>
              <input type="text" id="maxis-name" name="name" placeholder="e.g. Rajesh Sharma" required autocomplete="name" pattern="[A-Za-z\s.'-]+" title="Please enter letters only (no numbers)." />
            </div>

            <div class="maxis-field">
              <label for="maxis-phone">Mobile / WhatsApp Number *</label>
              <input type="tel" id="maxis-phone" name="phone" inputmode="numeric" placeholder="e.g. 9876543210" required autocomplete="tel" pattern="[0-9]{7,15}" title="Please enter numbers only" />
            </div>

            <div class="maxis-field">
              <label for="maxis-service">Product / Service *</label>
              <select id="maxis-service" name="service" required>
                <option value="">Select a Product</option>
                <option value="Solid Top Manhole Covers With Frame">Solid Top Manhole Covers With Frame</option>
                <option value="Multiple Manhole Covers With Frame">Multiple Manhole Covers With Frame</option>
                <option value="Recessed Manhole Covers With Frame">Recessed Manhole Covers With Frame</option>
                <option value="Air & Watertight Manhole Covers">Air & Watertight Manhole Covers</option>
                <option value="FRP Gratings">FRP Gratings</option>
                <option value="Water Gully Covers">Water Gully Covers</option>
                <option value="FRP / GRP Drain Channels">FRP / GRP Drain Channels</option>
                <option value="FRP Tree Gratings">FRP Tree Gratings</option>
                <option value="FRP L Angle">FRP L Angle</option>
                <option value="Hinged Water Tank Covers">Hinged Water Tank Covers</option>
                <option value="FRP Chambers">FRP Chambers</option>
                <option value="Manhole Cover Lifting Accessories">Manhole Cover Lifting Accessories</option>
                <option value="General FRP Drainage Enquiry">General FRP Drainage Enquiry</option>
              </select>
            </div>

            <div class="maxis-field">
              <label for="maxis-message">Requirements / Message (optional)</label>
              <textarea id="maxis-message" name="message" placeholder="Size, quantity, load capacity (e.g. 12.5T, 25T, 40T)..."></textarea>
            </div>

            <button type="submit" id="maxis-submit-btn" class="maxis-btn-submit">
              <svg width="20" height="20" viewBox="0 0 448 512" fill="currentColor"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
              <span>Continue to WhatsApp &rarr;</span>
            </button>

            <p class="maxis-footer-note">Your enquiry is recorded with FibroDrain CRM. You can review and send your message on WhatsApp.</p>
          </form>
        </div>
      </div>
    </div>
  `;

  function ensureModalInDom() {
    if (document.getElementById('mindaxis-whatsapp-modal')) return;

    const styleEl = document.createElement('style');
    styleEl.id = 'mindaxis-modal-styles';
    styleEl.textContent = modalStyles;
    document.head.appendChild(styleEl);

    const container = document.createElement('div');
    container.innerHTML = modalHtml;
    document.body.appendChild(container.firstElementChild);

    initModalEvents();
  }

  function getAutoSelectedService() {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('solid') || path.includes('frp-manhole-cover-with-frame')) {
      return 'Solid Top Manhole Covers With Frame';
    }
    if (path.includes('multiple')) {
      return 'Multiple Manhole Covers With Frame';
    }
    if (path.includes('recessed')) {
      return 'Recessed Manhole Covers With Frame';
    }
    if (path.includes('air-water') || path.includes('air-and-water')) {
      return 'Air & Watertight Manhole Covers';
    }
    if (path.includes('grating')) {
      return 'FRP Gratings';
    }
    if (path.includes('gully')) {
      return 'Water Gully Covers';
    }
    if (path.includes('drain-channel')) {
      return 'FRP / GRP Drain Channels';
    }
    if (path.includes('tree-grating')) {
      return 'FRP Tree Gratings';
    }
    if (path.includes('l-angle')) {
      return 'FRP L Angle';
    }
    if (path.includes('tank-cover')) {
      return 'Hinged Water Tank Covers';
    }
    if (path.includes('chamber')) {
      return 'FRP Chambers';
    }
    return '';
  }

  function openWhatsAppModal(preferredService) {
    ensureModalInDom();
    const modal = document.getElementById('mindaxis-whatsapp-modal');
    if (!modal) return;

    const serviceSelect = document.getElementById('maxis-service');
    const autoService = preferredService || getAutoSelectedService();
    if (serviceSelect && autoService) {
      serviceSelect.value = autoService;
    }

    const alertBox = document.getElementById('maxis-modal-alert');
    if (alertBox) {
      alertBox.className = 'maxis-alert';
      alertBox.innerHTML = '';
      alertBox.style.display = 'none';
    }

    modal.classList.add('active');
    setTimeout(() => {
      const nameInput = document.getElementById('maxis-name');
      if (nameInput) nameInput.focus();
    }, 100);
  }

  function closeWhatsAppModal() {
    const modal = document.getElementById('mindaxis-whatsapp-modal');
    if (modal) modal.classList.remove('active');
  }

  function buildWhatsAppUrl(name, phone, service, message) {
    let msg = `*New WhatsApp Enquiry - FibroDrain*\n`;
    msg += `*Name:* ${name}\n`;
    msg += `*Phone:* ${phone}\n`;
    msg += `*Product/Service:* ${service}\n`;
    if (message) {
      msg += `*Message:* ${message}\n`;
    }
    msg += `*Source:* Website Direct`;

    return `https://wa.me/${MIND_AXIS_CONFIG.businessWhatsApp}?text=${encodeURIComponent(msg)}`;
  }

  function initModalEvents() {
    const modal = document.getElementById('mindaxis-whatsapp-modal');
    if (!modal || modal.dataset.initialized === '1') return;
    modal.dataset.initialized = '1';

    const closeBtn = modal.querySelector('.maxis-modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeWhatsAppModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeWhatsAppModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeWhatsAppModal();
      }
    });

    const form = document.getElementById('maxis-whatsapp-form');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = document.getElementById('maxis-submit-btn');
        const alertBox = document.getElementById('maxis-modal-alert');
        const name = (document.getElementById('maxis-name')?.value || '').trim();
        const phone = (document.getElementById('maxis-phone')?.value || '').trim();
        const service = (document.getElementById('maxis-service')?.value || '').trim();
        const message = (document.getElementById('maxis-message')?.value || '').trim();

        if (!name || !phone || !service) {
          if (alertBox) {
            alertBox.className = 'maxis-alert error';
            alertBox.textContent = 'Please fill all required fields (Name, Phone, Service).';
            alertBox.style.display = 'block';
          }
          return;
        }

        // Prevent duplicate submissions
        if (submitBtn.disabled) return;
        submitBtn.disabled = true;
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span>Saving to CRM...</span>`;

        alertBox.className = 'maxis-alert';
        alertBox.style.display = 'none';
        alertBox.innerHTML = '';

        // Prepare blank popup window to prevent browser popup blockers on async redirect
        let popupWindow = null;
        try {
          popupWindow = window.open('about:blank', '_blank');
        } catch (e) {
          popupWindow = null;
        }

        const whatsappUrl = buildWhatsAppUrl(name, phone, service, message);

        try {
          // Send to MindAxis CRM WhatsApp Enquiries
          await sendWhatsAppEnquiry({ name, phoneNumber: phone, service });

          // CRM Confirmed Success
          alertBox.className = 'maxis-alert success';
          alertBox.innerHTML = '<strong>Enquiry Saved to CRM!</strong> Opening WhatsApp now...';
          alertBox.style.display = 'block';

          if (popupWindow) {
            popupWindow.location.href = whatsappUrl;
          } else {
            window.open(whatsappUrl, '_blank') || (window.location.href = whatsappUrl);
          }

          setTimeout(() => {
            closeWhatsAppModal();
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
          }, 1500);

        } catch (err) {
          // CRM Failure - Preserve entered data and do not claim success
          if (popupWindow && !popupWindow.closed) {
            popupWindow.close();
          }

          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;

          console.error('[MindAxis CRM] WhatsApp Enquiry Error:', err);

          const errDetail = err.message || 'Unable to connect to CRM backend.';
          alertBox.className = 'maxis-alert error';
          alertBox.innerHTML = `
            <strong>CRM Submission Notice:</strong> ${errDetail}
            <div style="margin-top:6px;font-size:0.8rem;color:#7f1d1d;">
              Your information is preserved. You can retry CRM sync or continue directly to WhatsApp.
            </div>
            <div class="maxis-fallback-actions">
              <button type="button" class="maxis-btn-retry" id="maxis-retry-btn">Retry CRM Sync</button>
              <button type="button" class="maxis-btn-continue" id="maxis-continue-direct-btn">Continue to WhatsApp &rarr;</button>
            </div>
          `;
          alertBox.style.display = 'block';

          // Bind fallback action buttons
          const retryBtn = document.getElementById('maxis-retry-btn');
          if (retryBtn) {
            retryBtn.onclick = () => {
              form.requestSubmit();
            };
          }

          const continueBtn = document.getElementById('maxis-continue-direct-btn');
          if (continueBtn) {
            continueBtn.onclick = () => {
              window.open(whatsappUrl, '_blank') || (window.location.href = whatsappUrl);
              closeWhatsAppModal();
            };
          }
        }
      });
    }
  }

  // ==========================================
  // 8. GLOBAL CLICK INTERCEPTOR & INTERACTION TRACKER
  // ==========================================
  function setupGlobalInteractionListeners() {
    // Intercept clicks using document capture to run ahead of default or framework handlers
    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!target) return;

      // 1. WhatsApp floating button or direct WhatsApp links
      const whatsappBtn = target.closest(
        'a[href*="wa.me"], a[href*="whatsapp.com"], a.FloatingButtons-module__ERG-XG__green, a.fibro-btn-whatsapp, [data-whatsapp-trigger]'
      );

      if (whatsappBtn) {
        event.preventDefault();
        event.stopPropagation();

        trackInteraction('WhatsAppClick');
        openWhatsAppModal();
        return;
      }

      // 2. Call / Phone links
      const phoneLink = target.closest('a[href^="tel:"], .FloatingButtons-module__ERG-XG__lightGreen, .fibro-btn-phone');
      if (phoneLink) {
        trackInteraction('CallClick');
        // Do not prevent default so tel: proceeds naturally
        return;
      }

      // 3. Email links, web compose links, or email text clicks
      const emailLink = target.closest('a[href^="mailto:"], a[href*="mail.google.com"], .fibro-btn-mail');
      if (emailLink) {
        trackInteraction('EmailClick');
        // Do not prevent default so email link proceeds naturally
        return;
      }

      // Check if clicked element displays the business email text
      const emailTextEl = target.closest('.footer-module__b7Z0WW__contactItem, .contact-module__IeTX0a__contactItem');
      if (emailTextEl && emailTextEl.textContent.includes('fibrodrain@gmail.com')) {
        trackInteraction('EmailClick');
        return;
      }
    }, true);
  }

  // ==========================================
  // 9. GET-QUOTE / ENQUIRY FORM INTEGRATION (API ONLY)
  // ==========================================
  async function handleQuoteFormSubmit(event) {
    const form = event.target || (event.currentTarget && event.currentTarget.closest ? event.currentTarget.closest('form') : event.currentTarget);
    if (!form || form.id === 'maxis-whatsapp-form') return;

    // Check if it's the quote/enquiry form
    const isQuoteForm = form.classList.contains('GetQuote-module__Ld4esW__contactForm') ||
      form.id === 'get-quote-form' ||
      (form.action && form.action.includes('enquiry.mindaxiss.com')) ||
      form.querySelector('[name="subject"], [name="country_code"]');

    if (!isQuoteForm) return;

    // CRITICAL: Prevent default POST submission to old enquiry endpoint
    if (event.preventDefault) event.preventDefault();
    if (event.stopPropagation) event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();

    // Prevent duplicate in-flight processing
    if (form._maxisInFlight) return;

    // Form validation check
    if (form.checkValidity && !form.checkValidity()) {
      if (form.reportValidity) form.reportValidity();
      return;
    }

    form._maxisInFlight = true;

    // Extract form values
    const name = (form.querySelector('[name="name"]')?.value || '').trim();
    const email = (form.querySelector('[name="email"]')?.value || '').trim();
    const countryCode = (form.querySelector('[name="country_code"]')?.value || '+91').trim();
    const rawPhone = (form.querySelector('[name="phone"]')?.value || '').trim();
    const address = (form.querySelector('[name="address"]')?.value || '').trim();
    const subject = (form.querySelector('[name="subject"]')?.value || '').trim();
    const rawMessage = (form.querySelector('[name="message"]')?.value || '').trim();

    const fullPhone = countryCode ? `${countryCode} ${rawPhone}`.trim() : rawPhone;

    // Map extra fields (Subject, Address) into readable key-value pairs inside message
    const combinedMessage = buildEnquiryMessage(rawMessage, {
      'Subject': subject,
      'Address': address
    });

    // Find or create UI alert element for status feedback
    let alertBox = form.querySelector('.maxis-quote-alert') || document.getElementById('get-quote-alert');
    if (!alertBox) {
      alertBox = document.createElement('div');
      alertBox.className = 'maxis-quote-alert';
      alertBox.style.cssText = 'margin-top:14px;padding:12px 16px;border-radius:8px;font-size:14px;line-height:1.4;transition:all 0.3s;';
      const submitBtnEl = form.querySelector('button[type="submit"]') || form.querySelector('button');
      if (submitBtnEl && submitBtnEl.parentNode) {
        submitBtnEl.parentNode.insertBefore(alertBox, submitBtnEl.nextSibling);
      } else {
        form.appendChild(alertBox);
      }
    }

    // Submit button loading state
    const submitBtn = form.querySelector('button[type="submit"]') || form.querySelector('button');
    let originalBtnText = '';
    if (submitBtn) {
      submitBtn.disabled = true;
      originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Submitting Enquiry...</span>';
    }

    alertBox.style.display = 'none';

    // SUBMIT EXCLUSIVELY TO MINDAXIS CRM API
    try {
      await sendWebsiteEnquiry({
        name: name,
        phoneNumber: fullPhone,
        email: email,
        message: combinedMessage
      });

      // SUCCESS: Show user-friendly confirmation and reset form
      alertBox.style.display = 'block';
      alertBox.style.backgroundColor = '#f0fdf4';
      alertBox.style.color = '#166534';
      alertBox.style.border = '1px solid #bbf7d0';
      alertBox.innerHTML = '<strong>✓ Thank you!</strong> Your enquiry has been submitted successfully. Our team will contact you shortly.';

      form.reset();

    } catch (err) {
      // FAILURE: Show user-friendly error message, preserve entered data, allow retry
      console.error('[MindAxis CRM] Website enquiry submission error:', err);
      alertBox.style.display = 'block';
      alertBox.style.backgroundColor = '#fef2f2';
      alertBox.style.color = '#991b1b';
      alertBox.style.border = '1px solid #fecaca';
      alertBox.innerHTML = '<strong>Submission Notice:</strong> Unable to submit your enquiry at the moment. Please try again or call us directly at <a href="tel:+919637819378" style="color:#f58220;text-decoration:underline;font-weight:600;">+91 96378 19378</a>.';
    } finally {
      form._maxisInFlight = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    }
  }

  function setupFormFieldSanitization() {
    const isNameField = (el) =>
      el && el.tagName === 'INPUT' && el.name === 'name' &&
      el.closest('#get-quote-form, #maxis-whatsapp-form, .GetQuote-module__Ld4esW__contactForm');
    const isPhoneField = (el) =>
      el && el.tagName === 'INPUT' && el.name === 'phone' &&
      el.closest('#get-quote-form, #maxis-whatsapp-form, .GetQuote-module__Ld4esW__contactForm');

    const nativeValueSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;

    document.addEventListener('beforeinput', (e) => {
      if (!e.data) return;
      if (isNameField(e.target) && /[^a-zA-Z\s.'-]/.test(e.data)) {
        e.preventDefault();
      } else if (isPhoneField(e.target) && /\D/.test(e.data)) {
        e.preventDefault();
      }
    }, true);

    document.addEventListener('input', (e) => {
      const el = e.target;
      let cleaned = null;
      if (isNameField(el)) {
        cleaned = el.value.replace(/[^a-zA-Z\s.'-]/g, '');
      } else if (isPhoneField(el)) {
        cleaned = el.value.replace(/\D/g, '');
        if (el.maxLength > 0) cleaned = cleaned.slice(0, el.maxLength);
      }
      if (cleaned !== null && el.value !== cleaned) {
        if (nativeValueSetter) nativeValueSetter.call(el, cleaned);
        else el.value = cleaned;
      }
    }, true);
  }

  function setupQuoteFormIntegration() {
    // Intercept submit event in capture phase to completely replace default submission
    document.addEventListener('submit', handleQuoteFormSubmit, true);
  }

  // ==========================================
  // 10. INITIALIZATION
  // ==========================================
  function init() {
    ensureModalInDom();
    setupGlobalInteractionListeners();
    setupFormFieldSanitization();
    setupQuoteFormIntegration();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Public API
  window.MindAxisCRM = {
    config: MIND_AXIS_CONFIG,
    sendWebsiteEnquiry,
    sendWhatsAppEnquiry,
    trackInteraction,
    openWhatsAppModal,
    closeWhatsAppModal,
    buildEnquiryMessage,
    handleQuoteSubmit: handleQuoteFormSubmit
  };

})();
