# 📁 Estructura Completa de Anexus

```
Anexus/
│
├── 📄 manifest.json                 ← CONFIGURACIÓN DE LA EXTENSIÓN
│   └── Especifica V3, permisos, archivos de reglas
│
├── 🔧 background.js                 ← SERVICE WORKER (Lógica principal)
│   ├── Inicializa almacenamiento
│   ├── Manaja reglas de bloqueo (declarativeNetRequest)
│   ├── Cuenta anuncios bloqueados (onRuleMatchedDebug)
│   ├── Comunica con popup
│   └── Activa/desactiva Premium
│
├── 🎨 popup.html                    ← INTERFAZ DEL POPUP
│   ├── Toggle para activar/desactivar
│   ├── Contador de anuncios
│   ├── Opciones de bloqueo
│   ├── Botón de Premium/PayPal
│   └── Botones de configuración
│
├── 💻 popup.js                      ← LÓGICA DEL POPUP
│   ├── Carga configuración
│   ├── EventListeners para toggle y opciones
│   ├── Redirige a PayPal
│   ├── Actualiza contador en tiempo real
│   └── Maneja Premium
│
├── 🎨 popup.css                     ← ESTILOS DEL POPUP
│   ├── Diseño responsive
│   ├── Animaciones
│   ├── Modal de PayPal
│   └── Componentes interactivos
│
├── 📜 content.js                    ← CONTENT SCRIPT
│   ├── Se inyecta en cada página
│   ├── Oculta elementos de anuncios en el DOM
│   ├── Observa cambios del DOM (MutationObserver)
│   ├── Protege contra detección
│   └── Requiere en cada pestaña
│
├── ⚙️ options.html                  ← PÁGINA DE CONFIGURACIÓN AVANZADA
│   └── Opciones avanzadas de bloqueo
│
├── 🚫 rules.json                    ← REGLAS DE BLOQUEO BÁSICAS
│   └── DeclarativeNetRequest rules (URLs de anuncios)
│
├── 🔐 rules_premium.json            ← REGLAS DE BLOQUEO PREMIUM
│   └── Reglas agresivas para Premium
│
├── ⚙️ config.js                     ← CONFIGURACIÓN GLOBAL
│   ├── URLs de PayPal
│   ├── Patrones personalizados
│   └── Listas blancas/negras
│
├── 🛠️ utils.js                      ← UTILIDADES REUTILIZABLES
│   ├── AnexusUtils class
│   ├── Funciones de almacenamiento
│   ├── Notificaciones
│   ├── Logging
│   └── Helpers
│
├── 📁 icons/                        ← ICONOS DE LA EXTENSIÓN
│   ├── icon-16.png                  (16×16px)
│   ├── icon-32.png                  (32×32px)
│   ├── icon-48.png                  (48×48px)
│   └── icon-128.png                 (128×128px)
│
├── 📚 README.md                     ← DOCUMENTACIÓN PRINCIPAL
│   ├── Características
│   ├── Instalación básica
│   ├── Cómo funciona
│   └── Troubleshooting
│
├── 🚀 SETUP.md                      ← GUÍA DE INSTALACIÓN PASO A PASO
│   ├── Requisitos
│   ├── Preparar iconos
│   ├── Instalar en Chrome
│   ├── Usar extensión
│   ├── Configurar PayPal
│   └── Debugging
│
├── 📖 PUBLICATION_GUIDE.md          ← GUÍA DE PUBLICACIÓN EN WEB STORE
│   ├── Preparar archivos (ZIP)
│   ├── Crear cuenta Developer
│   ├── Llenar información
│   ├── Enviar para revisión
│   ├── Después de aprobación
│   └── Actualizar versiones
│
├── ❓ FAQ.md                        ← PREGUNTAS FRECUENTES
│   ├── Instalación
│   ├── Uso
│   ├── Premium/Pago
│   ├── Privacidad
│   ├── Problemas técnicos
│   └── Legal
│
├── 🔒 PRIVACY_POLICY.md             ← POLÍTICA DE PRIVACIDAD
│   ├── Datos recopilados
│   ├── Datos no recopilados
│   ├── Seguridad
│   ├── Derechos del usuario
│   └── Contacto
│
├── .gitignore                       ← CONFIGURACIÓN GIT
│   └── Archivos a ignorar
│
└── package.json                     ← INFO DEL PROYECTO
    └── Scripts y dependencias
```

## 📊 Resumen de Archivos

### 🔴 ARCHIVOS CRÍTICOS (Sin estos, NO funciona)

| Archivo | Función | Líneas | Riesgo |
|---------|---------|--------|--------|
| manifest.json | Configuración extensión | ~50 | Alto |
| background.js | Service Worker principal | ~150 | Crítico |
| popup.html | UI del popup | ~100 | Alto |
| popup.js | Lógica popup | ~200 | Alto |
| rules.json | Reglas de bloqueo | ~50 | Alto |

### 🟡 ARCHIVOS IMPORTANTES (Mejoran funcionalidad)

| Archivo | Función | Necesario |
|---------|---------|-----------|
| popup.css | Estilos | No, pero recomendado |
| content.js | Bloqueo en DOM | Recomendado |
| rules_premium.json | Premium | Opcional |
| options.html | Configuración | Opcional |

### 🟢 ARCHIVOS OPCIONALES (Referencia/Documentación)

| Archivo | Función |
|---------|---------|
| README.md | Documentación |
| SETUP.md | Guía instalación |
| FAQ.md | Preguntas frecuentes |
| PRIVACY_POLICY.md | Legal |
| PUBLICATION_GUIDE.md | Publicación |

## 🔄 Flujo de Ejecución

```
1. Usuario instala Anexus
   ↓
2. chrome.runtime.onInstalled
   ↓
3. initializeStorage() - Crea almacenamiento
   ↓
4. updateEnabledRulesets(['free_rules']) - Activa reglas
   ↓
5. User abre cualquier página
   ↓
6. declarativeNetRequest intercepta solicitudes
   ↓
7. onRuleMatchedDebug cuenta anuncios bloqueados
   ↓
8. content.js inyectado en cada página
   ↓
9. Oculta elementos de anuncios en DOM
   ↓
10. User hace clic en icono Anexus
    ↓
11. popup.html abre
12. popup.js carga settings y contador
    ↓
13. User interactúa con toggle/opciones
    ↓
14. Cambios enviados a background.js
    ↓
15. background.js actualiza rules y tabs

Si User compra Premium:
16. User hace clic "Ir a PayPal"
17. Se abre PayPal en nueva pestaña
18. User completa pago
19. Copia token de transacción
20. Pega token en Anexus
21. popup.js envía token a background.js
22. background.js activa reglas Premium
23. updateEnabledRulesets(['premium_rules'])
24. Usuario goza de bloqueo 95%+
```

## 📦 Requisitos mínimos para funcionar

### OBLIGATORIOS
- ✅ manifest.json (válido JSON)
- ✅ background.js (sin errores de sintaxis)
- ✅ popup.html (estructura HTML)
- ✅ popup.js (código JavaScript)
- ✅ rules.json (formato correcto)
- ✅ Chrome 88+

### RECOMENDADOS
- ✅ popup.css (o popup.html no se vea bien)
- ✅ icons (o aparezca genérico)
- ✅ content.js (para bloqueo de DOM)

### OPCIONALES
- ⭕ options.html
- ⭕ rules_premium.json
- ⭕ config.js
- ⭕ Documentación (MD files)

## 🚀 Para Publicar en Web Store

Necesitas:
1. ✅ Archivo ZIP (todos los archivos excepto .md)
2. ✅ 4 iconos (16, 32, 48, 128)
3. ✅ 3 screenshots (1280x800)
4. ✅ Política de privacidad
5. ✅ Descripción clara

[Ver PUBLICATION_GUIDE.md para detalles]

## 💾 Almacenamiento (chrome.storage.local)

```javascript
{
  "settings": {
    "enabled": true,              // Toggle principal
    "blockAds": true,             // Bloquear banners
    "blockTrackers": true,        // Bloquear trackers
    "blockPopups": true,          // Bloquear pop-ups
    "blockVideos": true,          // Bloquear videos
    "aggressiveBlocking": true,   // Modo agresivo
    "enableLogging": false        // Debug logging
  },
  "blockCount": 1234,             // Total de anuncios bloqueados
  "isPremium": false,             // ¿Es Premium?
  "premiumToken": "tk_xxx...",    // Token PayPal
  "premiumDate": "2024-03-05..."  // Fecha de activación
}
```

## 🔗 Comunicación entre Componentes

```
┌─────────────────────────────────────────────────────────────────┐
│                      popup.js ↔ background.js                   │
│                                                                 │
│  popup.js envía:                 background.js responde:        │
│  - action: 'getSettings'    →    { settings, blockCount, ... } │
│  - action: 'updateSettings' →    { success: true }             │
│  - action: 'resetBlockCount'→    { success: true }             │
│  - action: 'setPremium'     →    { success: true }             │
│                                                                 │
│  background.js notifica popup:                                  │
│  - action: 'updateBlockCount' → popup.js actualiza en vivo     │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│            content.js ↔ background.js ↔ popup.js               │
│                                                                 │
│  content.js:                                                    │
│  - Lee settings de chrome.storage                              │
│  - Inyecta hideAdElements() en cada página                     │
│  - Observa cambios del DOM                                     │
│  - Notifica contador cuando nuevo ad detectado                 │
│                                                                 │
│  background.js:                                                 │
│  - Intercepta solicitudes HTTP                                 │
│  - Aplica reglas declarativeNetRequest                         │
│  - Cuenta anuncios bloqueados                                  │
│  - Notifica a popup                                            │
│                                                                 │
│  popup.js:                                                      │
│  - Lee y muestra datos                                         │
│  - Permite cambiar settings                                    │
│  - Integra PayPal                                              │
│  - Actualiza contador en tiempo real                           │
└─────────────────────────────────────────────────────────────────┘
```

## 🐛 Debugging

### Ver Logs
```
1. Abre Dev Tools (F12)
2. Ve a Console
3. Busca mensajes [Anexus]
```

### Inspeccionar Storage
```
1. F12 → Application
2. Storage → Local Storage
3. Extensión Anexus
4. Ve todo lo que guardamos
```

### Inspeccionar Service Worker
```
1. chrome://extensions
2. Anexus → Detalles
3. Inspeccionar vistas → service worker
```

## 🎯 Roadmap de Desarrollo

### v1.0 ✅ (COMPLETADO)
- [x] Bloqueo básico de anuncios
- [x] Interface popup
- [x] Contador de anuncios
- [x] Toggle activar/desactivar
- [x] Premium con PayPal
- [x] Documentación completa

### v1.1 (Próximo)
- [ ] Lista blanca de sitios
- [ ] Estadísticas avanzadas
- [ ] Modo oscuro
- [ ] Más idiomas

### v1.2
- [ ] Sync en la nube (Premium)
- [ ] webhook PayPal automático
- [ ] Dashboard web

### v2.0
- [ ] Firefox Add-ons
- [ ] Edge Store
- [ ] API pública

---

**Documentación completada: 5 de marzo de 2026**

Para más información, ver archivos individuales (README.md, SETUP.md, etc.)
