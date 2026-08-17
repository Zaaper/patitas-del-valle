# Patitas del Valle — Veterinaria Móvil

Primera versión pública del sitio de Patitas del Valle. Es una página estática construida con Astro, TypeScript y CSS por componentes, preparada para publicarse en Cloudflare Pages.

## Requisitos

- Node.js 22.12 o superior.
- pnpm 11 o superior.

## Ejecutar localmente

```bash
pnpm install
pnpm dev
```

Astro mostrará la dirección local en la terminal, normalmente `http://localhost:4321`.

## Validar y compilar

```bash
pnpm build
pnpm preview
```

`pnpm build` ejecuta primero la comprobación de Astro y TypeScript. La versión estática queda en `dist/`.

## Datos de contacto

Los datos públicos reales de contacto ya están configurados en `src/data/site.ts`:

- WhatsApp técnico: `56940153459`.
- Teléfono para enlaces: `+56940153459`.
- Formato visible: `+56 9 4015 3459`.

En ese mismo archivo se pueden modificar la zona de cobertura, horarios, navegación, servicios, preguntas frecuentes y mensaje prellenado de WhatsApp. Los formatos técnico y visible se mantienen separados para generar enlaces válidos sin sacrificar legibilidad.

No agregues información clínica, procedimientos, certificaciones ni datos de contacto que no hayan sido confirmados por el equipo.

## Estructura principal

```text
public/
  assets/brand/final/svg/   Logos oficiales y variante clara del pie
  favicon.svg               Copia exacta del isotipo
  og.jpg                    Tarjeta social optimizada (1200 × 630)
src/
  assets/images/             Ilustraciones optimizadas por Astro
  components/               Secciones y componentes reutilizables
  data/site.ts              Configuración central del contenido
  layouts/BaseLayout.astro  Metadatos, SEO y datos estructurados
  pages/index.astro         Página de inicio
  styles/global.css         Tokens y estilos responsive
screenshots/                Capturas de validación visual
```

## Logos y marca

Los SVG aprobados de `public/assets/brand/final/svg/` no se deben editar, recolorear, deformar ni reemplazar. `patitas-del-valle-horizontal-claro.svg` es una variante independiente para el pie de página: conserva la geometría original y convierte únicamente sus rellenos visibles a blanco cálido `#FFFDF9`. Los colores de interfaz están definidos como variables al inicio de `src/styles/global.css`.

## Publicar en Cloudflare Pages

1. Crea un proyecto de Cloudflare Pages conectado al repositorio.
2. Selecciona el preset **Astro**.
3. Usa `pnpm build` como comando de compilación.
4. Usa `dist` como directorio de salida.
5. Configura una versión de Node compatible (`22.12` o superior).
6. Publica el proyecto.

El sitio usa salida estática y no requiere adaptador, base de datos, funciones, servicios pagados ni variables secretas.

Cuando exista un dominio definitivo, conviene añadirlo como propiedad `site` en `astro.config.mjs` para que Astro pueda generar URLs canónicas absolutas.

## Accesibilidad y rendimiento

- Navegación semántica y mediante teclado.
- Menú móvil con cierre por `Escape` y devolución de foco.
- Indicadores de foco visibles.
- Respeto por `prefers-reduced-motion`.
- Sin fuentes externas ni scripts de terceros.
- Ilustraciones de interfaz hechas con CSS y SVG livianos.
- Aviso explícito de que la información no sustituye una evaluación veterinaria.

## Fotografías reales pendientes

La versión actual no incorpora fotografías clínicas ni material descargado de internet. Cuando el equipo entregue imágenes originales y autorizadas, se contemplan estas ubicaciones y criterios:

1. Una fotografía principal de una atención real a un perro reemplazará la tarjeta ilustrada de la sección “Sobre nosotros”.
2. Si existen fotografías adicionales, se podrá crear una galería pequeña entre “Sobre nosotros” y “Preguntas frecuentes”.
3. La galería tendrá un máximo inicial de tres fotografías.
4. Si solo existen fotografías de perros, se mostrará inicialmente una sola para evitar que el sitio parezca dedicado exclusivamente a esa especie.
5. Las imágenes no deben mostrar datos clínicos, direcciones, patentes ni personas identificables sin autorización.
6. Se deben eliminar los metadatos EXIF antes de publicarlas.
7. No se deben inventar testimonios, nombres de animales, diagnósticos ni resultados clínicos.

## Alcance de esta versión

Esta versión no incluye acceso privado funcional, inventario, login, base de datos, formularios clínicos ni diagnósticos en línea. El enlace “Acceso privado” queda marcado como futuro.
