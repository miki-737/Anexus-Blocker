// ============================================
// ANEXUS - Lógica del Popup (popup.js)
// ============================================

/**
 * Elementos del DOM
 */
const toggleSwitch = document.getElementById('toggleSwitch');
const blockCount = document.getElementById('blockCount');
const resetButton = document.getElementById('resetButton');
const blockAds = document.getElementById('blockAds');
const blockTrackers = document.getElementById('blockTrackers');
const blockPopups = document.getElementById('blockPopups');
const blockVideos = document.getElementById('blockVideos');
const paypalButton = document.getElementById('paypalButton');
const paymentModal = document.getElementById('paymentModal');
const confirmPayment = document.getElementById('confirmPayment');
const closeModal = document.getElementById('closeModal');
const premiumStatus = document.getElementById('premiumStatus');
const trialStatus = document.getElementById('trialStatus');
const trialDays = document.getElementById('trialDays');
const settingsButton = document.getElementById('settingsButton');
const supportButton = document.getElementById('supportButton');
const reviewButton = document.getElementById('reviewButton');

// Configuración de PayPal
const PAYPAL_LINK = 'https://www.paypal.me/tu-usuario/4.99';
const PREMIUM_PRICE = 4.99;

// ============================================
// INICIALIZACIÓN
// ============================================

/**
 * Carga la configuración actual al abrir el popup
 */
async function loadSettings() {
  try {
    const response = await chrome.runtime.sendMessage({ action: 'getSettings' });
    
    // Carregar configuración
    if (response.settings) {
      toggleSwitch.checked = response.settings.enabled;
      blockAds.checked = response.settings.blockAds;
      blockTrackers.checked = response.settings.blockTrackers;
      blockPopups.checked = response.settings.blockPopups;
      blockVideos.checked = response.settings.blockVideos;
    }

    // Cargar contador
    blockCount.textContent = response.blockCount || 0;

    // Cargar estado de suscripción
    if (response.trialActive) {
      trialStatus.style.display = 'block';
      trialDays.textContent = response.trialDaysLeft;
      premiumStatus.style.display = 'none';
      paypalButton.style.display = 'none';
    } else if (response.isPremium) {
      premiumStatus.innerHTML = `
        <div class="status-badge premium-badge">⭐ Premium Activo</div>
        <p class="premium-info">¡Disfruta de todas las funciones avanzadas!</p>
      `;
      paypalButton.style.display = 'none';
    } else {
      paypalButton.style.display = 'block';
    }

    // Cargar estado premium
    updatePremiumStatus(response.isPremium);

  } catch (error) {
    console.error('[Anexus] Error cargando configuración:', error);
  }
}

/**
 * Actualiza el estado premium en la UI
 */
function updatePremiumStatus(isPremium) {
  const badge = premiumStatus.querySelector('.status-badge');
  const info = premiumStatus.querySelector('.premium-info');
  
  if (isPremium) {
    badge.classList.remove('free-badge');
    badge.classList.add('premium-badge');
    badge.textContent = 'Premium Activado ⭐';
    info.textContent = 'Gracias por tu apoyo. Tienes acceso a todas las características premium.';
    paypalButton.style.display = 'none';
  } else {
    badge.classList.add('free-badge');
    badge.classList.remove('premium-badge');
    badge.textContent = 'Versión Gratuita';
    info.textContent = 'Desbloquea anuncios avanzados, informes detallados y más.';
    paypalButton.style.display = 'block';
  }
}

// ============================================
// EVENT LISTENERS
// ============================================

/**
 * Toggle principal - activar/desactivar el bloqueador
 */
toggleSwitch.addEventListener('change', async () => {
  const settings = await getSettings();
  settings.enabled = toggleSwitch.checked;
  
  await updateSettings(settings);
  
  // Feedback visual
  if (toggleSwitch.checked) {
    console.log('[Anexus] Bloqueador ACTIVADO');
  } else {
    console.log('[Anexus] Bloqueador DESACTIVADO');
  }
});

/**
 * Cambios en las opciones de bloqueo
 */
blockAds.addEventListener('change', () => updateFilterSettings());
blockTrackers.addEventListener('change', () => updateFilterSettings());
blockPopups.addEventListener('change', () => updateFilterSettings());
blockVideos.addEventListener('change', () => updateFilterSettings());

async function updateFilterSettings() {
  const settings = await getSettings();
  settings.blockAds = blockAds.checked;
  settings.blockTrackers = blockTrackers.checked;
  settings.blockPopups = blockPopups.checked;
  settings.blockVideos = blockVideos.checked;
  
  await updateSettings(settings);
}

/**
 * Reiniciar el contador de anuncios
 */
resetButton.addEventListener('click', async () => {
  // Confirmación
  if (!confirm('¿Reiniciar el contador de anuncios?')) {
    return;
  }

  try {
    await chrome.runtime.sendMessage({ action: 'resetBlockCount' });
    blockCount.textContent = '0';
    
    // Animación
    blockCount.classList.add('updating');
    setTimeout(() => {
      blockCount.classList.remove('updating');
    }, 600);
  } catch (error) {
    console.error('[Anexus] Error reiniciando contador:', error);
  }
});

/**
 * Botón de PayPal - Abrir modal de pago
 */
paypalButton.addEventListener('click', () => {
  paymentModal.classList.remove('hidden');
});

/**
 * Cerrar modal de pago
 */
closeModal.addEventListener('click', () => {
  paymentModal.classList.add('hidden');
});

/**
 * Cerrar modal al hacer clic fuera del contenido
 */
paymentModal.addEventListener('click', (e) => {
  if (e.target === paymentModal) {
    paymentModal.classList.add('hidden');
  }
});

/**
 * Confirmar pago y redirigir a PayPal
 */
confirmPayment.addEventListener('click', async () => {
  // Abrir PayPal en nueva pestaña
  chrome.tabs.create({ url: PAYPAL_LINK });
  
  // Mostrar instrucciones
  alert(
    '✅ Se abrirá PayPal en una nueva pestaña.\n\n' +
    'Después de completar el pago:\n' +
    '1. Copia el ID o token de transacción\n' +
    '2. Vuelve aquí y haz clic en Premium\n' +
    '3. Pega el token\n' +
    '4. ¡Tu cuenta será activada inmediatamente!\n\n' +
    `Precio: $${PREMIUM_PRICE} USD (pago único de por vida)`
  );
  
  paymentModal.classList.add('hidden');
});

/**
 * Botón de configuración
 */
settingsButton.addEventListener('click', () => {
  chrome.runtime.openOptionsPage().catch(() => {
    // Si no existe página de opciones, mostrar mensaje
    alert('La página de configuración avanzada está en desarrollo.');
  });
});

/**
 * Botón de soporte
 */
supportButton.addEventListener('click', () => {
  chrome.tabs.create({ 
    url: 'https://anexus-blocker.ejemplo.com/soporte'
  }).catch(() => {
    alert('Página de soporte: https://anexus-blocker.ejemplo.com/soporte');
  });
});

/**
 * Botón de valoración
 */
reviewButton.addEventListener('click', () => {
  // Link a Chrome Web Store
  chrome.tabs.create({ 
    url: 'https://chrome.google.com/webstore/detail/anexus-bloqueador-anuncios'
  }).catch(() => {
    alert('Califica Anexus en Chrome Web Store');
  });
});

// ============================================
// FUNCIONES AUXILIARES
// ============================================

/**
 * Obtiene la configuración actual
 */
function getSettings() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['settings', 'blockCount', 'isPremium'], (data) => {
      resolve({
        settings: data.settings || {
          enabled: true,
          blockAds: true,
          blockTrackers: true,
          blockPopups: true,
          blockVideos: true
        },
        blockCount: data.blockCount || 0,
        isPremium: data.isPremium || false
      });
    });
  });
}

/**
 * Actualiza la configuración en el almacenamiento
 */
function updateSettings(settings) {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ 
      action: 'updateSettings', 
      settings: settings.settings || settings 
    }, () => {
      resolve();
    });
  });
}

// ============================================
// LISTENER PARA ACTUALIZAR CONTADOR EN VIVO
// ============================================

/**
 * Escucha mensajes del background service worker
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'updateBlockCount') {
    blockCount.textContent = request.count;
    
    // Animación de actualización
    blockCount.classList.add('updating');
    setTimeout(() => {
      blockCount.classList.remove('updating');
    }, 600);
  }
});

// ============================================
// INICIALIZAR AL ABRIR POPUP
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  
  // Actualizar contador cada segundo
  setInterval(() => {
    chrome.storage.local.get('blockCount', (data) => {
      const currentCount = parseInt(blockCount.textContent);
      if (data.blockCount && data.blockCount !== currentCount) {
        blockCount.textContent = data.blockCount;
      }
    });
  }, 1000);
});

console.log('[Anexus] Popup cargado correctamente');
