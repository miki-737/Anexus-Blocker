// ============================================
// ANEXUS - Configuración de PayPal
// ============================================

/**
 * INSTRUCCIONES PARA CONFIGURAR PAYPAL
 * 
 * 1. Ve a www.paypal.com
 * 2. Inicia sesión con tu cuenta
 * 3. Ve a "Herramientas" → "Todos los productos" → "Cobros sobre suscripciones"
 * 4. Crea un botón de donación único por $4.99
 * 5. Copia el link de PayPal.me o el token
 * 6. Pega aquí abajo:
 */

const PAYPAL_CONFIG = {
  // Opción 1: PayPal.me (recomendado - más simple)
  paypalMeUrl: 'https://www.paypal.me/TU_USUARIO/4.99',
  
  // Opción 2: Link de botón personalizado
  paypalButtonUrl: 'https://www.paypal.com/donate/?business=TU_BUSINESS_ID&amount=4.99&currency_code=USD',
  
  // Opción 3: Enlace de carrito de compra
  paypalCheckoutUrl: 'https://www.paypal.com/checkoutnow?token=TU_TOKEN',
  
  // Monto de la suscripción (USD)
  amount: 4.99,
  
  // Moneda
  currency: 'USD',
  
  // Descripción del producto
  description: 'Suscripción Premium - Anexus Bloqueador de Anuncios',
  
  // Email de tu negocio PayPal
  businessEmail: 'tu_email@paypal.com',
  
  // URL de retorno (después del pago)
  returnUrl: 'https://anexus-blocker.ejemplo.com/thank-you',
  
  // URL de cancelación
  cancelUrl: 'chrome://extensions'
};

/**
 * CONFIGURACIÓN DE LA EXTENSIÓN
 */
const EXTENSION_CONFIG = {
  // Nombre de la extensión
  name: 'Anexus',
  
  // Versión actual
  version: '1.0.0',
  
  // Email de soporte
  supportEmail: 'support@anexus-blocker.ejemplo.com',
  
  // URL del sitio web
  websiteUrl: 'https://anexus-blocker.ejemplo.com',
  
  // URL de soporte
  supportUrl: 'https://anexus-blocker.ejemplo.com/soporte',
  
  // URL de política de privacidad
  privacyUrl: 'https://anexus-blocker.ejemplo.com/privacidad',
  
  // URL de términos de servicio
  termsUrl: 'https://anexus-blocker.ejemplo.com/terminos',
  
  // Límite de contador en versión gratuita (0 = sin límite visual)
  freeCounterLimit: 0,
  
  // Mostrar anuncio de premium cada X anuncios bloqueados
  premiumPromptInterval: 100,
  
  // Versión mínima de Chrome requerida
  minChromeVersion: 88
};

/**
 * PATRONES DE ANUNCIOS PERSONALIZADOS
 */
const CUSTOM_AD_PATTERNS = {
  // Sitios específicos
  youtube: [
    /youtube\.com.*ads/i,
    /youtube\.com.*ad_server/i,
    /youtubei-\w+\.goog.*ads/i
  ],
  
  facebook: [
    /facebook\.com.*ads/i,
    /instagram\.com.*ads/i,
    /facebook\.com.*ad_manager/i
  ],
  
  twitter: [
    /twitter\.com.*ads/i,
    /x\.com.*ads/i,
    /t\.co.*ad/i
  ],
  
  reddit: [
    /reddit\.com.*ads/i,
    /reddit\.com.*sponsored/i
  ],
  
  amazon: [
    /amazon\.com.*ad/i,
    /amazon\.com.*sponsored/i
  ],
  
  ebay: [
    /ebay\.com.*ads/i,
    /ebay\.com.*sponsored/i
  ]
};

/**
 * LISTA BLANCA DE SITIOS (no bloquear anuncios en estos)
 */
const WHITELIST = [
  // Sitios de confianza como Reddit, Stack Overflow, etc.
  // Los anuncios aquí NO serán bloqueados
];

/**
 * LISTA NEGRA DE SITIOS (bloqueo agresivo)
 */
const BLACKLIST = [
  // Sitios conocidos por tener muchos anuncios maliciosos
  // Los anuncios aquí serán bloqueados agresivamente
];

/**
 * EXPORTAR CONFIGURACIÓN
 */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PAYPAL_CONFIG,
    EXTENSION_CONFIG,
    CUSTOM_AD_PATTERNS,
    WHITELIST,
    BLACKLIST
  };
}

console.log('[Anexus] Configuración cargada:', {
  paypalUrl: PAYPAL_CONFIG.paypalMeUrl,
  extensionVersion: EXTENSION_CONFIG.version
});
