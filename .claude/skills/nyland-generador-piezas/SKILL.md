---
name: nyland-generador-piezas
description: Crea piezas de captación de Nyland o de sus clientes (imagen 1080×1350 con texto del post, carrusel, guion de vídeo o vídeo UGC) con los métodos propios de Nyland «Del gancho a la pieza» y EGMC (Escena, Gancho, Mensaje, Cierre). Úsala siempre que se pida un post, un anuncio, un carrusel, un reel, un guion, un vídeo con avatar o UGC, ganchos, o «una pieza» para Nyland o para un cliente (clínicas, SonCare BCN, etc.).
---

# Generador de piezas Nyland

Lee primero `nyland/cerebro/metodos-nyland.md` (métodos 1 y 2) y `.agents/product-marketing.md`.

## Proceso
1. **Especialidad y nicho:** qué se vende y a quién. ¿Pieza para Nyland o para un cliente? (si es cliente, su marca y colores desde `clientes/<empresa>/ficha.md`).
2. **Etapa del embudo:** TOFU (atraer), MOFU (convencer) o BOFU (cerrar). Cada una fija tipo de imagen, mensaje y CTA (tabla del método 2).
3. **Fórmula de copy:** PAS, AIDA, Antes·Después·Puente, 4P, Historia·Lección·CTA o Mito·Verdad.
4. **Gancho + CTA + regalo + palabra clave:** propone 5 ganchos y deja elegir; banco inicial en el método 2.
5. **Formato:**
   - Imagen: prompt de imagen 1080×1350 + prompt del texto del post.
   - Carrusel: brief para la skill `carrusel-studio`.
   - Guion: tabla Tiempo · Qué se dice · Texto en pantalla · Qué se ve, + texto para Meta. Montaje con `cofre-viral`.
   - Vídeo UGC: un solo bloque EGMC (escena y guion juntos).

## Reglas
- Español de España, plural de Nyland («nosotros»), sin tecnicismos.
- Nunca cifras, casos ni testimonios inventados; datos opcionales solo si son reales.
- Sin referencias a cursos ni a terceros en las piezas.
- La herramienta visual equivalente está en `nyland/herramientas/generador-piezas/index.html` (también en nylandconsulting.es/herramientas/generador/).
