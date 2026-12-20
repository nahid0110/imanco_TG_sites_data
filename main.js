// main.js - PWA Service Worker Registration, Install Handler & Online/Offline Status
(function () {
  let deferredInstallPrompt = null;

  // Register Service Worker with relative path for GitHub Pages compatibility
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js', { scope: './' })
        .then((reg) => {
          console.log('[PWA] Service Worker registered successfully:', reg.scope);

          // Check for updates automatically
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  console.log('[PWA] New version cached and ready.');
                }
              });
            }
          });
        })
        .catch((err) => {
          console.warn('[PWA] Service Worker registration failed:', err);
        });
    });
  }

  // Inject subtle Online/Offline indicator & Install App button into Navbar
  document.addEventListener('DOMContentLoaded', () => {
    const navbarNav = document.querySelector('#navbarNav .navbar-nav');
    if (navbarNav) {
      // Online/Offline Status Pill
      const statusLi = document.createElement('li');
      statusLi.className = 'nav-item d-flex align-items-center ms-lg-2';
      statusLi.innerHTML = `
        <span id="pwaNetworkStatus" class="badge rounded-pill" style="font-size: 0.72rem; padding: 5px 10px;">
          <i class="fa-solid fa-circle me-1" style="font-size: 0.55rem;"></i>Online
        </span>
      `;
      navbarNav.appendChild(statusLi);

      // Install App Button (hidden until browser fires beforeinstallprompt)
      const installLi = document.createElement('li');
      installLi.className = 'nav-item d-flex align-items-center ms-lg-1';
      installLi.id = 'pwaInstallNavItem';
      installLi.style.display = 'none';
      installLi.innerHTML = `
        <button type="button" id="pwaInstallBtn" class="btn btn-sm fw-bold" style="background-color: #FFA803; color: #0f172a; border-radius: 6px; font-size: 0.78rem; padding: 4px 10px;">
          <i class="fa-solid fa-download me-1"></i>Install App
        </button>
      `;
      navbarNav.appendChild(installLi);

      const installBtn = document.getElementById('pwaInstallBtn');
      if (installBtn) {
        installBtn.addEventListener('click', async () => {
          if (!deferredInstallPrompt) return;
          deferredInstallPrompt.prompt();
          const { outcome } = await deferredInstallPrompt.userChoice;
          console.log('[PWA] Install prompt outcome:', outcome);
          deferredInstallPrompt = null;
          installLi.style.display = 'none';
        });
      }

      updateNetworkStatusUI();
    }
  });

  function updateNetworkStatusUI() {
    const badge = document.getElementById('pwaNetworkStatus');
    if (!badge) return;
    if (navigator.onLine) {
      badge.style.backgroundColor = 'rgba(22, 163, 74, 0.25)';
      badge.style.color = '#86efac';
      badge.style.border = '1px solid rgba(134, 239, 172, 0.4)';
      badge.innerHTML = '<i class="fa-solid fa-circle me-1" style="font-size: 0.55rem; color: #22c55e;"></i>Online';
    } else {
      badge.style.backgroundColor = 'rgba(234, 88, 12, 0.28)';
      badge.style.color = '#fdba74';
      badge.style.border = '1px solid rgba(253, 186, 116, 0.45)';
      badge.innerHTML = '<i class="fa-solid fa-wifi me-1" style="font-size: 0.65rem; color: #f97316;"></i>Offline Mode';
    }
  }

  window.addEventListener('online', updateNetworkStatusUI);
  window.addEventListener('offline', updateNetworkStatusUI);

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const installLi = document.getElementById('pwaInstallNavItem');
    if (installLi) {
      installLi.style.display = 'flex';
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    const installLi = document.getElementById('pwaInstallNavItem');
    if (installLi) {
      installLi.style.display = 'none';
    }
    console.log('[PWA] App installed successfully!');
  });
})();
