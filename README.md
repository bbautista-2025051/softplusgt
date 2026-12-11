# SoftPlus GT — Rediseño Integral Web v2.0

Rediseño completo de interfaz (UI), experiencia de usuario (UX), sistema de diseño, animaciones y arquitectura frontend para **Software Plus (`https://softplusgt.com`)**, desarrollado con **Astro 5 + TypeScript estricto** y tipografías variables auto-alojadas.

---

## 1. Propósito del Proyecto

Reinventar la presencia digital de **SoftPlus GT** conservando el 100% de su identidad corporativa, su narrativa aeroespacial (*"Del suelo a la órbita"*), su copiloto **Nimbo+** (quetzal de la nube) y toda su información institucional, comercial y legal verificada, elevando la calidad visual, la accesibilidad (WCAG AA/AAA) y el rendimiento Core Web Vitals al estándar de plataformas modernas de ingeniería.

---

## 2. Arquitectura y Estructura de Carpetas

```text
softplusgt-web/
├── public/
│   ├── favicon.svg              # Isototipo vectorial SoftPlus GT
│   ├── og-softplus.svg          # Imagen Open Graph de alta resolución (1200x630)
│   └── robots.txt               # Directivas de rastreo y referencia a sitemap-index.xml
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro       # Cabecera fija con Mega-Menú animado y cajón móvil opaco
│   │   │   ├── Footer.astro       # Pie corporativo con estado GMT-6 y resguardo anti-colisión
│   │   │   ├── CommandModal.astro # Buscador instantáneo (Ctrl+K) de servicios, stack y FAQs
│   │   │   └── NimboDock.astro    # Copiloto contextual colapsable con contraste WCAG AAA
│   │   ├── sections/
│   │   │   ├── HeroFlightDeck.astro    # Cabina interactiva en 3 altitudes + telemetría orbital
│   │   │   ├── OperationalBrakes.astro # Diagnóstico simétrico de 3 frenos → solución técnica
│   │   │   ├── ServicesExplorer.astro  # Explorador interactivo de las 6 corrientes y KPIs
│   │   │   └── CtaOrbitBanner.astro    # Llamado a la acción reutilizable con canales directos
│   │   └── ui/
│   │       ├── BrandLogo.astro         # Logotipo vectorial oficial SoftPlus GT
│   │       ├── Breadcrumb.astro        # Migas de pan semánticas + Schema BreadcrumbList
│   │       ├── FaqAccordion.astro      # Acordeón accesible unificado + Schema FAQPage
│   │       ├── MetricCounter.astro     # Contadores animados con concordancia gramatical
│   │       ├── NimboIllustration.astro # Ilustraciones vectoriales exclusivas (6 poses de Nimbo+)
│   │       └── ServiceIcon.astro       # Sistema de iconografía técnica consistente
│   ├── data/
│   │   ├── site.ts              # Configuración corporativa, métricas, proceso, valores y sectores
│   │   ├── services.ts          # Las 6 corrientes tecnológicas, módulos, plan de vuelo, KPIs y FAQs
│   │   ├── technologies.ts      # Stack en 4 capas (+50 tecnologías) y socios tecnológicos
│   │   ├── equipment.ts         # 4 categorías de hardware empresarial y garantías de entrega
│   │   ├── faqs.ts              # Preguntas frecuentes generales e índice de búsqueda
│   │   └── nimbo.ts             # Historia, anatomía, 6 estados operativos y guías por ruta
│   ├── layouts/
│   │   └── BaseLayout.astro     # Metadatos SEO, Open Graph, JSON-LD, View Transitions y fuentes
│   ├── pages/
│   │   ├── index.astro          # Portada principal (/)
│   │   ├── servicios/
│   │   │   ├── index.astro      # Catálogo general (/servicios)
│   │   │   └── [slug].astro     # 6 páginas individuales de servicio (/servicios/<slug>)
│   │   ├── tecnologias.astro    # Explorador filtrable de stack (/tecnologias)
│   │   ├── equipos.astro        # Equipamiento empresarial (/equipos)
│   │   ├── nosotros.astro       # Identidad, misión, valores y sectores (/nosotros)
│   │   ├── nimbo.astro          # Simulador interactivo de 6 estados de Nimbo+ (/nimbo)
│   │   ├── contacto.astro       # Canales directos y formulario inteligente (/contacto)
│   │   ├── privacidad.astro     # Política de privacidad (/privacidad)
│   │   ├── terminos.astro       # Términos de uso (/terminos)
│   │   └── 404.astro            # Página 404 personalizada de recuperación
│   ├── scripts/
│   │   └── ui-controller.ts     # Controlador ligero (<2 KB gzip) de animaciones y accesibilidad
│   ├── services/
│   │   └── contactService.ts    # Validación, honeypot, adaptador API y despacho directo
│   └── styles/
│       ├── tokens.css           # Variables de diseño (colores, tipografía, radios, sombras, curvas)
│       ├── global.css           # Estilos base, accesibilidad de teclado y primitivas UI
│       └── animations.css       # Animaciones fluidas y soporte estricto a prefers-reduced-motion
├── .env.example                 # Variables de entorno para integración con API privada
├── astro.config.mjs             # Configuración Astro 5 + generación automática de Sitemap
├── package.json                 # Scripts y dependencias mínimas optimizadas
└── tsconfig.json                # Configuración estricta de TypeScript
```

---

## 3. Instalación y Ejecución

### Requisitos previos
- **Node.js** `>= 18.20` (probado en Node.js `v24.18.0`)
- **npm** `>= 9`

### Comandos

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo (http://localhost:4321)
npm run dev

# 3. Verificar tipos TypeScript/Astro y generar compilación estática de producción (dist/)
npm run build

# 4. Previsualizar la compilación de producción localmente
npm run preview
```

---

## 4. Comparación: Sitio Original vs. Nueva Versión v2.0

| Dimensión | Sitio Original (`softplusgt.com`) | Nueva Versión Rediseñada (`v2.0`) |
| :--- | :--- | :--- |
| **Hero & Carga Inicial** | Descarga 120 fotogramas `.webp` y videos `.mp4` (con errores `ERR_ABORTED`); en pantallas `<=760px` de alto el indicador de scroll tapa los CTAs. | **Hero Flight Deck interactivo** con selector de 3 altitudes, radar orbital vectorial y telemetría en vivo: **0 descargas pesadas** y cero superposición en cualquier resolución. |
| **Navegación Superior** | Barra plana sin submenús ni buscador (3 clics para ir a un servicio específico). | **Mega-Menú animado** con acceso en 1 clic a las 6 corrientes + **Buscador rápido (`Ctrl+K`)** que indexa servicios, stack, hardware y 24 FAQs. |
| **Menú Móvil** | Cajón al 96% de opacidad que deja traslucir el texto inferior y oculta el botón `X` de cierre. | **Cajón móvil 100% opaco** con botón `Cerrar (X)` de alto contraste, buscador integrado, chips directos a servicios y bloqueo limpio de scroll. |
| **Copiloto Nimbo+** | Globo oscuro con texto gris casi ilegible que tapa FAQs, el `<textarea>` de contacto y el enlace `Términos` del footer. | **Nimbo+ Copilot Dock colapsable** con contraste **WCAG AAA (>11:1)**, oculto automáticamente sobre formularios/móvil hasta que el usuario lo invoca, más simulador interactivo de sus 6 poses en `/nimbo`. |
| **Sección Frenos y Métricas** | Grilla de 2 columnas con 3 tarjetas (tarjeta huérfana) y contador que muestra `"1 años"`. | **Matriz simétrica de 3 columnas** con diagnóstico *Freno → Solución SoftPlus* y contadores `tabular-nums` con concordancia singular/plural exacta. |
| **Formulario `/contacto`** | Validación nativa que enfoca el campo debajo del header fijo (`z-index: 50`), recortando el mensaje de error. | `scroll-margin-top: 120px`, validación accesible en español (`aria-invalid`, `role="alert"`), preselección `?servicio=<slug>`, honeypot anti-spam y servicio desacoplado transparente. |
| **Acordeones FAQ** | Implementación mixta (`<button>` sin `aria-expanded` en Home vs. `<details>` en internas). | Componente unificado `<details>` accesible con microinteracción de rotación e inyección automática de `FAQPage` JSON-LD. |
| **Stack `/tecnologias`** | Lista estática por bloques. | **Explorador interactivo** con filtrado instantáneo por capa (`01`–`04`) y búsqueda en tiempo real por tecnología o rol. |

---

## 5. Resultados Reales de Pruebas y Lighthouse

### 5.1 Compilación e Integridad Estática
- **TypeScript & Astro Check (`astro check`)**: `0 errors, 0 warnings, 0 hints` sobre 36 archivos fuente.
- **Rutas generadas (`astro build`)**: **16 páginas HTML estáticas** (`/`, `/servicios`, las 6 rutas `/servicios/<slug>`, `/tecnologias`, `/equipos`, `/nosotros`, `/nimbo`, `/contacto`, `/privacidad`, `/terminos` y `/404.html`) + `sitemap-index.xml` / `sitemap-0.xml` + `robots.txt`.
- **Peso total de JavaScript propio en cliente**: `1.86 kB` gzipped (controlador global UI) + `2.12 kB` gzipped (validador y servicio de formulario en `/contacto`).

### 5.2 Puntuaciones Verificadas en Google Lighthouse (Chrome Headless sobre build de producción)

| Página / Perfil | Rendimiento | Accesibilidad | Buenas Prácticas | SEO | LCP | CLS |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Home `/` (Desktop)** | **100** | **100** | **100** | **100** | `0.3 s` | `0.024` |
| **Home `/` (Mobile)** | **94** | **100** | **100** | **100** | `1.0 s` | `0.061` |
| **Servicio `/servicios/nube` (Mobile)** | **100** | **100** | **100** | **100** | `1.0 s` | `0.001` |
| **Contacto `/contacto?servicio=nube` (Mobile)** | **100** | **100** | **100** | **100** | `0.9 s` | `0.008` |

---

## 6. Limitaciones Identificadas e Integraciones Pendientes

1. **Endpoint privado de recepción de formularios (`/api/contact`)**:
   - En el sitio original, `robots.txt` declara `Disallow: /api/` y el formulario gestiona el envío mediante JavaScript hacia un servicio privado al cual no se tiene acceso público ni credenciales.
   - **Solución implementada**: Se preparó el servicio desacoplado [`src/services/contactService.ts`](./src/services/contactService.ts) listo para enviar `POST` JSON al configurar `PUBLIC_CONTACT_API_URL` en `.env`. Mientras no exista backend conectado, **no simula un envío falso**: valida todos los campos, informa con transparencia al usuario y genera botones de despacho en 1 clic hacia el WhatsApp oficial (`+502 3011 5830`) y `mailto:ventas@softplusgt.com` con el resumen completo ya estructurado.
2. **Secciones autenticadas y portales privados**:
   - Tras auditar las 15 rutas públicas del sitemap, no existen portales de clientes, ERP o facturación públicos en `softplusgt.com`.
3. **Nombres de clientes y precios fijos**:
   - Respetando estrictamente la política publicada en `/nosotros` (*confidencialidad de clientes*) y el modelo comercial por cotización escrita, no se inventaron logotipos de clientes, testimonios ficticios ni tablas de tarifas inexistentes.
