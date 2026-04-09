# ✅ CHECKLIST PRE-LAUNCH

## By Paloma Castro Landing Page

---

## 📋 CONFIGURACIÓN INICIAL

### Información de Contacto

- [ ] Actualizar número de WhatsApp en `index.html`
  - Buscar: `56912345678`
  - Reemplazar por: `TU_NUMERO_REAL` (formato: código país + número)
  - Verificar que hay **10 instancias** cambiadas

- [ ] Actualizar usuario de Instagram
  - Buscar: `@bypalomacastro`
  - Reemplazar por: tu username real
  - Verificar enlace: `https://instagram.com/TU_USUARIO`

- [ ] Agregar dirección exacta
  - Editar sección "Ubicación" en `index.html`
  - Línea ~450 aproximadamente

---

## 🖼️ OPTIMIZACIÓN DE IMÁGENES

- [ ] Revisar calidad de las imágenes actuales
  - ¿Están en buena resolución?
  - ¿Son las mejores fotos de tus trabajos?

- [ ] Optimizar imágenes (OPCIÓN A - Automática)

  ```powershell
  npm install
  npm run optimize
  ```

  - [ ] Revisar carpeta `imgs/optimized/`
  - [ ] Mover archivos optimizados a `imgs/`
  - [ ] Eliminar originales pesados

- [ ] Optimizar imágenes (OPCIÓN B - Manual)
  - [ ] Ir a https://squoosh.app
  - [ ] Subir cada imagen
  - [ ] Exportar como WebP (calidad 85%)
  - [ ] Guardar en `imgs/`

- [ ] Verificar nombres de archivos
  ```
  ✓ logo.jpeg (o logo.webp)
  ✓ Paloma.jpeg
  ✓ servicio1.jpeg
  ✓ servicio2.jpeg
  ✓ servicio3.jpeg
  ✓ servicio4.jpeg
  ✓ servicio5.jpeg
  ✓ detalles servicios.jpeg
  ```

---

## 🗺️ GOOGLE MAPS

- [ ] Ir a Google Maps
- [ ] Buscar tu dirección exacta
- [ ] Click "Compartir" → "Insertar un mapa"
- [ ] Copiar código iframe
- [ ] Pegar en `index.html` (línea ~470)
  - Reemplazar `<div class="map-placeholder">`

---

## 📝 CONTENIDO

- [ ] Revisar precios de servicios (líneas 200-320)
  - [ ] Lifting Coreano: $30.000 ✓
  - [ ] Lifting Nutritivo: $25.000 ✓
  - [ ] Lifting Correctivo: $25.000 ✓
  - [ ] Pack cejas: Consultar ✓

- [ ] Revisar testimonios (líneas 350-380)
  - [ ] ¿Son testimonios reales?
  - [ ] ¿Quieres agregar más?

- [ ] Verificar FAQ (líneas 400-440)
  - [ ] ¿Las respuestas son correctas?
  - [ ] ¿Falta alguna pregunta importante?

- [ ] Revisar horarios (línea ~460)
  - [ ] Lunes a Viernes: 10:00 - 19:00 ✓
  - [ ] Sábado: 10:00 - 14:00 ✓
  - ¿Son correctos?

---

## 🎨 PERSONALIZACIÓN (OPCIONAL)

- [ ] Cambiar colores si es necesario
  - Editar `styles.css` líneas 8-15
  - Variables CSS: `--color-accent`, etc.

- [ ] Agregar video en hero (opcional)
  - Ver instrucciones en README.md
  - Peso máximo: 2-3MB
  - Duración: 5-15 segundos

---

## 🧪 TEST EN LOCAL

- [ ] Abrir `index.html` en Chrome
- [ ] Probar en modo móvil (F12 → Toggle device toolbar)
- [ ] Verificar que todo se ve bien
- [ ] Click en todos los CTAs de WhatsApp
  - ¿Abren WhatsApp correctamente?
  - ¿El mensaje prellenado es correcto?

- [ ] Probar carrusel de testimonios
  - ¿Cambia automáticamente?
  - ¿Los dots funcionan?

- [ ] Probar acordeón FAQ
  - ¿Se abren/cierran las preguntas?

- [ ] Scroll por toda la página
  - ¿Las animaciones funcionan?
  - ¿Las imágenes cargan correctamente?

---

## 🚀 DEPLOYMENT

### Opción 1: Netlify (Recomendado)

- [ ] Crear cuenta en https://app.netlify.com
- [ ] Click "Add new site" → "Deploy manually"
- [ ] Arrastrar toda la carpeta del proyecto
- [ ] Esperar deploy (30 seg aprox)
- [ ] ✅ Sitio live!

- [ ] Copiar URL temporal (ej: `random-name.netlify.app`)
- [ ] Configurar dominio custom (opcional)

### Opción 2: Vercel

- [ ] Ir a https://vercel.com
- [ ] Crear cuenta
- [ ] New Project → Upload
- [ ] Deploy

### Opción 3: GitHub Pages

- [ ] Crear repo en GitHub
- [ ] Subir archivos
- [ ] Settings → Pages → Enable

---

## 📊 PERFORMANCE TEST

- [ ] Ir a https://pagespeed.web.dev
- [ ] Ingresar URL de tu sitio deployado
- [ ] Verificar score:
  - **Mobile:** \_\_\_/100 (meta: 90+)
  - **Desktop:** \_\_\_/100 (meta: 95+)

- [ ] Si score < 90:
  - [ ] Revisar que imágenes estén optimizadas
  - [ ] Verificar que no hay archivos muy pesados
  - [ ] Consultar README.md sección "Performance"

---

## 📱 TEST EN DISPOSITIVOS REALES

- [ ] Abrir en tu celular
- [ ] Compartir link con 2-3 personas
- [ ] Verificar que se ve bien en:
  - [ ] iPhone
  - [ ] Android
  - [ ] Tablets
  - [ ] Desktop

- [ ] Test de WhatsApp
  - [ ] Click en CTA desde mobile
  - [ ] ¿Abre WhatsApp correctamente?
  - [ ] ¿El mensaje prellenado aparece?

---

## 🔍 SEO BÁSICO

- [ ] Verificar título de página (línea ~32)
  - Actual: "By Paloma Castro - Lifting de Pestañas en Temuco"
  - ¿Está correcto?

- [ ] Verificar meta description (línea 6)
  - ¿Describe bien tu servicio?

- [ ] Registrar en Google Search Console
  - https://search.google.com/search-console
  - Agregar tu dominio
  - Enviar sitemap

- [ ] Registrar Google My Business
  - https://business.google.com
  - Crear perfil de negocio
  - Agregar link a tu landing

---

## 📲 PROMOCIÓN INICIAL

- [ ] Crear post de Instagram con link en bio
- [ ] Actualizar link en bio de Instagram
- [ ] Compartir en stories
- [ ] Enviar link a clientas actuales
- [ ] Agregar link a tarjetas de presentación

---

## 🔐 SEGURIDAD

- [ ] Verificar que HTTPS está activo
  - URL debe empezar con `https://`
  - Netlify/Vercel lo hacen automático

- [ ] No compartir números de teléfono no públicos
- [ ] Revisar que no hay información sensible en el código

---

## 📈 ANALYTICS (OPCIONAL - FASE 2)

- [ ] Crear cuenta Google Analytics 4
- [ ] Agregar código de tracking
- [ ] Configurar eventos de conversión
- [ ] Medir clicks en CTAs

---

## ✅ LAUNCH FINAL

- [ ] Todos los items anteriores completados
- [ ] Sitio testeado en múltiples dispositivos
- [ ] WhatsApp funcionando correctamente
- [ ] Imágenes optimizadas y cargando rápido
- [ ] Contenido revisado sin errores

### 🎉 LISTO PARA PUBLICAR

- [ ] Compartir URL final con clientas
- [ ] Actualizar redes sociales
- [ ] Monitorear primeros mensajes de WhatsApp
- [ ] Celebrar 🥳

---

**Fecha de lanzamiento planeada:** \_**\_ / \_\_** / \_\_\_\_

**Notas adicionales:**

---

---

---
