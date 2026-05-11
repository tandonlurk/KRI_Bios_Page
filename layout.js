const HEADER_HTML = `
  <div class="header-utility">
    <div class="header-utility__inner">
      <a href="#" class="header-wordmark" aria-label="Northeastern University">
        <svg viewBox="0 0 260 38" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="38" height="38" fill="#C8102E"/>
          <text x="6" y="28" font-family="Lato, sans-serif" font-weight="900" font-size="26" fill="#fff">N</text>
          <text x="46" y="14" font-family="Lato, sans-serif" font-weight="900" font-size="11" fill="#fff" letter-spacing="0.5">NORTHEASTERN UNIVERSITY</text>
        </svg>
      </a>
      <div class="header-utility-links">
        <a href="#">President Aoun</a>
        <a href="#">Events</a>
        <a href="#">Athletics</a>
        <a href="#">Student Life</a>
        <a href="#">Alumni</a>
      </div>
    </div>
  </div>
  <div class="header-main">
    <div class="header-main__inner">
      <nav class="header-nav" aria-label="Primary navigation">
        <a href="#">Admissions</a>
        <a href="#">Academics</a>
        <a href="#">Research</a>
        <a href="#">Experiential Learning</a>
        <a href="#">Global</a>
        <a href="#">About</a>
        <a href="#">Campuses</a>
      </nav>
      <div class="header-actions">
        <button class="header-actions__search" aria-label="Search">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="22" y2="22"/>
          </svg>
        </button>
        <a href="#" class="header-nav header-actions__cta">Make a Gift</a>
      </div>
    </div>
  </div>
`;

const FOOTER_HTML = `
  <footer class="footer">
    <div class="footer-top">
      <div class="footer-brand">
        <svg viewBox="0 0 220 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="32" height="32" fill="#C8102E"/>
          <text x="5" y="24" font-family="Lato, sans-serif" font-weight="900" font-size="22" fill="#fff">N</text>
          <text x="40" y="12" font-family="Lato, sans-serif" font-weight="900" font-size="10" fill="#fff" letter-spacing="0.5">NORTHEASTERN</text>
          <text x="40" y="26" font-family="Lato, sans-serif" font-weight="400" font-size="10" fill="#fff" letter-spacing="0.3">UNIVERSITY</text>
        </svg>
        <div class="footer-social">
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="X">𝕏</a>
          <a href="#" aria-label="YouTube">▶</a>
          <a href="#" aria-label="LinkedIn">in</a>
          <a href="#" aria-label="Instagram">◎</a>
        </div>
      </div>
      <div class="footer-col">
        <h3>Quick Links</h3>
        <ul>
          <li><a href="#">Registrar</a></li>
          <li><a href="#">Directory</a></li>
          <li><a href="#">Libraries</a></li>
          <li><a href="#">Emergency Info</a></li>
          <li><a href="#">Careers</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Research</h3>
        <ul>
          <li><a href="#">KRI Home</a></li>
          <li><a href="#">Institutes</a></li>
          <li><a href="#">PhD Research</a></li>
          <li><a href="#">Undergraduate</a></li>
          <li><a href="#">Health</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Academics</h3>
        <ul>
          <li><a href="#">Undergraduate</a></li>
          <li><a href="#">Graduate</a></li>
          <li><a href="#">Doctoral</a></li>
          <li><a href="#">Online</a></li>
          <li><a href="#">Co-op</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="footer-bottom__inner">
        <p>© 2026 Northeastern University</p>
        <div class="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Accessibility</a>
          <a href="#">Cookie Settings</a>
        </div>
      </div>
    </div>
  </footer>
`;

document.addEventListener('DOMContentLoaded', () => {
  const h = document.getElementById('site-header');
  const f = document.getElementById('site-footer');
  if (h) h.innerHTML = HEADER_HTML;
  if (f) f.innerHTML = FOOTER_HTML;
});
