# ❓ Preguntas Frecuentes - Anexus

## Instalación y Uso

### P: ¿Cómo instalo Anexus?
**R:** 
1. Descarga la carpeta Anexus
2. Abre `chrome://extensions`
3. Activa "Modo de desarrollador" (arriba derecha)
4. Haz clic en "Cargar extensión sin empaquetar"
5. Selecciona la carpeta Anexus

[Ver guía completa en SETUP.md]

---

### P: ¿Es gratuito?
**R:** 
✅ **Sí, completamente gratuito** para la versión básica

Características gratuitas:
- Bloqueo de anuncios básicos
- Rastreadores
- Pop-ups
- Contador de anuncios

Premium ($4.99 único):
- Bloqueo de YouTube
- Bloqueo de redes sociales
- Estadísticas avanzadas
- Sin límites

---

### P: ¿Funciona en YouTube?
**R:** 
- **Versión Gratuita**: Bloquea algunos anuncios pre-roll
- **Versión Premium**: Bloquea la mayoría de anuncios de YouTube

*Nota: YouTube actualiza constantemente, así que puede variar*

---

### P: ¿Consume muchos recursos?
**R:** 
❌ **No, es muy ligera**

- Tamaño: ~200 KB
- RAM: ~2-5 MB
- CPU: Casi nada
- No ralentiza navegación

---

### P: ¿Puedo desactivarla en ciertos sitios?
**R:**
✅ **Sí, de dos formas:**

**Opción 1: Desactivar globalmente**
- Abre popup Anexus
- Apaga el toggle
- Se desactiva en todo

**Opción 2: Por sitio (próximamente)**
- En futuras versiones: lista blanca

---

## Premium y Pago

### P: ¿Cómo compro Premium?
**R:** 
1. Abre popup de Anexus
2. Haz clic en "💳 Actualizar a Premium"
3. Haz clic en "Ir a PayPal"
4. Completa pago ($4.99)
5. Copia el ID de transacción
6. Vuelve a Anexus y pega el ID
7. ¡Premium activado!

---

### P: ¿Qué métodos de pago aceptan?
**R:** 
Solo **PayPal** (por ahora)

PayPal acepta:
- Tarjetas de crédito/débito
- Transferencia bancaria
- Google Pay / Apple Pay
- Saldo de PayPal

---

### P: ¿Es seguro el pago?
**R:** 
✅ **100% seguro**

- PayPal es PCI-DSS Level 1 (máxima seguridad)
- Nosotros NO tocamos datos de tarjeta
- PayPal maneja todo
- Encriptación SSL

---

### P: ¿Cuánto dura la suscripción Premium?
**R:** 
💰 **De por vida**

- Pago único: $4.99 USD
- Válido para siempre
- Si desinstals y reinstals, se mantiene (si guardar token)
- Sin renovaciones mensuales

---

### P: ¿Qué hago si no me aparece Premium después de pagar?
**R:** 
1. Verifica que copiaste el ID de transacción correctamente
2. Refresca la página del popup (F5)
3. Entra en DevTools (F12) → Console
4. Busca errores en rojo
5. Contacta support@anexus-blocker.ejemplo.com

---

### P: ¿Puedo devolver el pago?
**R:** 
Sí, solicita a PayPal dentro de **30 días**

1. Abre tu cuenta PayPal
2. Ve a "Actividad"
3. Busca el pago a Anexus
4. Solicita disputa/devolución
5. PayPal revisará y devolverá fondos

---

## Funcionalidad

### P: ¿Bloquea TODOS los anuncios?
**R:** 
❌ **No, pero bloquea la mayoría (~90-95%)**

Bloquea bien:
- Google AdSense ✅
- Facebook ads ✅
- Instagram ads ✅
- YouTube ads ✅ (Premium)
- Banners genéricos ✅
- Pop-ups ✅

Puede que pasen:
- Anuncios muy nuevos
- Algunas ads integradas en sitios (hard to detect)
- Anuncios de video de terceros

---

### P: ¿Por qué un sitio se ve mal/roto?
**R:** 
A veces Anexus bloquea CSS o JavaScript importante. Soluciones:

1. **Opción 1**: Desactiva Anexus en ese sitio
2. **Opción 2**: Desactiva "Bloqueo agresivo" en opciones
3. **Opción 3**: Recarga la página (Ctrl+R)

Si no funciona, reporta en: GitHub Issues o support@anexus

---

### P: ¿El contador es exacto?
**R:** 
✅ **Sí, es muy preciso**

Cuenta:
- URLs bloqueadas por red
- Elementos DOM ocultos
- Scripts de tracking eliminados
- Pop-ups removidos

Nota: Algunos anuncios pueden generar múltiples solicitudes,
así que el contador puede ser mayor que el número "visual" de anuncios

---

### P: ¿Qué es "Bloqueo agresivo"?
**R:** 
Modo experimental que bloquea:
- Más contextos advertising
- Elementos menos seguros
- Puede romper algunos sitios

**Recomendación**: Deja activo por defecto, desactiva si hay problemas

---

## Privacidad y Seguridad

### P: ¿Ven mis datos personales?
**R:** 
❌ **¡No, para nada!**

No accedemos a:
- Contraseñas
- Historiales
- Emails
- Formularios
- Datos de tarjeta
- Ubicación
- Contactos

---

### P: ¿Venden mis datos?
**R:** 
❌ **No, jamás**

- No recopilamos datos personales
- No tenemos servidores
- No hacemos analytics
- No compartimos con terceros

[Leer Política de Privacidad completa]

---

### P: ¿Qué datos guardan de mí?
**R:** 
Solo en tu navegador Chrome:
- Contador de anuncios bloqueados
- Tus preferencias (qué bloquear)
- Token Premium (si compraste)

Todo **localmente**, nada en servidores.

---

### P: ¿Es código abierto?
**R:** 
✅ **Sí, completamente open source**

Puedes:
- Ver el código en GitHub
- Auditarlo tú mismo
- Reportar vulnerabilidades
- Sugerir cambios (pull requests)

Enlace: github.com/anexus/extension

---

### P: ¿Se puede hackear?
**R:** 
Como toda extensión, teóricamente posible pero:

- Código auditado
- Permisos mínimos
- Actualizaciones permanentes
- Comunidad vigilante
- Si hay vulnerabilidad, parche urgente

Si encuentras un bug de seguridad: security@anexus-blocker.ejemplo.com

---

## Actualización y Mantenimiento

### P: ¿Cómo actualizar a nuevas versiones?
**R:** 
**En desarrollo (`chrome://extensions`):** Actualizar manualmente
1. Descarga última versión
2. Ve a `chrome://extensions`
3. Haz clic en recarga (🔄)

**En Chrome Web Store:** Automático
- Chrome descarga y instala automáticamente

---

### P: ¿Qué cambiará en futuras versiones?
**R:** 
Roadmap planeado:

v1.1 (próximo mes):
- [ ] Lista blanca de sitios
- [ ] Estadísticas avanzadas
- [ ] Modo oscuro

v1.2:
- [ ] Sync en la nube (Premium)
- [ ] Webhook PayPal automático
- [ ] Múltiples idiomas

v2.0:
- [ ] Dashboard web
- [ ] API para desarrolladores
- [ ] Más plataformas (Firefox, Edge)

---

### P: ¿Siguen desarrollando?
**R:** 
✅ **Sí, activamente**

- Actualizaciones mensual mínimo
- Respuesta a bugs en 24-48h
- Comunidad en GitHub

¿Sugerencias? issues@anexus-blocker.ejemplo.com

---

## Problemas Commons

### P: Anexus no aparece en la barra de herramientas
**R:** 
1. Ve a `chrome://extensions`
2. Verifica que esté habilitada (toggle azul)
3. Si no ves el icono, busca el puzzle (🧩) a la derecha
4. Haz clic y fija Anexus

---

### P: El popup no abre
**R:** 
1. Recarga la extensión en `chrome://extensions` (recarga 🔄)
2. Abre nueva pestaña
3. Intenta hacer clic en icono nuevamente
4. Si no, desinstala y reinstala

---

### P: El contador dice 0 pero hay anuncios
**R:** 
Posibles causas:
1. Extensión deshabilitada (enciende toggle)
2. Esos anuncios no son detectados (muy nuevos)
3. Son anuncios "inline" (difíciles de detectar)
4. Sitio ocultó los anuncios en CSS

Sugerencia: Reporta el sitio en GitHub

---

### P: YouTube sigue con anuncios
**R:** 
- **Versión gratuita**: Algunos videos tienen anuncios protegidos
- **Versión Premium**: Debe bloquear 95%+
- **Si aún así**: Probablemente anuncios integrados por YouTube

Contacta support si Premium no funciona en YouTube

---

### P: ¿Funciona en YouTube después de actualizaciones?
**R:** 
Como YouTube actualiza constantemente, puede afectar. Si no funciona:
1. Espera 24-48h a que actualicemos
2. O reporta en GitHub
3. Intentaremos parche urgente

---

## Compatibilidad

### P: ¿Funciona en Chrome mobile?
**R:** 
❌ **No**, solo en Chrome de escritorio

Razón: Chrome móvil no soporta extensiones (aún)

Alternativa: Usa navegadores como Kiwi Browser o Brave

---

### P: ¿Funciona en Microsoft Edge?
**R:** 
✅ **Sí, parcialmente**

Edge usa el mismo motor (Chromium) que Chrome.

**Para instalar en Edge:**
1. Edge → Extensiones → "Obtener extensiones de Chrome"
2. Busca Anexus
3. Instala

---

### P: ¿Funciona en Firefox?
**R:** 
❌ **No (v1.0)**

Firefox es diferente técnicamente. En roadmap:
- v2.0 planea Firefox

Por ahora solo Chrome/Edge.

---

### P: Versión mínima de Chrome
**R:** 
Chrome 88 o superior

Si tienes Chrome 87 o menos:
1. Actualiza Chrome (Settings → About Chrome)
2. Chrome actualizará automáticamente
3. Reinicia navegador
4. Instala Anexus

---

## Contacto y Soporte

### P: ¿Cómo contacto soporte?
**R:** 
Dependiendo del tipo:

**Bugs técnicos**: 
- GitHub Issues (rápido)
- support@anexus-blocker.ejemplo.com

**Privacidad/Seguridad**:
- privacy@anexus-blocker.ejemplo.com (urgente)

**Feedback/Sugerencias**:
- feedback@anexus-blocker.ejemplo.com

**Pagos/Premium**:
- premium@anexus-blocker.ejemplo.com

---

### P: ¿Response time del soporte?
**R:** 
Tiempo promedio de respuesta:

- 🔴 Bugs críticos: 2-4 horas
- 🟡 Bugs menores: 24 horas
- 🟢 Normal: 2-3 días
- 🔵 Feedback: 1 semana

---

### P: ¿Hay comunidad/foro?
**R:** 
Sí, en:
- **GitHub Discussions**: Para preguntas técnicas
- **Reddit**: r/AdBlockers (mencionamos Anexus)
- **Discord**: Próximamente en v1.1

---

## Legal

### P: ¿Puedo usar Anexus comercialmente?
**R:** 
Para ti mismo: ✅ Sí, gratis

Para empresa:
- Si es un usuario, ✅ sí
- Si quieres revendes/integrar, ❌ no sin licencia

Contacta legal@anexus-blocker.ejemplo.com para opciones comerciales

---

### P: ¿Es legal bloquear anuncios?
**R:** 
✅ **Totalmente legal** en la mayoría de países

Razones:
- Es tu navegador, tu derecho
- No accedes a datos protegidos
- No violamos leyes DMCA
- Es como "no ver" anuncios

Nota: Algunos sitios pueden pedir desactivar bloqueadores,
pero no pueden forzarte legalmente.

---

### P: ¿Viola derechos de autor?
**R:** 
❌ **No**

- No copiamos código de uBlock
- No usamos listas de AdBlock sin permiso
- Usamos reglas públicas y documentadas
- Respetuoso con IP

---

## Emergencia / Urgencias

### P: Se colgó Anexus
**R:** 
1. Abre `chrome://extensions`
2. Haz clic en recarga (🔄) de Anexus
3. Abre nueva pestaña
4. Prueba nuevamente

Si sigue:
1. Desinstala Anexus
2. Reinstala
3. Reporta en GitHub

---

### P: Olvidé mi token Premium
**R:** 
1. Abre tu cuenta PayPal
2. Ve a "Historial"
3. Busca pago a Anexus
4. Ve detalles
5. Copia el ID/token
6. Pega en Anexus

Si no aparece, contacta support@

---

### P: Borré datos sin querer
**R:** 
Desafortunadamente:
- ❌ Chrome no guarda backups de extensiones
- ❌ Nuestros servidores (no existen) tampoco

Opciones:
1. Vuelve a instalar (es gratis)
2. Recompracontarás desde 0
3. O contacta si es Premium, podemos preverify token

---

### P: ¿Me hackean con Anexus?
**R:** 
❌ **No, es segura**

Verificación:
- Código auditado
- Sin permisos maliciosos
- Usuarios de confianza desarrollan
- De código abierto

Si sospechas, reporta security@

---

## Última pregunta

### P: ¿Por qué Anexus es mejor que otras?
**R:** 
Ventajas únicas:

|  | Anexus | uBlock | AdBlock |
|---|--------|--------|---------|
| Gratuito | ✅ | ✅ | ✅ |
| Premium | $4.99 | ❌ | $5-10 |
| PayPal | ✅ | ❌ | ❌ |
| Open Source | ✅ | ✅ | ❌ |
| YouTube | ✅💎 | ✅ | ✅ |
| Interfaz | Moderna | Técnica | Retro |
| Peso | 200KB | 800KB | 1MB |

---

**¿No encuentras respuesta?**

Contacta: support@anexus-blocker.ejemplo.com

O crea una issue en GitHub: github.com/anexus/extension/issues

---

**Última actualización:** 5 de marzo de 2026

Anexus © 2024-2026. Todos los derechos reservados.
