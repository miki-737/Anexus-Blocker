# 🎨 Cómo Crear los Iconos para Anexus

En esta carpeta `icons/` deben estar 4 imágenes PNG en diferentes tamaños.

## Tamaños Requeridos

```
icon-16.png     (16×16 píxeles)
icon-32.png     (32×32 píxeles)  
icon-48.png     (48×48 píxeles)
icon-128.png    (128×128 píxeles)
```

## Opción 1: Usar Figma (Recomendado - Gratis)

### Paso 1: Crear el Diseño

1. Abre https://figma.com (crea cuenta si no tienes)
2. Crea un nuevo archivo
3. Crea frame de 128×128px

### Paso 2: Diseñar

Dentro del frame 128×128:

**Fondo:**
- Gradiente lineal: #667eea → #764ba2
- Ángulo: 135 grados

**Elemento Principal (elige uno):**

Opción A - Escudo (Simboliza protección):
- Dibuja un escudo simple
- Usa Shape: Rectangle con rounded corners
- Color: Blanco (con transparencia)

Opción B - Texto (Simple):
- Texto: "ANEXUS"
- Font: Bold
- Color: Blanco
- Tamaño: cabe en el cuadrado

Opción C - Icono + Texto:
- Escudo + "AD BLOCK" debajo
- Más profesional pero complejo

### Paso 3: Exportar en 4 tamaños

```
1. Selecciona el trabajo completo (Ctrl+A)
2. À la derecha, en "Design", busca "Export"
3. Haz clic en "+" para añadir exportación
4. En "File type", selecciona "PNG"
5. En "Scale", pon "1x" y crea primera exportación
6. Haz clic en "+" de nuevo para segunda exportación
7. Esta vez en Scale pon "2x"
8. Repite para 3x y 4x escalas
9. Descarga

Esto te generará:
- nombre@1x.png = 128×128
- nombre@2x.png = 256×256
- nombre@3x.png = 384×384
- nombre@4x.png = 512×512
```

**Luego redimensiona:**
- 256×256 → 128×128 → 64×64 → 32×32 → 16×16

O simplemente saca una captura de la versión 1x.

### Paso 4: Guardar en esta carpeta

```
Anexus/icons/
├── icon-16.png
├── icon-32.png
├── icon-48.png
└── icon-128.png
```

---

## Opción 2: Usar Favicon Generator (Más Fácil)

### Paso 1: Ir al sitio

1. Abre https://favicon-generator.org/
2. Sube una imagen (o usa su editor)

### Paso 2: Customizar

1. Sube imagen de fondo (o usa gradiente)
2. Añade texto "ANEXUS" si quieres
3. Color: Púrpura/Morado

### Paso 3: Descargar

1. Haz clic "Download" o "Generate"
2. Te descargará un ZIP con muchos tamaños
3. Busca dentro:
   - favicon-16x16.png → renombra a icon-16.png
   - favicon-32x32.png → renombra a icon-32.png
   - favicon-48x48.png → renombra a icon-48.png
   - apple-touch-icon.png (192x192) → redimensiona a 128×128

---

## Opción 3: Usar Paint / GIMP (Gratis, Offline)

### Creación en GIMP:

1. **File → New** (128×128px)
2. **Filters → Render → Gfig** (para formas)
   - Dibuja un escudo
   - Color: Gradiente morado
3. **Layer → New Layer** (para texto)
   - Añade texto "ANEXUS" en blanco
   - Font: Bold, 30-40px
4. **Flatten Image**
5. **File → Export As**
   - Guarda como PNG
   - Nombre: icon-128.png
6. **Image → Scale Image** (para otros tamaños)
   - 48x48px → export icon-48.png
   - 32x32px → export icon-32.png
   - 16x16px → export icon-16.png

---

## Opción 4: Usar Online Editor (Rápido)

1. Abre https://www.canva.com (free)
2. Custom size → 128x128px
3. Elige:
   - Fondo: Gradiente morado
   - Elemento: Shield icon (escudo)
   - Texto: "ANEXUS"
4. Download PNG
5. Abre PowerPoint/Preview y redimensiona a 48, 32, 16

---

## Especificaciones IMPORTANTES

### Cada icono debe tener:

- ✅ Formato: PNG
- ✅ Fondo: Transparente O Gradiente morado
- ✅ Tamaño exacto: 16×16, 32×32, 48×48, 128×128
- ✅ Nombre exacto: icon-16.png, icon-32.png, etc.
- ✅ Ubicación: Carpeta `icons/`

### Recomendaciones de Diseño:

- Usa gradientes: #667eea (azul) → #764ba2 (morado)
- Elemento central: Escudo blanco o "ANEXUS" blanco
- Márgenes: Deja espacio de 10% alrededor
- Simplicidad: Debe seguir siendo reconocible a 16×16px

---

## Verificación Final

Antes de continuar:

```
Anexus/
├── icons/
│   ├── icon-16.png     ↵ (16×16, ~1KB)
│   ├── icon-32.png     ↵ (32×32, ~2KB)
│   ├── icon-48.png     ↵ (48×48, ~3KB)
│   └── icon-128.png    ↵ (128×128, ~5KB)
├── manifest.json
├── background.js
... (otros archivos)
```

Si tienes los 4 archivos PNG aquí, ¡estás listo!

---

## Si Necesitas Ayuda Rápida

**Opción 5: Descarga plantillas**
- Busca en Google: "nexus ad blocker logo template"
- O usa este patrón simple:
  - Fondo: Gradiente morado (#667eea a #764ba2)
  - Icono: Un escudo blanco de 80% del tamaño
  - Transparencia: 5-10% margen

---

## Próximo Paso

Una vez creados los 4 iconos PNG:

1. ✅ Cópialos a esta carpeta `icons/`
2. ✅ Ve al archivo START_HERE.md
3. ✅ Sigue instrucciones para instalar en Chrome
4. ✅ ¡Comienza a probar!

---

**¿Dudas?** Lee README.md o contacta dev@anexus-blocker.ejemplo.com

**Nota:** Los iconos son lo único que falta. Todo el código ya está listo.
