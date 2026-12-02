/*
 * THE OBSERVATORY // STORM OUTAGE
 * A fictional narrative status page. No live weather, camera, or network data.
 * Remove body.storm-outage and the outage panel to restore the regular site.
 */
(() => {
  'use strict';
  const outage = document.getElementById('stormOutage');
  const snow = document.getElementById('stormSnow');
  const retry = document.getElementById('stormRetryConnection');
  const log = document.getElementById('stormConnectionLog');
  const status = document.getElementById('stormRetryStatus');
  const detailPanel = document.getElementById('stormDiagnostics');
  const openDetails = document.getElementById('stormOpenDiagnostics');
  const closeDetails = document.getElementById('stormCloseDiagnostics');
  const shade = document.getElementById('stormDiagnosticsShade');
  const shell = outage?.querySelector('.storm-v16-shell');
  if (!outage || !snow || !retry || !log || !detailPanel || !openDetails || !closeDetails || !document.body.classList.contains('storm-outage')) return;

  function setDetailsOpen(open) {
    detailPanel.classList.toggle('hidden', !open);
    detailPanel.setAttribute('aria-hidden', String(!open));
    openDetails.setAttribute('aria-expanded', String(open));
    if (shell) shell.inert = open;
    if (open) {
      closeDetails.focus();
    } else {
      openDetails.focus();
    }
  }
  openDetails.addEventListener('click', () => setDetailsOpen(true));
  closeDetails.addEventListener('click', () => setDetailsOpen(false));
  shade?.addEventListener('click', () => setDetailsOpen(false));
  document.addEventListener('keydown', e => {
    if (detailPanel.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setDetailsOpen(false);
    } else if (e.key === 'Tab') {
      const controls = [...detailPanel.querySelectorAll('button:not([disabled])')];
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
  });

  // Purely cosmetic flakes, generated once. No location/weather API.
  const flakeCount = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ? 16 : 62;
  let seed = 927561;
  function rand() {
    seed = (Math.imul(1664525, seed) + 1013904223) | 0;
    return (seed >>> 0) / 4294967296;
  }
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < flakeCount; i++) {
    const flake = document.createElement('i');
    flake.className = 'storm-flake';
    flake.style.setProperty('--snow-x', (rand() * 100).toFixed(2) + 'vw');
    flake.style.setProperty('--snow-size', (1 + rand() * 2.7).toFixed(1) + 'px');
    flake.style.setProperty('--snow-speed', (3.9 + rand() * 8).toFixed(2) + 's');
    flake.style.setProperty('--snow-delay', '-' + (rand() * 11).toFixed(2) + 's');
    flake.style.setProperty('--snow-shift', (24 + rand() * 160).toFixed(0) + 'px');
    flake.style.setProperty('--snow-opacity', (.16 + rand() * .52).toFixed(2));
    fragment.appendChild(flake);
  }
  snow.appendChild(fragment);

  const diagnostics = [
    '[HARMONY-R02] TELEMETRY TIMEOUT // LINK LOST',
    '[CASINO-C03] VISUAL FEED UNAVAILABLE // PRIOR MOTION ALERT UNRESOLVED',
    '[CITY-CAMERA-BUS] OPTICAL NETWORK NOT RESPONDING',
    '[CORTEX/WEATHER] SNOWSTORM INTERFERENCE // RADIO BACKHAUL INTERRUPTED',
    '[ARCHIVE-NODE] LAST STORED FILES INTACT // LIVE SURVEILLANCE OFFLINE'
  ];
  let diagnosticIndex = 0;
  let waiting = false;
  function writeLine(message, isError = false) {
    const p = document.createElement('p');
    p.className = isError ? 'storm-log-error' : '';
    p.textContent = '> ' + message;
    log.appendChild(p);
    while (log.children.length > 5) log.firstElementChild.remove();
    log.scrollTop = log.scrollHeight;
  }
  window.setInterval(() => {
    if (document.hidden || waiting || detailPanel.classList.contains('hidden')) return;
    writeLine(diagnostics[diagnosticIndex++ % diagnostics.length]);
  }, 6500);
  retry.addEventListener('click', () => {
    if (waiting) return;
    waiting = true;
    retry.disabled = true;
    retry.textContent = '◌ CHECKING NETWORK...';
    status.textContent = 'POLLING SURVEILLANCE RELAYS / 00:01';
    writeLine('[CORTEX] ATTEMPTING UPLINK RECONNECTION...');
    window.ObservatoryAudio?.error?.();
    window.setTimeout(() => {
      writeLine('[CITY-LINK] 0 / 5 CAMERAS RESPONDING // PACKET LOSS 100%', true);
      status.textContent = 'ALL UPLINKS UNREACHABLE';
    }, 900);
    window.setTimeout(() => {
      writeLine('[WEATHER] CONNECTION FAILED // BLIZZARD DISRUPTION PERSISTS', true);
      retry.textContent = '↻ RETRY CONNECTION';
      retry.disabled = false;
      waiting = false;
      status.textContent = 'NEXT RETRY MANUAL // RESTORATION TIME UNKNOWN';
    }, 2000);
  });
})();
