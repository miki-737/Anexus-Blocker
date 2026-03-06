// ============================================
// ANEXUS - Background Service Worker (V3)
// Usando declarativeNetRequest para bloqueo
// ============================================

// Importar configuración
importScripts('config.js');

/**
 * Configuración inicial de almacenamiento
 */
async function initializeStorage() {
  const data = await chrome.storage.local.get(['settings', 'blockCount', 'isPremium', 'installDate']);
  
  if (!data.settings) {
    await chrome.storage.local.set({
      settings: {
        enabled: true,
        blockAds: true,
        blockTrackers: true,
        blockPopups: true,
        blockVideos: true
      },
      blockCount: 0,
      isPremium: false,
      premiumToken: null,
      installDate: new Date().toISOString()
    });
  }
}

// Inicializar al instalar o actualizar la extensión
chrome.runtime.onInstalled.addListener(async () => {
  await initializeStorage();
  
  // Habilitar reglas básicas por defecto
  await chrome.declarativeNetRequest.updateEnabledRulesets({
    enableRulesetIds: ['free_rules']
  });
  
  // Obtener reglas dinámicas del servidor
  await fetchDynamicRules();
  
  console.log('✅ Anexus instalado - Reglas básicas activadas');
});

/**
 * Obtener reglas dinámicas del servidor
 */
async function fetchDynamicRules() {
  try {
    const response = await fetch(`${EXTENSION_CONFIG.serverUrl}/rules`);
    if (response.ok) {
      const rules = await response.json();
      // Actualizar reglas dinámicas
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: rules.map(r => r.id), // Remover existentes
        addRules: rules
      });
      console.log('✅ Reglas dinámicas actualizadas desde servidor');
    }
  } catch (error) {
    console.error('❌ Error obteniendo reglas dinámicas:', error);
  }
}

/**
 * Verificar si el período de prueba está activo
 */
function isTrialActive() {
  const installDate = new Date(chrome.storage.local.get('installDate').installDate);
  const now = new Date();
  const diffTime = Math.abs(now - installDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays <= 30;
}

// ============================================
// CONTADORES DE ANUNCIOS (mediante webRequest feedback)
// ============================================

/**
 * Escucha cuando se bloquean solicitudes
 */
chrome.declarativeNetRequest.onRuleMatchedDebug.addListener(
  async (debug) => {
    if (debug.rule.action.type === 'block') {
      const { blockCount } = await chrome.storage.local.get('blockCount');
      const newCount = (blockCount || 0) + 1;
      
      await chrome.storage.local.set({ blockCount: newCount });
      
      // Notificar al popup de la actualización
      chrome.runtime.sendMessage({
        action: 'updateBlockCount',
        count: newCount
      }).catch(() => {
        // El popup puede no estar abierto, ignorar errores
      });
      
      console.log(`🚫 Anuncio bloqueado [Total: ${newCount}]`);
    }
  }
);

// ============================================
// MANEJADOR DE MENSAJES (Comunicación con popup y content scripts)
// ============================================

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // OBTENER CONFIGURACIÓN ACTUAL
  if (request.action === 'getSettings') {
    chrome.storage.local.get(['settings', 'blockCount', 'isPremium', 'installDate'], async (data) => {
      const installDate = new Date(data.installDate);
      const now = new Date();
      const diffTime = Math.abs(now - installDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      const trialActive = diffDays <= 30;
      
      sendResponse({
        settings: data.settings,
        blockCount: data.blockCount || 0,
        isPremium: data.isPremium || false,
        trialActive: trialActive,
        trialDaysLeft: trialActive ? 30 - diffDays : 0
      });
    });
    return true;
  }

  // ACTUALIZAR CONFIGURACIÓN
  if (request.action === 'updateSettings') {
    chrome.storage.local.set({ settings: request.settings }, async () => {
      // Recargar todas las pestañas para aplicar cambios
      chrome.tabs.query({}, (tabs) => {
        tabs.forEach(tab => {
          chrome.tabs.reload(tab.id);
        });
      });
    });
    
    sendResponse({ success: true });
    return true;
  }

  // REINICIAR CONTADOR
  if (request.action === 'resetBlockCount') {
    chrome.storage.local.set({ blockCount: 0 });
    sendResponse({ success: true });
    return true;
  }

  // VERIFICAR SI ES PREMIUM
  if (request.action === 'verifyPayment') {
    chrome.storage.local.get('premiumToken', (data) => {
      sendResponse({ 
        isPremium: !!data.premiumToken,
        token: data.premiumToken
      });
    });
    return true;
  }

  // ACTIVAR PREMIUM (después de pago en PayPal)
  if (request.action === 'setPremium') {
    chrome.storage.local.set({
      isPremium: true,
      premiumToken: request.token,
      premiumDate: new Date().toISOString()
    }, async () => {
      // Activar reglas premium
      await chrome.declarativeNetRequest.updateEnabledRulesets({
        enableRulesetIds: ['premium_rules']
      });
      
      console.log('🌟 Premium activado - Reglas avanzadas habilitadas');
    });
    
    sendResponse({ success: true });
    return true;
  }

  // ACTUALIZAR CONTADOR DIRECTAMENTE
  if (request.action === 'incrementBlockCount') {
    chrome.storage.local.get('blockCount', (data) => {
      const newCount = (data.blockCount || 0) + 1;
      chrome.storage.local.set({ blockCount: newCount });
      sendResponse({ count: newCount });
    });
    return true;
  }
});

// ============================================
// INYECCIÓN DE SCRIPT EN LA PÁGINA
// ============================================

/**
 * Inyecta script para bloquear anuncios en el DOM
 */
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete') {
    try {
      const { settings } = await chrome.storage.local.get('settings');
      
      if (settings.enabled && settings.blockAds) {
        await chrome.scripting.executeScript({
          target: { tabId: tabId },
          function: hideAdElements
        });
      }
    } catch (error) {
      console.error('[Anexus] Error inyectando script:', error);
    }
  }
});

/**
 * Función que se ejecuta en el contexto de la página
 */
function hideAdElements() {
  const AD_SELECTORS = [
    '.adsbygoogle',
    'ins[class*="adsbygoogle"]',
    '[data-ad-slot]',
    '[data-ad-client]',
    '.ad-container',
    '.advertisement',
    '.ads-container',
    '#advertisement',
    'aside[id*="ad"]',
    '[role="complementary"] [class*="ad"]',
    '.banner-ad',
    '.top-banner',
    '[class*="banner-ad"]',
    '.popup-ad',
    '.modal-ad',
    '[class*="popup-ad"]',
    '.ytp-ad-module',
    '.ytp-ad-text-overlay',
    '.video-ads',
    '[data-feed-context="ad"]',
    '[class*="sponsored"]',
    'iframe[src*="ads"]',
    'script[src*="ads.js"]',
    'script[src*="doubleclick"]',
    'script[src*="googletagmanager"]'
  ];

  AD_SELECTORS.forEach(selector => {
    try {
      document.querySelectorAll(selector).forEach(el => {
        el.style.display = 'none';
        el.remove();
      });
    } catch (e) {
      // Algunos selectores pueden no ser válidos en ciertos contextos
    }
  });
}

console.log('✅ [Anexus] Service Worker iniciado correctamente');
