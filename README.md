# Mi Destino Viajes — Planner de Contenidos

Calendario editorial mensual con calendario, reels, pilares y campañas pagas. Pensado como herramienta de trabajo diaria y para compartir con la dirección de la empresa.

## 🚀 Cómo subirlo a Netlify (1 minuto)

**Opción A — Drag & drop (la más rápida):**

1. Entrá a [app.netlify.com/drop](https://app.netlify.com/drop)
2. Arrastrá la carpeta completa `mi-destino-planner/` al recuadro
3. Listo. Netlify te asigna una URL del tipo `https://nombre-aleatorio.netlify.app`
4. Si querés un dominio personalizado, lo configurás desde el panel de Netlify

**Opción B — Vercel:**

1. Entrá a [vercel.com](https://vercel.com) y creá una cuenta gratuita
2. Click en "Add New" → "Project"
3. Subí la carpeta o conectá un repositorio de GitHub con los archivos
4. Deploy. Listo.

**Opción C — Subir a un dominio propio:**

Subí los archivos `index.html`, `styles.css`, `data.js`, `app.js` y `MiDestinoLogo.png` por FTP a la raíz de tu dominio. Funciona sin backend porque es 100% estático.

---

## ✏️ Cómo editar el contenido

Hay **dos formas** de editar:

### 1️⃣ Edición inline desde el navegador (la más práctica)

Una vez abierto el planner:

- **Click en cualquier post** → se expande y muestra todo el detalle (copy, hook, slides, guion del reel, etc.)
- **Click en cualquier texto** → se vuelve editable
- Los cambios se guardan automáticamente en el `localStorage` de tu navegador

> ⚠️ Importante: los cambios guardados en localStorage **solo están en tu navegador y tu computadora**. Si abrís el sitio desde otra compu, no vas a ver tus cambios. Para compartir con el equipo, usá el botón "Descargar JSON" y mandalo, o subí el sitio modificado a Netlify de nuevo.

### 2️⃣ Edición directa del archivo `data.js`

Si querés cambiar el contenido base que ve cualquier persona que entra al sitio, editá `data.js` con cualquier editor de texto. Es la fuente de verdad.

La estructura está comentada arriba del archivo, pero a grandes rasgos:

```javascript
const DATA_DEFAULT = {
  meta: { ... },
  pilares: [ ... ],
  posts: [
    {
      id: "p1",
      fecha: "2026-06-02",
      dia: "Lun 2/6",
      formato: "REEL",
      pilar: "destinos",
      titulo: "...",
      hook: "...",
      copy: "...",
      reel: { vozEnOff, broll, textoPantalla, ... }
    },
    ...
  ],
  campanasAds: [ ... ]
};
```

Después de editar `data.js`, volvé a subir el sitio a Netlify (drag & drop arriba) o usá `git push` si lo estás versionando.

---

## 💾 Backup y compartir

- **Exportar JSON** (Configuración → Descargar JSON): genera un archivo con todo el contenido actual. Útil para hacer backup antes de cambios grandes o para mandárselo al equipo.
- **Importar JSON**: pegás un JSON exportado previamente y reemplaza todo el contenido. Útil cuando un compañero te manda su versión y querés cargarla.
- **Restaurar defaults**: vuelve al contenido base de `data.js`. Esto borra los cambios locales.

---

## 📋 Estructura de los archivos

```
mi-destino-planner/
├── index.html       ← Página principal
├── styles.css       ← Estilos (paleta de marca)
├── data.js          ← Contenido editorial (lo que más vas a editar)
├── app.js           ← Lógica del planner
├── MiDestinoLogo.png ← Logo (reemplazable)
└── README.md        ← Este archivo
```

---

## 🎨 Cambios visuales

El branding está centralizado en `styles.css` arriba del todo, en las variables CSS:

```css
:root {
  --brand-orange: #FF6B00;
  --brand-teal: #00A99D;
  ...
}
```

Si querés ajustar los colores, modificá estas variables y el resto del sitio se adapta.

---

## ❓ Preguntas frecuentes

**¿Pierde los cambios si cierro el navegador?**
No. Quedan guardados en `localStorage` y se mantienen entre sesiones en la misma computadora y navegador.

**¿Puedo verlo desde el celular?**
Sí, es responsive. Los cambios se guardan por dispositivo (no se sincronizan entre celular y compu sin importar/exportar).

**¿Puedo compartir el link con la dirección de la empresa?**
Sí, una vez deployado a Netlify, mandá la URL. Van a ver el contenido base (lo que está en `data.js`). Si querés que vean tus ediciones, exportá el JSON y subilo a `data.js`, o pasales el JSON exportado para que lo importen ellos.

**¿Funciona offline?**
Sí, una vez cargado el sitio una vez, no necesita internet para editar.

---

Cualquier ajuste extra (más meses, automatizaciones, sincronización en la nube, conexión con Meta Ads, etc.) se puede sumar en una segunda iteración.
