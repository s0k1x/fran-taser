# Excedente · lote de informática usada en Algeciras

Web de una página para vender a empresas (talleres, recuperadores de metales, compraventas y gestores RAEE) un lote de material informático usado al precio mínimo.

## Abrirla
Sírvela con cualquier servidor estático (o GitHub Pages) y abre `excedente/index.html`.

## Lo que tienes que rellenar
Al final de `index.html`, en el bloque **EDITA AQUÍ**:
- `CONTACTO.whatsapp`: tu número con prefijo, sin espacios (p. ej. `34611222333`)
- `CONTACTO.email`: tu correo
- `cantidad` de cada categoría del `LOTE` (p. ej. `"14 uds"`, `"≈ 30 kg"`)

Hasta que pongas WhatsApp o correo, los botones de enviar copian el mensaje al portapapeles.

## Cómo funciona
- Inventario en filas: el comprador marca lo que le interesa y filtra por uso (reutilizar, metales, RAEE).
- La barra inferior cuenta lo marcado y lleva al formulario, que monta el mensaje con empresa, piezas, oferta y fecha de recogida y lo abre en WhatsApp o en el correo. La página no guarda datos.
- Imágenes: generadas con Canva (`img/`), marcadas como ilustrativas. Sustitúyelas por fotos reales del lote cuando las tengas, con el mismo nombre.

## Archivos
- `index.html`: página completa (estilos y lógica dentro)
- `img/`: hero, palés, placas y RAM · `fonts/`: Archivo autoalojada
- `COMPRADORES.md`: a quién ofrecer el lote, con teléfonos, fuentes y un mensaje listo para mandar
