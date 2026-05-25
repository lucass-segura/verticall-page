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

## SEO incluido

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

Actualmente funciona como widget visual local:

- abre/cierra el panel
- muestra mensajes iniciales
- permite escribir mensajes del usuario
- mantiene scroll al ultimo mensaje
- cierra al hacer click fuera del chat

### Donde modificar textos iniciales

Editar `initialMessages`:

```ts
const initialMessages: ChatMessage[] = [
  {
    id: 1,
    author: 'assistant',
    text: '¡Hola! Soy Verticall S.A. ¿En qué puedo ayudarte hoy?',
    time: '10:30',
  },
];
```

### Como conectarlo a un agente de IA

No se deben poner claves de OpenAI, Supabase, n8n, Make, LangChain u otro proveedor directamente en este componente, porque el codigo del frontend llega al navegador. La integracion correcta es:

1. Crear un endpoint backend, por ejemplo `/api/chat`.
2. El widget envia el mensaje del usuario a ese endpoint.
3. El backend llama al agente de IA con las claves privadas.
4. El backend responde con el texto del asistente.
5. El widget agrega esa respuesta al estado `messages`.

Ejemplo de cambio dentro de `sendMessage`:

```ts
async function sendMessage(event?: React.FormEvent<HTMLFormElement>) {
  event?.preventDefault();
  const text = draft.trim();
  if (!text) return;

  const now = new Intl.DateTimeFormat('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());

  const userMessage = {
    id: Date.now(),
    author: 'user' as const,
    text,
    time: now,
  };

  setMessages((current) => [...current, userMessage]);
  setDraft('');

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: text,
      history: messages,
    }),
  });

  const data = await response.json();

  setMessages((current) => [
    ...current,
    {
      id: Date.now() + 1,
      author: 'assistant',
      text: data.reply,
      time: new Intl.DateTimeFormat('es-AR', {
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date()),
    },
  ]);
}
```

### Contrato recomendado para `/api/chat`

Request:

```json
{
  "message": "Hola, quiero una demo",
  "history": []
}
```

Response:

```json
{
  "reply": "¡Hola! Te puedo ayudar a elegir una solución de Verticall. ¿Buscás CRM, turnos, cotizador o atención omnicanal?"
}
```

### Estados recomendados para produccion

Antes de usarlo con un agente real conviene agregar:

- estado `isLoading`
- burbuja "escribiendo..."
- manejo de errores
- limite de longitud de mensaje
- rate limiting en backend
- sanitizacion/validacion del input
- persistencia opcional de conversacion
- derivacion a WhatsApp o formulario cuando el lead sea comercial

## Despliegue

El proyecto genera un sitio estatico. Cualquier hosting compatible con Astro static output puede servir el contenido de `dist/`.

