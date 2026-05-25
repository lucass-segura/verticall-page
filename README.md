# Verticall Customer Solutions

Landing institucional de Verticall S.A., desarrollada con Astro, React y Tailwind CSS. El sitio presenta productos propios, servicios tecnologicos, clientes, contacto comercial y un widget de chat flotante.

## Stack

- Astro 6
- React 19
- Tailwind CSS 4
- TypeScript
- lucide-react para iconos

## Estructura principal

```text
src/
  pages/
    index.astro                 # Pagina principal
  components/ui/
    ai-chat-widget.tsx          # Widget de chat flotante
    ethereal-beams-hero.tsx     # Hero principal
    header-2.tsx                # Header y navegacion
  styles/
    global.css                  # Estilos globales y animaciones
public/
  assets/                       # Imagenes publicas
  robots.txt                    # Reglas para crawlers
  llms.txt                      # Resumen del sitio para asistentes IA
```

## Comandos

```sh
pnpm install
pnpm dev
pnpm build
pnpm preview
```

- `pnpm dev`: levanta el entorno local.
- `pnpm build`: genera el sitio estatico en `dist/`.
- `pnpm preview`: previsualiza el build de produccion.

## SEO

La pagina principal incluye:

- `title` y `meta description`
- `canonical`
- Open Graph
- Twitter Card
- JSON-LD tipo `ProfessionalService`
- `robots.txt`
- `llms.txt`
- `alt` descriptivo en imagenes renderizadas

La URL canonica configurada es:

```text
https://www.verticall.com.ar/
```

Si el dominio final cambia, actualizar `siteUrl` en `src/pages/index.astro` y las URLs de `public/llms.txt`.

## Widget de chat

El componente esta en:

```text
src/components/ui/ai-chat-widget.tsx
```

Actualmente funciona como widget visual local, se debe conectar luego al agente.

- abre/cierra el panel
- muestra mensajes iniciales
- permite escribir mensajes del usuario
- mantiene scroll al ultimo mensaje
- cierra al hacer click fuera del chat

## Despliegue

El proyecto genera un sitio estatico. Cualquier hosting compatible con Astro static output puede servir el contenido de `dist/`.

