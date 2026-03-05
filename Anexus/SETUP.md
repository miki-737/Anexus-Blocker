# 🚀 Guía de Instalación de Anexus

## Requisitos Previos

- ✅ Chrome 88+ instalado
- ✅ Acceso a descargar archivos
- ✅ Editor de texto (VSCode, Sublime, etc.) - OPCIONAL

## Paso 1: Preparar Iconos

Necesitas criar 4 iconos PNG en diferentes tamaños dentro de una carpeta `icons/`.

### Opción A: Crear Iconos Manualmente

1. Crea una carpeta llamada `icons` dentro de `Anexus`
2. Crea 4 imágenes PNG:
   - `icon-16.png` (16×16 píxeles)
   - `icon-32.png` (32×32 píxeles)
   - `icon-48.png` (48×48 píxeles)
   - `icon-128.png` (128×128 píxeles)

**Herramientas para crear icono:**
- Photoshop / GIMP (gratuito)
- Figma (online)
- Canva (online)
- Paint.NET (gratuito)

**Especificaciones:**
- Formato: PNG
- Fondo: Transparente
- Colores: Púrpura (#667eea) y morado (#764ba2)

### Opción B: Usar Diseño Simple

Si no tienes herramientas de diseño, crea un icono simple:
1. Usa el logo "🛡️ ANEXUS"
2. Fondo degradado morado
3. Exporta en 4 tamaños

### Opción C: Usar Generador Online

- **Favicon Generator**: https://www.favicon-generator.org/
- **RealFaviconGenerator**: https://realfavicongenerator.net/
- **Figma**: Crea un cuadrado simple y exporta en 4 tamaños

**Estructura final:**
```
Anexus/
├── icons/
│   ├── icon-16.png
│   ├── icon-32.png
│   ├── icon-48.png
│   └── icon-128.png
├── manifest.json
├── background.js
... (otros archivos)
```

## Paso 2: Instalar en Chrome (Modo Desarrollador)

### Método 1: Interfaz Gráfica

1. Abre Google Chrome
2. En la barra de direcciones, ingresa: `chrome://extensions`
3. Presiona Enter

![Paso 1](https://imgur.com/placeholder1.png)

4. En la esquina superior derecha, activa **"Modo de desarrollador"**
   - El botón debe cambiar de gris a azul

![Paso 2](https://imgur.com/placeholder2.png)

5. Aparecerá un botón nuevo: **"Cargar extensión sin empaquetar"**
6. Haz clic en ese botón

![Paso 3](https://imgur.com/placeholder3.png)

7. Se abrirá un explorador de archivos
8. Navega hasta la carpeta `Anexus` (donde están todos los archivos)
9. Selecciona la carpeta `Anexus` y haz clic en "Seleccionar carpeta"

![Paso 4](https://imgur.com/placeholder4.png)

10. ✅ ¡La extensión está instalada!

Deberías ver:
- Icono de Anexus en la barra de herramientas (arriba a la derecha)
- Tarjeta de extensión en `chrome://extensions` mostrando:
  - Nombre: "Anexus - Bloqueador de Anuncios"
  - Versión: 1.0.0
  - Estado: "Cargada"

### Método 2: Terminal (Avanzado)

```bash
# En Windows
setx ANHEXUS_EXTENSION "C:\Users\ubays\OneDrive\Escritorio\Anexus"

# En Mac/Linux
export ANEXUS_EXTENSION="/ruta/a/Anexus"
```

## Paso 3: Usar la Extensión

### Primer Uso

1. **Haz clic en el icono de Anexus** en la barra de herramientas
2. Se abrirá un popup con:
   - Contador de anuncios bloqueados (inicialmente 0)
   - Toggle para activar/desactivar
   - Opciones de bloqueo
   - Botón de Premium

### Funciones Principales

- **Toggle**: Activa/desactiva el bloqueador completamente
- **Contador**: Muestra anuncios bloqueados (se actualiza en tiempo real)
- **Reiniciar**: Pone el contador a 0
- **Opciones de Bloqueo**: Elige qué tipo de anuncios bloquear
- **⚙️ Ajustes**: Abre configuración avanzada
- **❓ Soporte**: Link a página de ayuda
- **⭐ Valorar**: Link a Chrome Web Store (para calificar)

### Configuración Avanzada

1. En el popup, haz clic en el botón **"⚙️ Ajustes"**
2. Se abrirá una nueva pestaña con opciones como:
   - Bloqueo agresivo (experimental)
   - Logging de depuración
   - Restaurar valores por defecto

## Paso 4: Configurar PayPal (IMPORTANTE)

### Para Habilitar Premium (Pago)

1. Ve a [paypal.com](https://www.paypal.com)
2. Inicia sesión o crea una cuenta
3. Ve a **"Herramientas"** → **"Todos los productos"**
4. Busca **"Botones de pago"** o **"Donaciones"**
5. Crea un botón de donación única por $4.99 USD
6. Copia el **enlace de PayPal.me** o el token

### Integrar PayPal en Anexus

1. Abre `config.js` con un editor de texto
2. Busca esta línea:
   ```javascript
   paypalMeUrl: 'https://www.paypal.me/TU_USUARIO/4.99'
   ```
3. Reemplaza `TU_USUARIO` con tu usuario de PayPal
4. **Ejemplo correcto:**
   ```javascript
   paypalMeUrl: 'https://www.paypal.me/juan_blocker/4.99'
   ```
5. Guarda el archivo
6. Recarga Anexus en `chrome://extensions` (haz clic en recarga)

### Verificar que PayPal Funciona

1. En el popup de Anexus, haz clic en **"💳 Actualizar a Premium"**
2. Se abrirá un modal (ventana en popup)
3. Haz clic en **"Ir a PayPal"**
4. Debe abrirse PayPal en una nueva pestaña
5. Si no funciona, revisa la consola (F12) para ver errores

## Paso 5: Debugging y Solución de Problemas

### Ver Mensajes de Error

1. Abre cualquier página web
2. Presiona **F12** (o Ctrl+Shift+I en Windows)
3. Ve a la pestaña **"Console"**
4. Busca mensajes que digan `[Anexus]`

### Inspeccionar el Popup

1. Haz clic derecho en el icono de Anexus
2. Selecciona **"Inspeccionar popup"**
3. Se abrirá DevTools
4. Ve a la pestaña **"Console"**

### Inspeccionar Service Worker

1. Abre `chrome://extensions`
2. Busca Anexus y haz clic en **"Detalles"**
3. Busca "Vistas inspeccionables"
4. Haz clic en **"service worker"**
5. Se abrirá DevTools con los logs del background

### Problemas Comunes y Soluciones

#### ❌ No veo el icono de Anexus

**Solución:**
```
1. Ve a chrome://extensions
2. Busca "Anexus"
3. Si está en gris/deshabilitado, haz clic para habilitarlo
4. Abre una nueva pestaña
5. El icono debe aparecer a la derecha (pinchar si es necesario)
```

#### ❌ La extensión no bloquea nada

**Solución:**
```
1. Verifica que el toggle esté ACTIVADO (azul)
2. Recarga la página (Ctrl+R)
3. Abre la consola (F12) y busca mensajes [Anexus]
4. Ve a chrome://extensions → Detalles → inspeccionar service worker
5. Busca mensajes de error
```

#### ❌ Una página se ve mal después de instalar Anexus

**Solución:**
```
1. Abre chrome://extensions → Detalles de Anexus
2. Haz clic en "Descargar"
3. Recarga la página que se ve mal
4. Si funciona, es que Anexus bloqueaba CSS/elementos útiles
5. Puedes añadir el sitio a la lista blanca (en desarrollo)
```

#### ❌ El contador no se actualiza

**Solución:**
```
1. Abre DevTools en el popup (clic derecho → Inspeccionar)
2. Ve a la consola
3. Busca errores en rojo
4. Si hay errores, anótalos
5. Recarga: Ctrl+R en la página con anuncios
```

#### ❌ PayPal no abre

**Solución:**
```
1. Abre la consola en el popup (clic derecho → Inspeccionar)
2. Busca la URL de PayPal (debe decir "https://www.paypal.me/...")
3. Copia esa URL en tu navegador para probarla
4. Si la URL es incorrecta, edita config.js
5. Recarga la extensión
```

## Paso 6: Actualizar o Modificar Archivos

### Si Quieres Cambiar Colores

1. Abre `popup.css` con un editor de texto
2. Busca: `gradient(135deg, #667eea 0%, #764ba2 100%)`
3. Reemplaza los códigos de color (ej: `#FF6B6B`)
4. Guarda
5. Recarga Anexus en `chrome://extensions`

### Si Quieres Añadir Más Patrones de Bloqueo

1. Abre `background.js`
2. Busca: `const AD_PATTERNS = {`
3. Dentro de `banners:` añade un patrón nuevo:
   ```javascript
   /tu-nuevo-patron/i,
   ```
4. Guarda
5. Recarga Anexus

## Paso 7: Publicar en Chrome Web Store (Opcional)

### Para Hacer que Otros Puedan Descargarla

1. Ve a [Chrome Web Store Developer](https://chrome.google.com/webstore/developer/dashboard)
2. Inicia sesión con tu cuenta Google
3. Paga $5 de cuota de registro
4. Crea nueva aplicación
5. Sube `Anexus` como archivo ZIP
6. Completa formulario con:
   - Descripción
   - Screenshots (1280×800px)
   - Icono (128×128px)
   - Política de privacidad
7. Envía para revisión (3-7 días)
8. ¡Si aprueba, aparecerá en la Web Store!

## ✅ Checklist de Instalación

- [ ] Carpeta `Anexus` creada con todos los archivos
- [ ] Carpeta `icons/` creada con 4 imágenes PNG
- [ ] `manifest.json` presente
- [ ] `background.js` presente
- [ ] `popup.html/css/js` presentes
- [ ] `content.js` presente
- [ ] Extensión cargada en `chrome://extensions`
- [ ] Icono visible en barra de herramientas
- [ ] El popup abre correctamente
- [ ] Contador funciona
- [ ] Toggle activable/desactivable
- [ ] PayPal configurado (opcional)
- [ ] Pruebas en YouTube, Facebook, etc.

## 🆘 Necesitas Ayuda?

- **Problema Técnico**: Abre la consola (F12) y copia los errores en rojo
- **Preguntas**: Email: support@anexus-blocker.ejemplo.com
- **Reportar Bug**: Crea un issue en GitHub
- **Sugerencias**: Twitter @anexus_blocker

---

**¡Felicidades! Anexus está instalado y funcionando. 🎉**

**Próximos pasos:**
1. Visita tus sitios favoritos
2. Verás cómo sube el contador de anuncios bloqueados
3. Configura PayPal si quieres monetizar
4. ¡Disfruta navegando sin anuncios! 🛡️
