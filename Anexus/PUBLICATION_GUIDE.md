# 📖 Guía Completa de Publicación en Chrome Web Store

## 🚀 1. Requisitos Previos

### Cuenta Google Necesaria

- Gmail activa
- Método de pago verificado (tarjeta de crédito o débito)
- Documento de identidad (para verificación, según país)

### Archivos Listos

- ✅ Carpeta `Anexus` completa con todos los archivos
- ✅ 4 iconos PNG en carpeta `icons/` (16x16, 32x32, 48x48, 128x128)
- ✅ Capturas de pantalla (1280x800px) - mínimo 2, máximo 5
- ✅ Archivo privacidad (privacy_policy.txt)

## 📝 2. Preparar Archivos para Publicación

### A. Crear Archivo ZIP

**Windows (PowerShell):**
```powershell
# Navega a la carpeta padre de Anexus
cd "C:\Users\ubays\OneDrive\Escritorio"

# Crear ZIP excluyendo archivos innecesarios
$files = @(
  "Anexus/manifest.json",
  "Anexus/background.js",
  "Anexus/popup.html",
  "Anexus/popup.js",
  "Anexus/popup.css",
  "Anexus/content.js",
  "Anexus/options.html",
  "Anexus/config.js",
  "Anexus/utils.js",
  "Anexus/rules.json",
  "Anexus/rules_premium.json",
  "Anexus/icons/"
)

# Usar 7-Zip o comprimir manualmente
Compress-Archive -Path Anexus -DestinationPath anexus-v1.0.0.zip -Force
```

**Mac/Linux:**
```bash
cd ~/Desktop
zip -r anexus-v1.0.0.zip Anexus/ -x "Anexus/*.md" "Anexus/.*"
```

### B. Preparar Información de Publicación

Crea archivo `store_info.txt`:
```
NOMBRE:
Anexus - Bloqueador de Anuncios

DESCRIPCIÓN CORTA (132 caracteres máximo):
Bloquea banners, pop-ups, rastreadores y anuncios de video. Premium con PayPal.

DESCRIPCIÓN DETALLADA:
Anexus es un bloqueador de anuncios potente, gratuito y fácil de usar.

✨ CARACTERÍSTICAS GRATUITAS:
• Bloquea banners y anuncios de texto
• Bloquea rastreadores y píxeles de seguimiento
• Bloquea pop-ups publicitarios
• Contador de anuncios bloqueados en tiempo real
• Toggle para activar/desactivar al instante
• Interfaz limpia y moderna

🌟 CARACTERÍSTICAS PREMIUM ($4.99 pago único):
• Bloqueo avanzado de YouTube
• Bloqueo de anuncios en redes sociales (Facebook, Instagram, etc.)
• Estadísticas y reportes detallados
• Contador de anuncios sin límites
• Soporte prioritario

💡 CÓMO FUNCIONA:
1. Instala la extensión
2. Haz clic en el icono de Anexus en tu barra de herramientas
3. Ve el contador de anuncios que se actualizará en tiempo real
4. Personaliza qué tipos de anuncios bloquear
5. ¡Navega sin anuncios!

🔐 PRIVACIDAD:
• No vendemos datos
• No rastreamos tu navegación
• Todo funciona localmente (sin servidores externos)
• Código abierto y transparente

⚙️ REQUISITOS:
• Chrome 88 o superior
• Almacenamiento local habilitado

📞 SOPORTE:
support@anexus-blocker.ejemplo.com

CATEGORÍA: Productividad
IDIOMAS: Español, Inglés
VERSIÓN: 1.0.0
```

## 🎯 3. Crear Cuenta Developer en Chrome Web Store

### Paso 1: Ir al Dashboard

1. Abre [Google Chrome Web Store Developer](https://chrome.google.com/webstore/developer/dashboard)
2. Inicia sesión con tu cuenta Google

### Paso 2: Pagar Cuota de Registro

1. Se te pedirá pagar **$5 USD** (pago único, de por vida)
2. Completa el pago con tu tarjeta
3. Verifica tu identidad si es necesario

### Paso 3: Crear Nueva Aplicación

1. En el dashboard, busca el botón **"Crear nueva aplicación"** o **"Crear"**
2. Selecciona tipo: **"Extensión"**
3. Sube el archivo `anexus-v1.0.0.zip`

## 📋 4. Completar Información de la Extensión

### A. Información Básica

En la sección "Información de la extensión":

| Campo | Valor |
|-------|-------|
| **Nombre** | Anexus - Bloqueador de Anuncios |
| **Descripción breve** | Bloquea anuncios, pop-ups, trackers y vídeos. Versión premium con PayPal |
| **Descripción detallada** | (Usa el texto de arriba) |
| **Idioma principal** | Español |
| **Categoría** | Productividad |
| **Clasificación de contenido** | General (Todos) |

### B. Iconos y Capturas

1. **Icono de 128x128px**: Sube `icons/icon-128.png`
2. **Captura 1 (1280x800)**: Popup principal con contador
3. **Captura 2 (1280x800)**: Opciones avanzadas
4. **Captura 3 (1280x800)**: Panel de Premium

**Cómo crear capturas:**
- Abre Chrome con la extensión
- Redimensiona la ventana a exactamente 1280x800
- Presiona F12 → Herramientas de dispositivo
- Captura pantalla

### C. Información Adicional

- **Sitio web de soporte**: https://anexus-blocker.ejemplo.com/soporte
- **Política de privacidad**: (sube archivo o enlace)
- **Cambios de versión**: "Versión inicial con soporte para PayPal Premium"

### D. Política de Privacidad

Crea archivo `privacy_policy.md`:

```markdown
# Política de Privacidad - Anexus

## Datos que Recopilamos

- Contador local de anuncios bloqueados
- Configuración de usuario (guardado en tu dispositivo)
- Token de pago (solo si compraste Premium)

## Datos que NO Recopilamos

❌ Historial de navegación
❌ Contraseñas
❌ Información personal
❌ Datos de ubicación
❌ Información de contacto

## Almacenamiento

Todos los datos se guardan LOCALMENTE en tu navegador usando `chrome.storage`.
No se envía información a servidores externos.

## Cambios

Podemos actualizar esta política en cualquier momento.
```

### E. Detalles de Desarrollador

- **Correo de contacto**: tu_email@example.com
- **Teléfono**: (opcional)
- **Sitio web**: https://anexus-blocker.ejemplo.com
- **País**: Tu país de residencia

## ✅ 5. Contenido Prohibido - IMPORTANTE

Google rechazará tu extensión si incluye:

❌ Minería de criptomonedas
❌ Redirecciones maliciosas
❌ Datos personales sin consentimiento
❌ Contenido sexual o violento
❌ Publicidad engañosa
❌ Software malicioso
❌ Violación de derechos de autor

**Anexus es seguro y cumple con todas las políticas**.

## 🔔 6. Enviar para Revisión

1. Completa todos los campos anteriores
2. Busca botón **"Enviar para revisión"** o **"Publicar"**
3. Lee y acepta los Términos de Servicio
4. Haz clic en **"Enviar"**

### Tiempo de Revisión

- **3-5 días laborales** (generalmente)
- Google te enviará correo cuando se apruebe o rechace

## ⏱️ 7. Si Rechazado

Si Google rechaza tu extensión:

1. Lee el correo de rechazo cuidadosamente
2. Corrige los problemas indicados
3. Actualiza el ZIP
4. Sube nueva versión
5. Vuelve a enviar para revisión

**Razones comunes de rechazo:**
- Descripciones que prometen demasiado
- Iconos de baja calidad
- Capturas incorrectas
- Código con errores
- Permisos innecesarios

## ✨ 8. Después de la Aprobación

### A. Tu Extensión en la Web Store

- Link único: `https://chrome.google.com/webstore/detail/anexus-bloqueador-de-anun.../xxxxxxxxxxxxxxx`
- Visible para todos los usuarios de Chrome
- Contar de descargas
- Calificaciones de usuarios

### B. Promover tu Extensión

1. **Redes sociales**: Comparte link en Twitter, Facebook, etc.
2. **Comunidades**: Reddit r/Chrome, tecnología
3. **Sitio web**: Añade botón "Descargar desde Chrome Web Store"
4. **Foros**: Menciona en foros de productividad

### C. Monitorear Usuarios

En el dashboard puedes ver:
- Descargas por día
- Usuarios activos
- Calificaciones
- Reportes de errores

### D. Actualizar Versiones

Cuando hagas cambios:

1. Aumenta versión en `manifest.json` (1.0.0 → 1.0.1)
2. Crea nuevo ZIP
3. Sube nuevo ZIP en dashboard
4. Describe cambios en "Cambios de versión"
5. Envía para revisión

**Cambios importantes = Revisión lenta (3-5 días)**
**Cambios pequeños = Revisión rápida (1-2 días)**

## 🎁 9. Integración de PayPal (Importante)

### Configurar PayPal

1. Ve a www.paypal.com
2. Ve a "Herramientas" → "Mis botones"
3. Crea botón de "Donación" o "Compra"
4. Monto: $4.99 USD
5. Copia el link (ej: `https://www.paypal.me/tu_usuario/4.99`)

### Actualizar config.js

Reemplaza en `config.js`:
```javascript
const PAYPAL_LINK = 'https://www.paypal.me/tu-usuario/4.99';
```

Con tu link real de PayPal.

### Sistema de Verificación Manual

Por ahora usamos verificación manual:

1. Usuario completa pago en PayPal
2. PayPal le da Receipt/ID de transacción
3. Usuario escribe el ID en la extensión
4. Se activa Premium

**Próximas versiones**: Webhook IPN de PayPal para automático.

## 📊 10. Estadísticas y Crecimiento

### Medir Éxito

- Meta: 1,000 descargas primer mes
- Meta: 50+ calificaciones (4+ estrellas)
- Meta: 500+ usuarios activos

### Mejorar Calificaciones

1. **Responde comentarios negativos rápidamente**
2. **Corrige bugs reportados**
3. **Añade features solicitadas**
4. **Email a usuarios**: Emojis en correos
5. **Agradece**: "Gracias por usar Anexus"

## 🔧 11. Troubleshooting - Problemas Frecuentes

### Problema: "Archivos deben ser válidos"

**Solución**: Verifica que manifest.json sea válido JSON
```bash
python -m json.tool manifest.json
```

### Problema: "Permisos innecesarios"

**Solución**: Solo incluye permisos que uses
- ✅ `storage` (necesario)
- ✅ `declarativeNetRequest` (bloqueo)
- ❌ Quita `webRequest` (en V3 es deprecated)

### Problema: "Descripción engañosa"

**Solución**: No prometas 100% bloqueo, usa lenguaje conservador
- ❌ "Bloquea TODOS los anuncios"
- ✅ "Bloquea la mayoría de anuncios comunes"

### Problema: No aparece en búsqueda

**Solución**: Espera 24-48 horas indexar en búsqueda

## 🎉 12. Próximos Pasos

Después de publicada:

1. ✅ Pedir calificaciones a usuarios
2. ✅ Mejorar según feedback
3. ✅ Añadir más idiomas (Inglés, Francés, etc.)
4. ✅ Integrar webhook PayPal automático
5. ✅ Crear dashboard de estadísticas premium
6. ✅ Publicar en Firefox Add-ons y Edge Store

---

**¡Felicidades! Ahora tienes tu extensión en Chrome Web Store. 🎉**
