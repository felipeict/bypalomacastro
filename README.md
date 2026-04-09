# 🌸 By Paloma Castro - Landing Page

Landing page premium para servicios de lifting de pestañas en Temuco, Chile.

## 📁 Estructura del Proyecto

```
/
├── index.html          # Página principal (HTML semántico)
├── styles.css          # Estilos completos (mobile-first)
├── script.js           # Interactividad mínima
├── imgs/               # Imágenes del negocio
│   ├── logo.jpeg
│   ├── Paloma.jpeg
│   ├── servicio1-5.jpeg
│   └── detalles servicios.jpeg
└── README.md           # Este archivo
```

## ✅ Completado

- ✅ Diseño premium minimalista
- ✅ Mobile-first responsive
- ✅ Optimización de performance
- ✅ CTAs estratégicos (WhatsApp)
- ✅ Carrusel de testimonios
- ✅ Acordeón FAQ
- ✅ Lazy loading de imágenes
- ✅ Scroll reveal animations
- ✅ SEO básico (schema.org)

## 🚀 Próximos Pasos Críticos

### 1. **Actualizar Número de WhatsApp**

Reemplazar en `index.html` todas las instancias de:

```
56912345678
```

Por el número real (formato: código país + número sin espacios)

**Buscar y reemplazar:** `56912345678` → `TU_NUMERO_REAL`

---

### 2. **Optimizar Imágenes** 🔥 IMPORTANTE

Las imágenes actuales están en formato JPEG. Para máxima velocidad:

#### Opción A: Herramienta Online (Rápido)

1. Ir a https://squoosh.app
2. Subir cada imagen de `imgs/`
3. Configurar:
   - **Formato:** WebP
   - **Calidad:** 80-85%
   - **Resize:** Max 1920px de ancho
4. Descargar y reemplazar

#### Opción B: Automático (Recomendado)

Ejecutar estos comandos en la terminal dentro de la carpeta del proyecto:

```powershell
# Instalar sharp (optimizador de imágenes)
npm init -y
npm install sharp-cli --save-dev

# Optimizar todas las imágenes
npx sharp-cli -i "imgs/*.jpeg" -o "imgs/optimized/" -f webp -q 85

# Luego actualizar las rutas en index.html
```

**Resultado esperado:**

- JPEGs actuales: ~500KB-2MB cada una
- WebP optimizados: ~80KB-200KB cada una
- **Ganancia:** 70-80% menos peso ⚡

---

### 3. **Agregar Google Maps**

En `index.html`, buscar:

```html
<div class="map-placeholder"></div>
```

Reemplazar por un iframe de Google Maps:

1. Ir a Google Maps
2. Buscar tu dirección
3. Click en "Compartir" → "Insertar un mapa"
4. Copiar el iframe
5. Pegarlo reemplazando el div `.map-placeholder`

---

### 4. **Actualizar Links de Instagram**

Buscar en `index.html`:

```
@bypalomacastro
```

Reemplazar por tu usuario real de Instagram.

---

## 🌐 Deployment (Deploy Gratis)

### Opción 1: **Netlify** (Recomendado - Más Fácil)

1. Ir a https://app.netlify.com
2. Crear cuenta (gratis)
3. Drag & drop toda la carpeta del proyecto
4. ✅ **Tu sitio estará live en 30 segundos**
5. Dominio gratis: `random-name.netlify.app`
6. Opción de dominio custom: `bypalomacastro.cl` (pago)

**Ventajas:**

- HTTPS automático
- CDN global (súper rápido)
- Actualizaciones drag & drop
- Sin configuración

---

### Opción 2: **Vercel**

1. Ir a https://vercel.com
2. Crear cuenta
3. "New Project" → "Upload files"
4. Arrastrar carpeta
5. Deploy

---

### Opción 3: **GitHub Pages** (Gratis para siempre)

1. Crear cuenta en GitHub
2. Crear repositorio "bypalomacastro"
3. Subir archivos
4. Settings → Pages → Enable
5. URL: `tuusuario.github.io/bypalomacastro`

---

## 🎨 Personalización Avanzada

### Cambiar Colores

Editar variables en `styles.css` (líneas 8-15):

```css
:root {
  --color-primary: #1a1a1a; /* Negro principal */
  --color-bg: #f5f1ed; /* Beige claro fondo */
  --color-accent: #d4af77; /* Dorado */
  --color-accent-light: #e8d5b7; /* Dorado claro */
}
```

### Agregar Video en Hero

Reemplazar en `index.html` (línea ~85):

```html
<img src="imgs/servicio2.jpeg" alt="..." class="hero-bg" loading="eager" />
```

Por:

```html
<video autoplay muted loop playsinline class="hero-bg">
  <source src="imgs/hero-video.mp4" type="video/mp4" />
  <source src="imgs/hero-video.webm" type="video/webm" />
</video>
```

**Requisitos del video:**

- Duración: 5-15 segundos
- Peso máximo: 2-3MB (comprimir en https://www.freeconvert.com/video-compressor)
- Formato: MP4 (H.264) + WebM (fallback)
- Resolución: 1080p vertical (9:16) o cuadrado

---

## 📊 Testing de Performance

Antes de publicar, verificar velocidad:

1. Ir a https://pagespeed.web.dev
2. Pegar tu URL (después de deploy)
3. **Meta:** Score 90+ en mobile y desktop

### Checklist de Optimización:

- [ ] Imágenes convertidas a WebP
- [ ] Imágenes redimensionadas (max 1920px)
- [ ] Número de WhatsApp actualizado
- [ ] Instagram username actualizado
- [ ] Google Maps agregado
- [ ] Video hero optimizado (opcional)
- [ ] Tested en mobile real
- [ ] Tested en Chrome, Safari, Firefox

---

## 🔧 Mantenimiento

### Cambiar Servicios/Precios

Editar `index.html` en la sección `<!-- SERVICIOS -->` (línea ~200)

### Agregar/Quitar Testimonios

Editar `index.html` en `<!-- TESTIMONIOS -->` (línea ~350)

- Duplicar un `.testimonial-card`
- Agregar un `.dot` correspondiente

### Actualizar Galería

1. Agregar nuevas imágenes en `imgs/`
2. En `index.html` buscar `.gallery-grid`
3. Duplicar un `.gallery-item` y cambiar el `data-src`

---

## 🐛 Troubleshooting

### Las imágenes no cargan:

- Verificar que las rutas sean correctas
- Revisar mayúsculas/minúsculas en nombres de archivo
- Abrir consola del navegador (F12) para ver errores

### El sitio se ve mal en mobile:

- Limpiar caché del navegador
- Verificar que el `<meta name="viewport">` esté en el HTML

### WhatsApp no abre:

- Verificar formato del número: `56912345678` (sin + ni espacios)
- Probar en un dispositivo real (no siempre funciona en desktop)

---

## 📱 Contacto para Soporte

Si necesitas ayuda con:

- Optimización adicional
- Funcionalidades custom
- Integración con sistema de reservas
- Analytics/tracking

Contactar al desarrollador del proyecto.

---

## 📄 Licencia

Diseño y código propietario para **By Paloma Castro**.
Prohibida la reproducción o uso en otros proyectos sin autorización.

---

## 🎯 Próximas Mejoras Sugeridas (Fase 2)

- [ ] Integración con Calendly/Google Calendar para reservas
- [ ] Formulario de contacto con backend
- [ ] Blog/sección de tips de cuidado
- [ ] Sistema de cupones/descuentos
- [ ] Galería antes/después interactiva
- [ ] Chatbot automatizado
- [ ] Analytics (Google Analytics 4)
- [ ] Pixel de Facebook para retargeting

---

**¡Tu landing page está lista para convertir visitas en clientas! 💫**
