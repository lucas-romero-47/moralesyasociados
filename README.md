# Morales & Asociados — Sitio Web

Sitio web institucional del Estudio Contable Morales & Asociados, con más de 30 años asesorando PyMEs en el Gran Buenos Aires.

## Stack

- **React 19** + **React Router v7** — SPA con enrutamiento del lado del cliente
- **Vite 8** — bundler y servidor de desarrollo
- **Lucide React** — íconos
- CSS modular por componente (sin framework de estilos)

## Estructura

```
src/
├── components/
│   ├── layout/       # Navbar, Footer, TopBar, WhatsAppButton
│   ├── home/         # Hero, ServicesPreview, VideoCallCTA, AlertBanner
│   ├── about/        # FounderProfile, TeamSection, HistoryTimeline, ValuesSection
│   ├── services/     # ServiceCard
│   ├── contact/      # ContactForm, ContactInfo
│   └── resources/    # AppGallery, UsefulSites, VideoLibrary
└── pages/            # HomePage, AboutPage, ServicesPage, ContactPage, ResourcesPage, ArticlesPage
```

## Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Inicio — hero, preview de servicios, CTA videollamada |
| `/servicios` | Detalle de servicios contables |
| `/trayectoria` | Historia, valores y equipo del estudio |
| `/recursos` | Apps recomendadas, sitios útiles y videoteca |
| `/temas-de-interes` | Artículos de interés impositivo y contable |
| `/contacto` | Formulario y datos de contacto |

## Instalación y uso

```bash
npm install
npm run dev       # servidor en http://localhost:5173
npm run build     # build de producción en dist/
npm run preview   # preview del build
```

## Despliegue

Build estático generado con `npm run build`. Compatible con cualquier hosting estático (Vercel, Netlify, GitHub Pages, etc.).

---

Desarrollado por [Lucas Agustín Romero](https://github.com/lucas-romero-47/mi-portfolio)
