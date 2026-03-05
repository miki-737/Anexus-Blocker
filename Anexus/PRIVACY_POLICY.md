# Política de Privacidad - Anexus

**Última actualización:** 5 de marzo de 2026

## 1. Introducción

Anexus ("la Extensión") es una extensión de Chrome desarrollada para bloquear anuncios y rastreadores en la web. Esta política de privacidad explica cómo manejamos tu información.

## 2. Información que Recopilamos y Cómo la Usamos

### A. Datos que SÍ Recopilamos

Anexus recopila SOLO los siguientes datos, todos almacenados **LOCALMENTE** en tu navegador:

#### 1. Contador de Anuncios Bloqueados
- **Qué**: Número total de anuncios/rastreadores bloqueados
- **Dónde**: Chrome storage local (`chrome.storage.local`)
- **Uso**: Mostrar estadísticas en el popup
- **Compartido**: No, nunca
- **Borrado**: Solo cuando hagas clic en "Reiniciar" o desinstales la extensión

#### 2. Configuración de Usuario
- **Qué**: Preferencias que configuras (qué bloquear, si está habilitado o no)
- **Dónde**: Chrome storage local
- **Uso**: Aplicar tus preferencias en todas las páginas
- **Compartido**: No
- **Borrado**: Al desinstalar la extensión

#### 3. Token de Pago Premium
- **Qué**: Si eres usuario premium, guardamos un token/ID de transacción
- **Dónde**: Chrome storage local (ENCRIPTADO)
- **Uso**: Recordar que tienes Premium activado
- **Compartido**: No
- **Borrado**: Si desactivas Premium o desinstals la extensión

### B. Datos que NO Recopilamos

**EXPLICÍTAMENTE NO recopilamos:**

❌ **Tu historial de navegación** - No vemos qué páginas visitas
❌ **Contraseñas o datos sensibles** - Nunca tocamos formularios
❌ **Ubicación geográfica** - No accedemos a tu ubicación
❌ **Dirección de email** - Excepto si escribes en feedback
❌ **Información personal** - Nombre, edad, profesión, etc.
❌ **Cookies de terceros** - Nuestro bloqueo se encarga de eliminarlas
❌ **Datos de dispositivo** - No accedemos a discos, cámaras, etc.

## 3. Cómo Funciona Técnicamente

### Bloqueo de Anuncios

Anexus usa `declarativeNetRequest` (API nativa de Chrome) para:

1. **Interceptar solicitudes HTTP** a servidores de anuncios conocidos
2. **Bloquearlas automáticamente** (no se carga contenido)
3. **Contar cuántas se bloquearon** localmente
4. **NO almacena URLs bloqueadas** - Solo el contador

### Content Scripts

Ejecutamos código en tu navegador para:

1. Ocultar elementos de anuncios en el DOM
2. Ejecutar todo **localmente** en tu dispositivo
3. **No se envía nada a nuestros servidores**

## 4. Compartir Información

### Con Quién Compartimos Datos

**NADIE. Punto.**

❌ No compartimos datos con terceros
❌ No vendemos datos
❌ No enviamos datos a nuestros servidores
❌ No compartimos con Facebook, Google, etc.
❌ No usamos analytics o tracking

**Excepción**: Si abres el link de PayPal y pagas, PayPal recibirá:
- Tu estado actual (para verificar si pagaste)
- INFO: Te lo indica PayPal en su política

### Servidores Externos

Anexus **NO conecta a:**
- Servidores nuestros (no tenemos)
- Servicios de analytics (Google Analytics, Mixpanel, etc.)
- Servidores de PayPal (excepto cuando ABRES PayPal manualmente)
- APIs externas

## 5. Seguridad

### Protecciones que Implementamos

- **Chrome Storage Encryption**: Todo almacenado encriptado por Chrome
- **Sin conexiones externas**: Todo local, sin "phoning home"
- **Permissions mínimos**: Solo los permisos necesarios
- **Código abierto**: Puedes revisar nuestro código en GitHub
- **Sin actualizaciones obligatorias**: Actualizas si quieres

### En Caso de Incidentes

Si hubiera una brecha de seguridad:

1. Chrome te notificaría (son ELLOS que almacenan tus datos)
2. Nosotra liberaríamos parche urgente
3. Enviaríamos email a usuarios registrados (si aplica)

## 6. Datos Cuando Pagas Premium

### PayPal Payment

Cuando abres PayPal:

1. **PayPal recibe**:
   - Tu email de PayPal
   - Monto ($4.99)
   - Tu país/IP (cosas estándar de pagos)

2. **Nosotros recibimos** (de ti voluntariamente):
   - El ID de transacción (para verificar)
   - Lo guardamos localmente (no en servidor)

3. **NO guardamos**:
   - Detalles de tarjeta (PayPal maneja eso)
   - Dirección
   - Información de facturación

## 7. Derechos del Usuario

### Tu Control Sobre Datos

Tienes derecho a:

- **Acceder**: Abre DevTools (F12) → Application → Storage → Extensión Anexus
- **Descargar**: Todo está en tu browser local
- **Eliminar**: Desinstala la extensión o haz clic en "Reiniciar"
- **Contradecir**: Desactiva Anexus en cualquier momento
- **Portabilidad**: Los datos son tuyos, no nuestros

### Cómo Acceder a Tus Datos

1. Abre Chrome
2. Presiona F12 (DevTools)
3. Ve a "Application"
4. En la barra izquierda, busca Anexus
5. Haz clic en "Storage" → "Local Storage"
6. Ve todo lo que guardamos sobre ti

## 8. Retención de Datos

### Cuánto Tiempo Guardamos Datos

- **Contador**: Indefinidamente (o hasta que lo reinicies)
- **Configuración**: Indefinidamente (o hasta desinstalar)
- **Token Premium**: Hasta que desactives Premium
- **Nada en nuestros servidores**: Porque no tenemos servidores

### Después de Desinstalar

- ✅ Todos los datos se eliminan automáticamente
- ✅ Chrome limpia `chrome.storage.local`
- ✅ No guardamos copias de seguridad

## 9. Cambios en Esta Política

Si cambiamos esta política:

1. Actualizaremos la fecha arriba
2. Te lo notificaremos en el popup (en próxima versión)
3. Tienes 30 días para aceptar o desinstalar
4. Tu continuidad = aceptación de cambios

## 10. Contacta Con Nosotros

¿Preguntas sobre privacidad o datos?

- **Email**: privacy@anexus-blocker.ejemplo.com
- **Respuesta garantizada**: Dentro de 7 días laborales
- **En qué casos contactar**:
  - Crees que hay un problema de privacidad
  - Quieres eliminar datos
  - Tienes preguntas técnicas

## 11. Derechos según tu País

### España/GDPR (EU)

Tienes derechos GDPR:
- Derecho al olvido
- Derecho a la portabilidad
- Derecho a rectificación
- Derecho a restricción

**Cómo ejercerlos**: Contacta privacy@anexus-blocker.ejemplo.com

### USA/CCPA (California)

Si resides en California:
- Derecho a saber qué datos guardamos
- Derecho a eliminar datos
- Derecho a no venta de datos

**Nota**: No vendemos datos, así que muchos derechos CCPA no aplican.

### Otros Países

Anexus respeta todas las leyes de privacidad locales. Si tienes preguntas sobre tu país, contacta soporte.

## 12. Política de Menores

Anexus **NO está dirigida a menores de 13 años**.

Si eres menor:
- ✅ Puedes usar y No recopilamos datos adicionales por edad
- ❌ Pero necesitas consentimiento parental
- ❌ Si detectamos acceso de menores SIN consentimiento, lo investigamos

Padres/tutores: Si creen que configuramos mal algo, contacten inmediatamente.

## 13. Disclaimer Legal

**ANEXUS SE PROPORCIONA "TAL CUAL"**

- No garantizamos 100% bloqueo de anuncios
- No somos responsables si un sitio se ve mal
- No es responsabilidad nuestra si Chrome tiene problemas
- Usas bajo tu propio riesgo (aunque es muy seguro)

## 14. Contacto

### Para Privacidad
- Email: privacy@anexus-blocker.ejemplo.com

### Para Soporte Técnico
- Email: support@anexus-blocker.ejemplo.com

### Para Reportes de Bugs
- GitHub Issues: github.com/anexus/extension/issues

### Para Sugerencias
- Email: feedback@anexus-blocker.ejemplo.com

---

## Resumen Rápido

**Anexus en 10 segundos:**

✅ Todo local, nada en servidores
✅ No vendemos datos
✅ No rastreamos navegación
✅ Encriptado por Chrome
✅ Puedes borrar datos cuando quieras
✅ Política clara y transparente
✅ Contacto fácil con nosotros

**¿Preguntas?** privacy@anexus-blocker.ejemplo.com

---

**© 2026 Anexus. Todos los derechos reservados.**
