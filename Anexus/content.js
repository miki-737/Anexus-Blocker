// ============================================
// ANEXUS - Content Script
// ============================================

/**
 * Este script se ejecuta en el contexto de cada página web
 * para bloquear anuncios en el DOM
 */

// Variables de configuración
let config = {
  enabled: true,
  blockAds: true,
  blockTrackers: true,
  blockPopups: true,
  blockVideos: true
};

// ============================================
// SELECTORES DE ANUNCIOS
// ============================================

const AD_SELECTORS = {
  // Google AdSense
  google: [
    '.adsbygoogle',
    'ins[class*="adsbygoogle"]',
    '[data-ad-slot]',
    '[data-ad-client]',
    'ins.adsbygoogle'
  ],

  // Contenedores de anuncios genéricos
  generic: [
    '.ad-container',
    '.advertisement',
    '.ads-container',
    '#advertisement',
    '.ad-banner',
    '.banner-ad',
    '.ads',
    '[role="complementary"] [class*="ad"]',
    '[class*="ad-wrapper"]',
    '[class*="ad-space"]',
    '[class*="advertisement"]',
    'div[id*="ad_"]',
    'div[id*="advert"]'
  ],

  // Banners
  banners: [
    '.top-banner',
    '.bottom-banner',
    '.side-banner',
    '.leaderboard',
    '[class*="banner-ad"]',
    '[class*="banner240"]',
    '[class*="banner300"]',
    '[class*="banner728"]'
  ],

  // Pop-ups y modales
  popups: [
    '.popup-ad',
    '.modal-ad',
    '.overlay-ad',
    '.interstitial',
    '[class*="popup-ad"]',
    '[class*="modal-ad"]',
    '[class*="overlay-ad"]',
    '[class*="interstitial"]'
  ],

  // YouTube
  youtube: [
    '.ytp-ad-module',
    '.ytp-ad-text-overlay',
    '.ytp-ad-player-overlay',
    '.video-ads',
    '.ytp-ad-shelf',
    '[class*="ytd-merch"]'
  ],

  // Redes sociales
  social: [
    '[data-feed-context="ad"]', // Facebook/Instagram
    '[class*="sponsored"]',
    '[class*="AdUnit"]',
    '[class*="DirectAd"]',
    '.instagram_feed_ad',
    '.facebook-ad'
  ],

  // Iframes de anuncios
  iframes: [
    'iframe[src*="ads"]',
    'iframe[src*="doubleclick"]',
    'iframe[src*="googlesyndication"]',
    'iframe[src*="googleadservices"]',
    'iframe[data-is-ad="true"]'
  ],

  // Scripts de seguimiento
  scripts: [
    'script[src*="ads.js"]',
    'script[src*="doubleclick"]',
    'script[src*="googletagmanager"]',
    'script[src*="analytics"]',
    'script[src*="facebook.com/tr"]',
    'script[src*="instagram.com/tr"]'
  ]
};

// ============================================
// FUNCIÓN PRINCIPAL DE BLOQUEO
// ============================================

/**
 * Bloquea anuncios en el DOM actual
 */
function blockAdsOnPage() {
  if (!config.enabled) return;

  const startTime = performance.now();
  let blockedCount = 0;

  // Bloquear Google AdSense
  if (config.blockAds) {
    AD_SELECTORS.google.forEach(selector => {
      try {
        document.querySelectorAll(selector).forEach(el => {
          if (hideElement(el)) blockedCount++;
        });
      } catch (e) {
        // Selector inválido, ignorar
      }
    });

    // Bloquear contenedores genéricos
    AD_SELECTORS.generic.forEach(selector => {
      try {
        document.querySelectorAll(selector).forEach(el => {
          if (hideElement(el)) blockedCount++;
        });
      } catch (e) {}
    });

    // Bloquear banners
    AD_SELECTORS.banners.forEach(selector => {
      try {
        document.querySelectorAll(selector).forEach(el => {
          if (hideElement(el) && !isVisibleContent(el)) {
            blockedCount++;
          }
        });
      } catch (e) {}
    });
  }

  // Bloquear pop-ups
  if (config.blockPopups) {
    AD_SELECTORS.popups.forEach(selector => {
      try {
        document.querySelectorAll(selector).forEach(el => {
          if (hideElement(el)) blockedCount++;
        });
      } catch (e) {}
    });
  }

  // Bloquear anuncios de YouTube
  if (config.blockVideos) {
    AD_SELECTORS.youtube.forEach(selector => {
      try {
        document.querySelectorAll(selector).forEach(el => {
          if (hideElement(el)) blockedCount++;
        });
      } catch (e) {}
    });
  }

  // Bloquear anuncios de redes sociales
  if (config.blockAds) {
    AD_SELECTORS.social.forEach(selector => {
      try {
        document.querySelectorAll(selector).forEach(el => {
          if (hideElement(el)) blockedCount++;
        });
      } catch (e) {}
    });
  }

  // Bloquear iframes de anuncios
  if (config.blockAds) {
    AD_SELECTORS.iframes.forEach(selector => {
      try {
        document.querySelectorAll(selector).forEach(el => {
          if (hideElement(el)) blockedCount++;
        });
      } catch (e) {}
    });
  }

  // Bloquear scripts de rastreadores
  if (config.blockTrackers) {
    AD_SELECTORS.scripts.forEach(selector => {
      try {
        document.querySelectorAll(selector).forEach(el => {
          if (el.parentNode) {
            el.remove();
            blockedCount++;
          }
        });
      } catch (e) {}
    });
  }

  const endTime = performance.now();
  if (blockedCount > 0) {
    console.log(`[Anexus] Bloqueados ${blockedCount} elementos en el DOM (${(endTime - startTime).toFixed(2)}ms)`);
  }

  return blockedCount;
}

/**
 * Oculta o elimina un elemento
 */
function hideElement(element) {
  try {
    // Asegurarse de que el elemento existe
    if (!element || !element.parentNode) return false;

    // Para elementos muy pequeños o scripts, eliminar directamente
    if (element.tagName === 'SCRIPT' || element.tagName === 'STYLE' || 
        (element.offsetWidth < 5 && element.offsetHeight < 5)) {
      element.remove();
      return true;
    }

    // Para otros elementos, ocultarlos
    element.style.display = 'none';
    element.style.visibility = 'hidden';
    element.setAttribute('aria-hidden', 'true');
    
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Comprueba si el elemento es contenido visible importante
 */
function isVisibleContent(element) {
  // No bloquear si es un elemento de navegación o contenido principal
  const importantTags = ['NAV', 'HEADER', 'FOOTER', 'MAIN', 'ARTICLE', 'SECTION'];
  if (importantTags.includes(element.tagName)) return true;

  // No bloquear si contiene mucho contenido de texto
  if (element.textContent.length > 500) return true;

  return false;
}

// ============================================
// OBSERVADOR DE MUTACIONES (MutationObserver)
// ============================================

/**
 * Vigila cambios en el DOM y bloquea nuevos anuncios
 */
function observePageChanges() {
  const observer = new MutationObserver((mutations) => {
    let hasNewAds = false;

    mutations.forEach((mutation) => {
      // Ignorar mutaciones de atributos style
      if (mutation.type === 'attributes' && mutation.attributeName === 'style') return;

      // Verificar nodos añadidos
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            if (isAdElement(node)) {
              hideElement(node);
              hasNewAds = true;
            }
            // Comprobar hijos del elemento
            node.querySelectorAll('[class*="ad"], [id*="ad"], [data-ad-slot]').forEach(el => {
              if (isAdElement(el)) {
                hideElement(el);
                hasNewAds = true;
              }
            });
          }
        });
      }
    });

    if (hasNewAds && config.enabled) {
      console.log('[Anexus] Nuevos anuncios bloqueados por MutationObserver');
    }
  });

  // Comenzar a observar cambios en el DOM
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'id', 'data-ad-slot', 'data-is-ad']
  });
}

/**
 * Comprueba si un elemento es un anuncio
 */
function isAdElement(element) {
  const classList = element.className || '';
  const elementId = element.id || '';
  const dataset = element.dataset || {};

  // Comprobar atributos relacionados con anuncios
  const hasAdMarker = 
    classList.includes('ad') ||
    classList.includes('advertisement') ||
    classList.includes('banner') ||
    elementId.includes('ad') ||
    elementId.includes('banner') ||
    elementId.includes('advertisement') ||
    dataset.adSlot ||
    dataset.adClient ||
    dataset.isAd;

  return hasAdMarker;
}

// ============================================
// MANEJO DE COMUNICACIÓN CON BACKGROUND
// ============================================

/**
 * Carga la configuración del background
 */
function loadConfig() {
  chrome.storage.local.get('settings', (data) => {
    if (data.settings) {
      config = { ...config, ...data.settings };
      console.log('[Anexus] Configuración cargada:', config);

      // Re-bloquear anuncios con la nueva configuración
      blockAdsOnPage();
    }
  });
}

/**
 * Escucha cambios en la configuración
 */
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'local' && changes.settings) {
    config = { ...config, ...changes.settings.newValue };
    console.log('[Anexus] Configuración actualizada por cambios en storage');

    // Re-bloquear anuncios
    setTimeout(() => blockAdsOnPage(), 100);
  }
});

// ============================================
// PROTECCIÓN CONTRA DETECCIÓN
// ============================================

/**
 * Oculta indicadores de que los anuncios están siendo bloqueados
 * Evita que los sitios detecten bloqueadores
 */
function protectAgainstDetection() {
  // Reemplazar objetos globales relacionados con anuncios
  try {
    // Google Analytics
    window.ga = function() {};
    window.gtag = function() {};
    window.dataLayer = window.dataLayer || [];

    // Facebook Pixel
    window.fbq = function() {};

    // Otros rastreadores
    window._paq = window._paq || [];
  } catch (e) {
    // Ignorar errores
  }
}

// ============================================
// PREVENCIÓN DE REDIRECCIONES A ANUNCIOS
// ============================================

/**
 * Intercepta clics en enlaces que pueden ser anuncios
 */
document.addEventListener('click', (e) => {
  if (!config.enabled) return;

  const target = e.target.closest('a, button, div[role="button"]');
  if (!target) return;

  const href = target.href || target.getAttribute('data-href') || '';
  const classList = target.className || '';

  // Patrones comunes de enlaces a anuncios
  const adPatterns = [
    /doubleclick/i,
    /googleadservices/i,
    /googlesyndication/i,
    /facebook\.com\/ads/i,
    /amazon-adsystem/i,
    /ads\.yahoo/i,
    /adserver/i
  ];

  for (let pattern of adPatterns) {
    if (pattern.test(href) || pattern.test(classList)) {
      e.preventDefault();
      e.stopPropagation();
      console.log('[Anexus] Clic en anuncio bloqueado:', href);
      return false;
    }
  }
}, true);

// ============================================
// INICIALIZACIÓN
// ============================================

// Ejecutar al cargar el documento
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('[Anexus] Content script inicializado');
    loadConfig();
    protectAgainstDetection();
    blockAdsOnPage();
    observePageChanges();
  });
} else {
  // Si el documento ya está cargado
  console.log('[Anexus] Content script cargado (documento ya lista)');
  loadConfig();
  protectAgainstDetection();
  blockAdsOnPage();
  observePageChanges();
}

// Re-bloquear anuncios después de algunos cambios
window.addEventListener('load', () => {
  setTimeout(() => {
    console.log('[Anexus] Re-bloqueando anuncios después de load complete');
    blockAdsOnPage();
  }, 1000);
});

// Re-bloquear cada 5 segundos para asegurar que todos sont bloqueados
setInterval(() => {
  if (config.enabled) {
    blockAdsOnPage();
  }
}, 5000);

console.log('[Anexus] Content script ejecutándose en:', window.location.href);
