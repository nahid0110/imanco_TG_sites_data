// Main PWA & Mobile Helper Script for Telecom TT Management System
(function () {
  // Register Service Worker for GitHub Pages & Mobile PWA support
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then(function (registration) {
          console.log('Service Worker registered with scope:', registration.scope);
        })
        .catch(function (error) {
          console.warn('Service Worker registration failed:', error);
        });
    });
  }

  // Mobile viewport & touch ergonomics helper
  document.addEventListener('DOMContentLoaded', function () {
    // Ensure inputs do not trigger accidental zoom on iOS when focused on mobile
    if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
      const inputs = document.querySelectorAll('input, select, textarea');
      inputs.forEach(function (el) {
        const computedFontSize = window.getComputedStyle(el).fontSize;
        const pxVal = parseFloat(computedFontSize);
        if (!isNaN(pxVal) && pxVal < 16) {
          el.style.fontSize = '16px';
        }
      });
    }
  });
})();
