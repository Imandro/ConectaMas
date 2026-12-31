# Modernización de la PWA Conecta+

La PWA será el único producto activo. El objetivo es convertirla en una experiencia web móvil y de escritorio moderna para jóvenes cristianos, con un inicio claro, comunidad útil, progreso motivador y monetización sostenible sin sacrificar confianza.

## En scope

- Rediseñar la experiencia del dashboard para reducir carga visual y mostrar primero el siguiente paso más útil.
- Crear un sistema visual web consistente para navegación, tarjetas, tipografía, estados, accesibilidad y modo oscuro.
- Mejorar los flujos principales: check-in, devocional, Biblia, oración, comunidad, juegos, Llami y Premium.
- Hacer que el contenido y el estado del usuario sigan viniendo del backend, con caché offline donde ya exista soporte.
- Mejorar retención con progreso visible, rachas sanas, recordatorios útiles y recorridos de regreso.
- Incorporar la traducción NTBT de BibliaTodo como segunda versión bíblica, con selector persistente, lectura offline y atribución enlazada según su licencia.
- Crear adquisición orgánica dentro de la PWA: enlaces compartibles, páginas públicas indexables y recorridos de invitación que lleven a una primera acción útil.
- Mejorar monetización con una propuesta Premium clara, anuncios no intrusivos, límites honestos y medición de conversión.
- Verificar rendimiento móvil, PWA instalable, accesibilidad, errores, analítica y regresiones de pagos.

## Resultado que queremos

Al abrir la PWA, una persona debe entender en pocos segundos dónde está, qué puede hacer ahora y por qué volver mañana. La pantalla inicial debe sentirse calmada y personal, mientras que las funciones avanzadas siguen siendo fáciles de encontrar sin competir todas al mismo tiempo.

## Decisiones acordadas

- La prioridad de producto es retención y comunidad; la adquisición de nuevos usuarios será el resultado de compartir contenido y facilitar el primer recorrido.
- El primer recorrido prioriza a jóvenes que ya creen y buscan constancia; la experiencia debe ayudarles a volver a una práctica diaria sin abrumarlos.
- La práctica principal será una ruta combinada de cinco minutos: check-in breve → lectura bíblica o versículo → reflexión/devocional → una acción comunitaria opcional.
- El cierre comunitario será elegible: la persona podrá pedir oración, responder una pregunta o compartir progreso según su estado.
- La Biblia tendrá una segunda versión: NTBT, entregada en `NTBT-json.zip`. La integración debe conservar el texto y referencias, distinguir cualquier estudio propio y mostrar la atribución a BibliaTodo Bible Society enlazada a su página oficial.
- La NTBT puede distribuirse digitalmente, con publicidad o suscripción, según el acuerdo incluido en el paquete. El plan debe conservar los avisos editoriales y no presentar a BibliaTodo como patrocinador de Conecta+.
- Premium será la prioridad de monetización; la ruta espiritual esencial, la Biblia y la comunidad básica permanecen disponibles gratis. Premium debe aportar profundidad, personalización y funciones avanzadas, no bloquear el acceso principal.

## Decisiones propuestas

- Usar divulgación progresiva en Inicio: una acción principal, una recomendación personalizada y accesos secundarios agrupados.
- Mantener las funcionalidades existentes y mejorar su jerarquía antes de añadir nuevas superficies.
- Diseñar primero para móvil y adaptar a escritorio con una estructura de dos columnas cuando haya espacio.
- Mantener APIs, Prisma y autenticación como fuente de verdad; ningún contenido editorial ni métrica de usuario se resolverá con datos ficticios en la interfaz.

## Diseño de la experiencia principal

1. Inicio muestra una sola acción principal basada en el estado real del usuario.
2. La ruta de cinco minutos conserva el punto donde la persona salió y permite continuar sin repetir pasos.
3. La Biblia ofrece selector de traducción, incluida NTBT, con progreso y descarga offline por contenido necesario.
4. La reflexión termina con una invitación comunitaria opcional, como responder una pregunta, pedir oración o compartir un avance.
5. Los elementos secundarios pasan a una bandeja o sección de exploración; no se abren modales automáticamente en cadena.

## Hallazgos de la auditoría

- `app/dashboard/page.tsx` concentra la carga de datos, varios accesos y una cola automática de siete modales.
- Existen fallbacks visibles para racha, nivel y nombre que pueden confundirse con datos reales.
- No hay eventos de producto suficientes para medir activación, retorno D1/D7, finalización de la ruta o conversión Premium.
- El almacenamiento de prompts usa claves globales y puede mezclar estados entre usuarios del mismo dispositivo.
- La Biblia actual pesa aproximadamente 4,3 MB y se carga como un único asset.
- Billing puede estar desactivado mientras la interfaz todavía muestra CTAs de checkout.
- El service worker cachea assets, pero la navegación directa del dashboard offline no está resuelta de forma completa.

## Orden de trabajo propuesto

### P0: confianza y activación

- Simplificar Inicio y reemplazar la cola de modales por tareas contextuales.
- Eliminar fallbacks ficticios y ocultar checkout cuando el proveedor no esté habilitado.
- Instrumentar eventos con consentimiento para la ruta de cinco minutos, comunidad, NTBT, instalación y Premium.
- Resolver estados por usuario, edad mínima, guardianes y contenido sensible.

### P1: Biblia, offline y rendimiento

- Integrar NTBT con atribución, selector, búsqueda, bookmarks y lectura offline.
- Fragmentar la Biblia para cargar solo el libro/capítulo necesario.
- Reducir llamadas iniciales y cargar anuncios, billing y Q&A bajo demanda.
- Mejorar navegación offline, Web Vitals, errores y budgets de bundle.

### P2: comunidad y crecimiento

- Crear invitaciones y enlaces compartibles que lleven a una primera acción útil.
- Añadir retos comunitarios y respuestas vinculadas a la ruta diaria.
- Crear páginas públicas indexables para devocionales, versículos y recursos compartibles.
- Definir una propuesta Premium clara cuando los proveedores estén listos.

## Plan de implementación y verificación

1. **Línea base y contratos**: inventariar rutas, llamadas, estados y eventos; fijar contratos para dashboard, traducciones, progreso, offline y Premium. Verificar con TypeScript, pruebas existentes y una medición móvil inicial.
2. **Activación P0**: reconstruir Inicio alrededor de la ruta de cinco minutos, eliminar la cola de modales, corregir fallbacks, hacer claves por usuario y mostrar estados honestos de monetización. Verificar con pruebas de navegación, sesión nueva, sesión existente y usuario invitado.
3. **Biblia NTBT**: importar el JSON sin alterar texto ni referencias, crear catálogo de traducciones, selector persistente, atribución enlazada, bookmarks, búsqueda y lectura por fragmentos. Verificar conteo de libros/capítulos/versículos, hashes o comparación de importación, selector, offline y licencia visible.
4. **Retención y comunidad**: conectar el cierre elegible de la ruta con oración, preguntas o progreso compartido; añadir recordatorios basados en comportamiento y eventos con consentimiento. Verificar D1/D7, finalización de ruta, privacidad y ausencia de spam.
5. **Adquisición y Premium**: crear enlaces compartibles y páginas públicas, definir límites gratuitos y beneficios Premium, y ocultar checkout cuando los proveedores no estén habilitados. Verificar SEO, previews, conversión, cancelación, reembolso y flags de proveedor.
6. **Rendimiento y calidad**: fragmentar assets, optimizar carga, revisar service worker, accesibilidad, errores y Web Vitals. Verificar Lighthouse móvil, p95 de carga, navegación offline, lectores de pantalla, contraste y regresión de pagos.

## Open questions

No quedan decisiones de producto bloqueantes para comenzar la implementación. Los detalles rutinarios de componentes, nombres de eventos y estructura de módulos quedan a criterio de implementación mientras respeten las decisiones acordadas.

## Investigación pendiente

- La auditoría del dashboard, dependencias, fricciones y riesgos está completada.
- El paquete NTBT fue revisado: contiene JSON, licencia, créditos y documentación de integración.
- La línea base cuantitativa de rendimiento, accesibilidad y conversión se tomará al iniciar P0.

## Criterios de éxito

- La primera acción útil se entiende sin explicación y la ruta de cinco minutos puede iniciarse y reanudarse.
- Se pueden medir activación, retorno D1/D7, finalización de ruta y participación comunitaria con consentimiento.
- NTBT aparece para todos, conserva el texto original, funciona por fragmentos/offline y muestra la atribución correcta.
- Premium tiene beneficios concretos, no bloquea la experiencia esencial y no muestra checkout con proveedores deshabilitados.
- La PWA mantiene navegación y datos esenciales sin conexión, mejora Web Vitals móvil y no introduce errores críticos.
