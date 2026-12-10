# Excedente · lote de informática usada en Algeciras

Web profesional de una página para vender a empresas (talleres, recuperadores de metales, compraventas y gestores RAEE) un lote de material informático usado al precio mínimo.

## Abrirla
Es estática: sirve la raíz del repositorio con cualquier servidor (o GitHub Pages) y abre `index.html`.

## Lo que tienes que rellenar
Al final de `index.html`, en el bloque **EDITA AQUÍ**:
- `CONTACTO.whatsapp`: tu número con prefijo, sin espacios ni `+` (p. ej. `34611222333`)
- `CONTACTO.email`: tu correo
- En cada categoría del `LOTE`: `cantidad` (p. ej. `"14 uds"`, `"≈ 30 kg"`) y `probado: true` si funciona

Hasta que pongas WhatsApp o correo, los botones de enviar no aparecen y el comprador copia el mensaje.

## Qué tiene
- Barra superior con estado del lote y cabecera fija con menú móvil.
- Portada con foto, ficha del lote (EXC-2612) y garantías clave.
- Catálogo de 12 categorías con foto, buscador, filtros por uso (reutilizar, metales, RAEE) y botón «Me interesa». Lo marcado se recuerda en el navegador del comprador.
- Bloque «Lote completo» que marca todo y lleva a la oferta.
- Para quién (con atajo al filtro de cada tipo de comprador), garantías, proceso en 4 pasos y preguntas frecuentes.
- Formulario de oferta con validación y **vista previa en vivo** del mensaje; se envía por WhatsApp o correo desde el dispositivo del comprador. No guarda datos ni usa cookies.
- SEO: descripción, Open Graph y datos estructurados (schema.org).

## Imágenes
Generadas con Canva y marcadas como ilustrativas (`img/`, miniaturas en `img/cat/`). Sustitúyelas por fotos reales del lote con el mismo nombre de archivo cuando las tengas.

## Archivos
- `index.html`: página completa · `img/`, `fonts/`: recursos
- `COMPRADORES.md`: a quién ofrecer el lote, con teléfonos, fuentes y un mensaje listo para mandar
- `protoboard/`: la presentación anterior «Conmutación y protecciones con Chispa», intacta
