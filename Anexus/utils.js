// ============================================
// ANEXUS - Utilidades y Funciones Auxiliares
// ============================================

/**
 * Clase Utilidades para Anexus
 */
class AnexusUtils {
  /**
   * Registra mensajes en la consola con prefijo
   */
  static log(message, data = null, type = 'info') {
    const timestamp = new Date().toLocaleTimeString();
    const prefix = `[${timestamp}] [Anexus]`;
    
    if (type === 'error') {
      console.error(prefix, message, data || '');
    } else if (type === 'warn') {
      console.warn(prefix, message, data || '');
    } else if (type === 'success') {
      console.log('%c' + prefix + ' ✓ ' + message, 'color: #22c55e', data || '');
    } else {
      console.log(prefix, message, data || '');
    }
  }

  /**
   * Obtiene el dominio de una URL
   */
  static getDomain(url) {
    try {
      const urlObj = new URL(url);
      return urlObj.hostname;
    } catch (e) {
      return url;
    }
  }

  /**
   * Formatea un número con separadores de miles
   */
  static formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  /**
   * Calcula el tiempo desde una fecha
   */
  static getTimeAgo(date) {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    
    if (seconds < 60) return 'Hace unos segundos';
    if (seconds < 3600) return `Hace ${Math.floor(seconds / 60)} minuto(s)`;
    if (seconds < 86400) return `Hace ${Math.floor(seconds / 3600)} hora(s)`;
    
    return `Hace ${Math.floor(seconds / 86400)} día(s)`;
  }

  /**
   * Formatea bytes a formato legible
   */
  static formatBytes(bytes) {
    const sizes = ['B', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + ' ' + sizes[i];
  }

  /**
   * Crea una notificación del navegador
   */
  static showNotification(title, options = {}) {
    const notificationOptions = {
      type: 'basic',
      iconUrl: 'icons/icon-128.png',
      title: title,
      message: options.message || '',
      ...options
    };

    if (chrome.notifications) {
      chrome.notifications.create('anexus-notification-' + Date.now(), notificationOptions);
    }
  }

  /**
   * Guarda datos en almacenamiento local
   */
  static saveToStorage(key, value) {
    return new Promise((resolve, reject) => {
      const obj = {};
      obj[key] = value;
      
      chrome.storage.local.set(obj, () => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve();
        }
      });
    });
  }

  /**
   * Lee datos del almacenamiento local
   */
  static getFromStorage(key) {
    return new Promise((resolve, reject) => {
      chrome.storage.local.get(key, (data) => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve(data[key]);
        }
      });
    });
  }

  /**
   * Elimina datos del almacenamiento local
   */
  static removeFromStorage(key) {
    return new Promise((resolve, reject) => {
      chrome.storage.local.remove(key, () => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve();
        }
      });
    });
  }

  /**
   * Limpia todo el almacenamiento
   */
  static clearStorage() {
    return new Promise((resolve, reject) => {
      chrome.storage.local.clear(() => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve();
        }
      });
    });
  }

  /**
   * Envía un mensaje al background (desde popup o content)
   */
  static sendMessage(action, data = {}) {
    return new Promise((resolve, reject) => {
      try {
        chrome.runtime.sendMessage({ action, ...data }, (response) => {
          if (chrome.runtime.lastError) {
            reject(chrome.runtime.lastError);
          } else {
            resolve(response);
          }
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Recarga todas las pestañas abiertas
   */
  static reloadAllTabs() {
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach(tab => {
        chrome.tabs.reload(tab.id);
      });
    });
  }

  /**
   * Abre una URL en una nueva pestaña
   */
  static openTab(url) {
    chrome.tabs.create({ url: url });
  }

  /**
   * Verifica si la extensión está habilitada
   */
  static async isEnabled() {
    const data = await this.getFromStorage('settings');
    return data?.enabled ?? true;
  }

  /**
   * Habilita la extensión
   */
  static async enable() {
    const settings = await this.getFromStorage('settings');
    settings.enabled = true;
    await this.saveToStorage('settings', settings);
  }

  /**
   * Deshabilita la extensión
   */
  static async disable() {
    const settings = await this.getFromStorage('settings');
    settings.enabled = false;
    await this.saveToStorage('settings', settings);
  }

  /**
   * Obtiene estadísticas de anuncios bloqueados
   */
  static async getStats() {
    const blockCount = await this.getFromStorage('blockCount');
    const premiumDate = await this.getFromStorage('premiumDate');
    const isPremium = await this.getFromStorage('isPremium');

    return {
      blockCount: blockCount || 0,
      isPremium: isPremium || false,
      premiumDate: premiumDate || null,
      daysSincePremium: premiumDate ? 
        Math.floor((Date.now() - new Date(premiumDate)) / (1000 * 60 * 60 * 24)) : 0
    };
  }

  /**
   * Exporta configuración a JSON
   */
  static async exportSettings() {
    const settings = await this.getFromStorage('settings');
    const blockCount = await this.getFromStorage('blockCount');
    const isPremium = await this.getFromStorage('isPremium');

    const exportData = {
      exportDate: new Date().toISOString(),
      version: '1.0.0',
      settings,
      blockCount,
      isPremium
    };

    return JSON.stringify(exportData, null, 2);
  }

  /**
   * Importa configuración desde JSON
   */
  static async importSettings(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      
      if (data.settings) await this.saveToStorage('settings', data.settings);
      if (data.blockCount !== undefined) await this.saveToStorage('blockCount', data.blockCount);
      if (data.isPremium !== undefined) await this.saveToStorage('isPremium', data.isPremium);

      this.log('Configuración importada correctamente', data, 'success');
      return true;
    } catch (error) {
      this.log('Error importando configuración', error, 'error');
      return false;
    }
  }

  /**
   * Valida un token de PayPal
   */
  static validatePayPalToken(token) {
    // Token debe tener formato: tk_XXXXX o similar
    return /^[a-zA-Z0-9_-]{20,}$/.test(token);
  }

  /**
   * Genera un ID único
   */
  static generateId() {
    return 'id_' + Math.random().toString(36).substr(2, 9) + Date.now();
  }

  /**
   * Calcula el SHA256 de un string
   */
  static async sha256(string) {
    const msgBuffer = new TextEncoder().encode(string);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  }

  /**
   * Obtiene información del navegador
   */
  static getBrowserInfo() {
    return {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      onLine: navigator.onLine
    };
  }

  /**
   * Comprueba la versión de Chrome
   */
  static getChromeVersion() {
    const match = navigator.userAgent.match(/Chrome\/(\d+)/);
    return match ? parseInt(match[1]) : null;
  }

  /**
   * Debounce de funciones
   */
  static debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * Throttle de funciones
   */
  static throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  /**
   * Crea un delay con Promise
   */
  static delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Valida una URL
   */
  static isValidUrl(string) {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  }
}

// Exportar para uso en módulos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AnexusUtils;
}

console.log('[Anexus] Utilidades cargadas');
