# Diseño de BREICORP CAPITAL

La experiencia sigue el recorrido patrimonio → garantía → capital → crecimiento. Inicio presenta dos caminos comerciales. Las páginas de servicio explican el proceso, las condiciones y cómo iniciar una consulta por WhatsApp.

## Color y tipografía

| Uso | Color |
| --- | --- |
| Fondo principal | `#F5F3EE` |
| Encabezado de navegación | Blanco al desplazarse y en páginas interiores. Grafito translúcido sobre la portada de Inicio. |
| Superficies oscuras | `#080808` y `#141414` |
| Texto principal | `#121417` |
| Texto secundario | `#52504D` |
| Acción principal | `#EE3C06` |
| Acentos de la narrativa | `#C6A15B` y `#E5C88B` |

Usar Georgia para titulares editoriales y Geist local para texto, navegación y formularios. Mantener numerales tabulares en tasas y etapas. Los botones naranjas llevan texto oscuro.

## Composición e interacción

- La portada usa una foto a sangre y una máscara de lectura en escritorio. En móvil, el titular y las acciones preceden a la foto. La panorámica de Tingo María ocupa todo el ancho del contenido.
- Financiamiento e inversión alternan fondo y posición de la foto. El relato central utiliza tres escenas ilustradas y un título fijo en escritorio. Los servicios, las guías y las páginas legales conservan sus rutas y contenido de consulta.
- Presentar las etapas del proceso como pasos ilustrados. El índice queda visible en escritorio y señala la etapa que entra en pantalla. Cada paso se puede plegar con su encabezado y tiene un enlace directo.
- Las tablas muestran el monto junto a su tasa. Los artículos tienen una columna de lectura de hasta 70 caracteres y los formularios, una superficie blanca y estable.
- Cargar GSAP y ScrollTrigger cerca de la historia. Cada escena de escritorio usa 600 px de desplazamiento, escala de 0,7 a 1,2 y 120 px de compensación lineal. En móvil y con movimiento reducido las escenas se muestran completas.
- Usar fotografías estáticas en Inicio y Tingo María. En Inicio, priorizar la carga del AVIF móvil y servir una imagen adaptable en pantallas grandes.
- Las consultas comparten etiquetas, validaciones y consentimiento. El botón prepara un mensaje para el WhatsApp oficial. Mantener visible el enlace directo cuando JavaScript está desactivado.
- Mantener el foco visible y las áreas de interacción de al menos 44 px de alto.

Referencias de composición y narrativa. [Apple](https://www.apple.com/) · [Blackstone](https://www.blackstone.com/) · [GSAP Showcase](https://gsap.com/showcase/)
