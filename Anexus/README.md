# 🛡️ Anexus - Bloqueador de Anuncios Chrome

Un bloqueador de anuncios poderoso, gratuito y premium para Chrome que bloquea banners, pop-ups, videos publicitarios y rastreadores.

## 📋 Características

### ✅ Versión Gratuita
- ✓ Bloquea banners y anuncios de texto
- ✓ Bloquea pop-ups y modales publicitarios
- ✓ Bloquea rastreadores básicos
- ✓ Contador de anuncios bloqueados
- ✓ Toggle para activar/desactivar el bloqueador
- ✓ Interfaz limpia y fácil de usar
- ✓ Compatible con todos los sitios web

### 🌟 Características Premium (PayPal)
- ✓ Bloqueo avanzado de YouTube y redes sociales
- ✓ Bloqueo de rastreadores avanzados
- ✓ Contador de anuncios sin límites
- ✓ Informes de privacidad detallados
- ✓ Estadísticas de uso
- ✓ Soporte prioritario
- ✓ Acceso a nuevas características exclusivas

## 📁 Estructura de Archivos

```
Anexus/
├── manifest.json           # Configuración de la extensión
├── background.js           # Service Worker (lógica principal)
├── popup.html              # Interfaz del popup
├── popup.css               # Estilos del popup
├── popup.js                # Lógica del popup
├── content.js              # Script inyectado en páginas web
├── options.html            # Página de configuración avanzada
├── icons/                  # Carpeta de iconos
│   ├── icon-16.png
│   ├── icon-32.png
│   ├── icon-48.png
│   └── icon-128.png
└── README.md               # Este archivo
```

## 🚀 Instalación en Desarrollo

### Paso 1: Descargar/Clonar los Archivos
```bash
cd Anexus
```

### Paso 2: Crear Iconos
Coloca imágenes PNG en `icons/`:
- `icon-16.png` (16x16px)
- `icon-32.png` (32x32px)
- `icon-48.png` (48x48px)
- `icon-128.png` (128x128px)

### Paso 3: Cargar en Chrome

1. Abre **Chrome** → ingresa `chrome://extensions/` en la barra de direcciones
2. Activa el **"Modo de desarrollador"** (arriba a la derecha)
3. Haz clic en **"Cargar extensión sin empaquetar"**
4. Selecciona la carpeta `Anexus`
5. ¡La extensión está instalada!

## 📖 Cómo Funciona

### Arquitectura General

```
┌─────────────────────────────────────┐
│   USUARIO ABRE POPUP                │
│   (popup.html/popup.js)             │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│   BACKGROUND SERVICE WORKER         │
│   (background.js)                   │
│   - Lógica de bloqueo               │
│   - Almacenamiento                  │
│   - Comunicación                    │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│   CONTENT SCRIPT (content.js)       │
│   - Inyectado en cada página        │
│   - Oculta anuncios en el DOM       │
└─────────────────────────────────────┘
```

### Flujo de Bloqueo

1. **En la Red**: El `background.js` intercepta solicitudes HTTP de anuncios
2. **En el DOM**: El `content.js` oculta elementos con selectores de anuncios
3. **MutationObserver**: Vigila cambios en el DOM para bloquear nuevos anuncios
4. **Contador**: Se incrementa cada vez que se bloquea un anuncio

### Patrones de Bloqueo

La extensión usa patrones similares a EasyList:

```javascript
// URLs de anuncios comunes
- /ad.doubleclick.net/
- /googleadservices.com/
- /googlesyndication.com/
- /facebook.com.*ads/
- /amazon-adsystem.com/

// Selectores CSS de anuncios
- .adsbygoogle
- [data-ad-slot]
- [data-ad-client]
- .ad-container
- .banner-ad
- .ytp-ad-module
- [data-feed-context="ad"]
```

## 💾 Almacenamiento (chrome.storage)

```javascript
// Estructura de datos
{
  "settings": {
    "enabled": true,
    "blockAds": true,
    "blockTrackers": true,
    "blockPopups": true,
    "blockVideos": true
  },
  "blockCount": 1234,
  "isPremium": false,
  "premiumToken": "tk_1234567890abc",
  "premiumDate": "2024-03-05T14:30:00.000Z"
}
```

## 💳 Sistema de Pago (PayPal)

### Configuración de PayPal

1. **Crear Botón de Donación**:
   - Ve a paypal.com
   - Crea un botón de donación única ($4.99)
   - Copia el link de PayPal.me o IPN

2. **Integración en Anexus**:
   ```javascript
   // En popup.js
   const paypalProductUrl = 'https://www.paypal.me/tu-usuario/4.99';
   
   confirmPayment.addEventListener('click', () => {
     chrome.tabs.create({ url: paypalProductUrl });
   });
   ```

3. **Verificación de Pago**:
   ```javascript
   // Después de pagar, el usuario ingresa el Token en popup
   // Se guarda en chrome.storage.local
   await chrome.storage.local.set({
     isPremium: true,
     premiumToken: 'token_manual_del_usuario'
   });
   ```

### Flujo de Activación Premium

```
Usuario hace clic en "Actualizar a Premium"
        ↓
Se abre modal con características y precio
        ↓
Usuario hace clic en "Ir a PayPal"
        ↓
Se abre PayPal en nueva pestaña
        ↓
Usuario completa el pago
        ↓
Usuario vuelve y pega el Token/ID de transacción
        ↓
Token se guarda en chrome.storage
        ↓
✓ Características premium desbloqueadas
```

## 🔧 Personalización

### Añadir Nuevos Patrones de Bloqueo

En `background.js`, edita `AD_PATTERNS`:

```javascript
const AD_PATTERNS = {
  banners: [
    /tu-patron-personalizado/i,
    /otro-patron/i
  ]
};
```

### Añadir Selectores CSS Nuevos

En `content.js`, edita `AD_SELECTORS`:

```javascript
const AD_SELECTORS = {
  custom: [
    '.tu-selector-personalizado',
    '[data-tu-atributo]'
  ]
};
```

### Cambiar Colores y Temas

En `popup.css`, modifica las variables:

```css
/* Colores principales */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Cambiar a tus colores */
background: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%);
```

## 📊 Debugging

### Ver Logs en la Consola

1. En cualquier página, abre DevTools (F12)
2. Busca mensajes `[Anexus]` en la consola

### Inspeccionar Background Service Worker

1. Abre `chrome://extensions/`
2. Busca "Anexus" → Haz clic en "Detalles"
3. Haz clic en "Inspeccionar vistas de la extensión" → "service worker"

### Inspeccionar Popup

1. Haz clic derecho en el icono de Anexus
2. Selecciona "Inspeccionar popup"

## 🚢 Publicación en Chrome Web Store

### Paso 1: Preparar los Archivos

```bash
# Empaquetar la extensión
mkdir dist
cp -r Anexus/* dist/
cd dist
zip -r ../anexus.zip .
```

### Paso 2: Registrarse en Chrome Web Store

1. Ve a [https://chrome.google.com/webstore/developer/dashboard](https://chrome.google.com/webstore/developer/dashboard)
2. Inicia sesión con tu cuenta Google
3. Paga la tarifa de registro ($5)

### Paso 3: Crear Nueva Aplicación

1. Haz clic en "Crear aplicación"
2. Selecciona "Extensión"
3. Sube `anexus.zip`

### Paso 4: Completar Información

- **Nombre**: Anexus
- **Descripción**: Bloqueador de anuncios gratuito y premium
- **Icono**: 128x128px PNG
- **Screenshots**: 3-5 capturas de pantalla (1280x800px)
- **Categoría**: Productividad
- **Idiomas**: Español, Inglés
- **Permisos**: Explica por qué necesitas cada permiso

### Paso 5: Presentar para Revisión

1. Haz clic en "Presentar para revisión"
2. Google revisará tu extensión (3-7 días)
3. ¡Si es aprobada, aparecerá en la Chrome Web Store!

## 📝 Términos de Servicio & Privacidad

### Datos que Recopilamos

- **Contador de anuncios** (almacenado localmente)
- **Configuración del usuario** (almacenado localmente)
- **Token de pago** (premium, almacenado localmente)

### Lo Que NO Hacemos

❌ No vendemos datos  
❌ No rastreamos tu navegación  
❌ No accedemos a contraseñas  
❌ No modificamos contenido sin permiso  

## 🤝 Contribuir

Para reportar bugs o sugerir características:
- Email: support@anexus-blocker.ejemplo.com
- GitHub: [Tu repositorio]
- Twitter: @anexus_blocker

## 📄 Licencia

Anexus © 2024. Todos los derechos reservados.
- Versión Gratuita: Licencia Gratuita
- Versión Premium: Según Términos de Servicio

## 🆘 Soporte

Si tienes problemas:

1. **La extensión no bloquea nada**:
   - Verifica que esté activada (toggle en el popup)
   - Recarga la página (Ctrl+R)
   - Limpia el caché (chrome://settings/clearBrowserData)

2. **Una página se ve mal**:
   - Desactiva "Bloqueo agresivo" en opciones
   - Agrega el sitio a la lista blanca (en desarrollo)

3. **El contador no se actualiza**:
   - Abre la consola (F12) y busca errores
   - Reinicia Chrome

4. **Premium no funciona**:
   - Verifica que hayas ingresado el token correcto
   - Limpia el almacenamiento local (chrome://extensions)

## 🔐 Seguridad

- Sincronización instantánea con Chrome (sin servidor externo)
- Almacenamiento local encriptado
- Sin telemetría ni rastreamiento

## 📈 Roadmap Futuro

- [ ] Lista blanca de sitios
- [ ] Estadísticas avanzadas
- [ ] Sincronización en la nube (Premium)
- [ ] Bloqueo de anuncios por categoría
- [ ] Modo oscuro personalizable
- [ ] Exportar/importar configuración
- [ ] API para desarrolladores

## 🎉 Cambios Recientes (v1.0.0)

- ✨ Inicial release
- 🎨 Interfaz pulida
- 🚀 Optimización de rendimiento
- 🔒 Mejoras de seguridad

---

**Gracias por usar Anexus. ¡Navega sin anuncios! 🛡️**
