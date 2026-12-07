# Elementos de conmutación y protecciones · con Chispa

Presentación interactiva de la **Unidad 4** (pulsadores, interruptores, conmutadores, polos y vías, circuitos básicos, fusibles, fusibles térmicos y varistores), pensada para proyectarla en clase. Toda la presentación es una **protoboard**: raíl rojo arriba, raíl azul abajo y un cable que avanza de agujero en agujero para marcar el progreso. La presenta **Chispa**, un chico de pelo rizado con sudadera negra y pantalón cargo (dibujado en SVG a partir del diseño de `diseno/`) que parpadea, mueve la boca con la voz, gesticula y reacciona a lo que pasa.

## Cómo verla
Sírvela con cualquier servidor estático (o GitHub Pages) y abre `index.html`. Pulsa el botón rojo para empezar.

- Flechas del teclado o los botones de abajo: cambiar de diapositiva · **Espacio**: pausar la voz
- Toca los agujeros del cable de arriba para saltar a cualquier diapositiva
- **CC**: subtítulos · **1×**: velocidad de la voz · altavoz: efectos de sonido · nota musical: música de fondo · pantalla completa
- Arriba a la derecha: puntos acumulados y lista de logros

## Qué hay dentro
- 16 diapositivas con simuladores: pulsador o interruptor, final de carrera, tipos de interruptor, polos y vías (SPST…DP3T), corriente de corte, SPST/SPDT/SP3T con mando, lámpara conmutada, motores con inversión de giro, fusible con recambio, fusible térmico, varistor y polímetro.
- Minijuego **«Salva el aparato»**: un aparato tiene un problema y muestra un dibujo (chispa, enchufe, llama o rayo). Pulsa la protección con el mismo dibujo (teclas 1, 2, 3). Tres rondas de práctica guiada y después cada vez más rápido, con combos y niveles.
- Test final con las 12 preguntas de «Evalúo mis conocimientos», con tiempo, bonus por velocidad y rachas ×2.
- Puntos, 15 logros y rango final.

## Archivos
- `index.html`: estructura y estilos · `app.js`: lógica · `guion.js` / `guion.json`: texto de la narración
- Música de fondo: ambiente tranquilo generado en directo con Web Audio (sin archivos), muy bajito y aún más bajo mientras habla Chispa
- `assets/v00–v15.mp3`: narraciones con voz masculina (Higgsfield) · `assets/fonts/`: Archivo, autoalojada
