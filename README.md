# yellow-flower 🌻

Un sitio web romántico y minimalista creado con amor, presentando un campo de flores amarillas en 3D.

## Características

- 🌼 Campo de flores 3D interactivo con react-three-fiber
- 🎨 Diseño pastel con gradientes suaves
- ✨ Animaciones fluidas con Framer Motion
- 📱 Totalmente responsive
- ♿ Accesible con soporte para reducción de movimiento
- 🎯 Optimizado para rendimiento máximo

## Tecnologías

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **3D**: react-three-fiber + drei
- **Animaciones**: Framer Motion
- **UI**: shadcn/ui
- **Fuentes**: Inter (texto) + Playfair Display (títulos)

## Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura del Proyecto

```
├── app/
│   ├── layout.tsx          # Layout principal con fuentes
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales
├── components/
│   ├── Navigation.tsx      # Barra de navegación
│   ├── Hero.tsx            # Sección hero
│   ├── FlowerField3D.tsx   # Campo de flores 3D optimizado
│   ├── MessageSection.tsx  # Mensaje para Cherry
│   ├── BackgroundBlobs.tsx # Efectos de fondo
│   ├── SmoothScroll.tsx    # Scroll suave con Lenis
│   ├── ReduceMotionToggle.tsx # Toggle de animaciones
│   └── Footer.tsx          # Pie de página
└── hooks/
    └── useIsLowPower.ts    # Hook para detectar dispositivos de bajo rendimiento
```

## Optimizaciones de Rendimiento

- ✅ Carga dinámica del canvas 3D (sin SSR)
- ✅ Número optimizado de flores: 80 en móviles, 200 en escritorio
- ✅ Renderizado bajo demanda con `frameloop="demand"`
- ✅ Flores 3D mejoradas con 12 pétalos realistas
- ✅ Iluminación optimizada con sombras de alta calidad
- ✅ Event listeners pasivos para mejor scroll
- ✅ Fuentes con display: swap
- ✅ Soporte para prefers-reduced-motion
- ✅ Toggle manual para reducir animaciones
- ✅ Parallax suave con easing optimizado

## Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio de GitHub a Vercel
2. Vercel detectará automáticamente Next.js y configurará el build

```bash
# O usando Vercel CLI
npm install -g vercel
vercel
```

### Otros Proveedores

```bash
# Build de producción
npm run build

# Iniciar servidor de producción
npm start
```

## Licencia

Hecho con 💛 para Cherry

---

**Nota**: Este es un proyecto de amor y arte digital. Disfrútalo y compártelo con quien más quieras. 🌻
