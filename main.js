/* ══════════════════════════════════════
   main.js  —  Home / Error / Fog / Menu
   ══════════════════════════════════════ */

const ERRORS = [
  { title: "Excessive carbon dioxide!", msg: 'Click "Fix" button to fix the error' },
  { title: "Oxygen levels critical!",   msg: 'Click "Fix" button to fix the error' },
  { title: "Forest imbalance detected!",msg: 'Click "Fix" button to fix the error' },
  { title: "Mycelium network overload!",msg: 'Click "Fix" button to fix the error' },
  { title: "Spore storm incoming!",     msg: 'Click "Fix" button to fix the error' },
];

function randomPos(w, h) {
  return {
    left: Math.random() * (window.innerWidth  - w - 40) + 20,
    top:  Math.random() * (window.innerHeight - h - 40) + 20,
  };
}

function createErrorPopup(errData, isFix, delay) {
  const overlay = document.getElementById('error-overlay');
  const el = document.createElement('div');
  el.className = 'error-popup';

  const p = randomPos(470, 160);
  el.style.left = p.left + 'px';
  el.style.top  = p.top  + 'px';

  el.innerHTML = `
    <div class="err-titlebar">
      <span>Error ! Error ! Error ! Error !</span>
      <div class="err-close" onclick="dismissPopup(this.closest('.error-popup'))">✕</div>
    </div>
    <div class="err-body">
      <div class="err-icon">✕</div>
      <div class="err-text">
        <h3>${errData.title}</h3>
        <p>${errData.msg}</p>
        ${isFix ? `<button class="err-fix-btn" onclick="onFix()">Fix</button>` : ''}
      </div>
    </div>`;

  overlay.appendChild(el);
  setTimeout(() => {
    el.classList.add('show');
    setTimeout(() => el.classList.add('shake'), 300);
  }, delay);
  return el;
}

function dismissPopup(el) {
  el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
  el.style.opacity = '0';
  el.style.transform = 'scale(0.8)';
  setTimeout(() => el.remove(), 200);
}

function onClickHere() {
  const overlay = document.getElementById('error-overlay');
  overlay.classList.add('active');

  const shuffled = [...ERRORS].sort(() => Math.random() - 0.5).slice(0, 4);
  shuffled.forEach((e, i) => createErrorPopup(e, false, i * 180));

  setTimeout(() => {
    const fixEl = createErrorPopup(
      { title: "Excessive carbon dioxide!", msg: 'Click "Fix" button to fix the error' },
      true, 0
    );
    fixEl.style.left = (window.innerWidth  / 2 - 235) + 'px';
    fixEl.style.top  = (window.innerHeight / 2 - 100) + 'px';
  }, shuffled.length * 180 + 100);
}

function onFix() {
  const overlay = document.getElementById('error-overlay');
  overlay.querySelectorAll('.error-popup').forEach(el => {
    el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    el.style.opacity = '0';
    el.style.transform = 'scale(0.7)';
    setTimeout(() => el.remove(), 300);
  });
  setTimeout(() => {
    overlay.classList.remove('active');
    showFogToMenu();
  }, 400);
}

function showFogToMenu() {
  document.getElementById('screen-home').style.display = 'none';
  const fog  = document.getElementById('screen-fog');
  const menu = document.getElementById('screen-menu');
  const fogText = document.getElementById('fog-text');

  // Reset fog text state
  fogText.classList.remove('visible');

  // Show fog screen
  fog.classList.add('active');
  fog.style.display = 'flex';
  fog.style.opacity = '1';
  fog.classList.remove('fade-out');

  // Animate text in after a short delay
  setTimeout(() => {
    fogText.classList.add('visible');
  }, 400);

  // After text is read, fade fog out and show menu
  setTimeout(() => {
    // First fade text out
    fogText.classList.remove('visible');

    setTimeout(() => {
      fog.classList.add('fade-out');
      menu.style.display = 'flex';
      menu.style.opacity = '0';

      setTimeout(() => {
        fog.style.display = 'none';
        fog.classList.remove('fade-out');
        menu.classList.add('active', 'fade-in');
      }, 1500);
    }, 600);

  }, 4500); // text visible for ~3.5s
}

/* Menu button — navigate to separate page */
function goTo(page) {
  const fadeLayer = document.getElementById('fade-layer');
  fadeLayer.classList.add('on');
  setTimeout(() => {
    window.location.href = page;
  }, 350);
}
