# Temas de consideración para el servicio del campo

PWA para preparar la reunión antes de salir a predicar: 11 temas con tarjetas y enlaces a jw.org,
buscador, notas, sugerencia del tema menos repetido, cronómetro de 5 a 7 minutos y uso sin conexión.

## Subir a GitHub (desde el navegador)
1. Descomprima el ZIP en su computadora.
2. Entre en github.com y pulse **New repository**. Nombre: `temas-servicio-campo`. Visibilidad: **Public**. Pulse **Create repository**.
3. Pulse **uploading an existing file**.
4. Abra la carpeta `temas-servicio`, seleccione **todo su contenido** (incluida la carpeta `icons`) y arrástrelo.
   `index.html` debe quedar en la raíz del repositorio, no dentro de otra carpeta.
5. Pulse **Commit changes**.
6. Vaya a **Settings > Pages**. En *Source* elija **Deploy from a branch**, rama **main**, carpeta **/(root)**, y **Save**.
7. Espere unos minutos. La app estará en `https://SU-USUARIO.github.io/temas-servicio-campo/`

(`.nojekyll` es un archivo oculto opcional; si no se sube, la app funciona igual.)

## Subir con Git
    cd temas-servicio
    git init
    git add .
    git commit -m "Primera versión"
    git branch -M main
    git remote add origin https://github.com/SU-USUARIO/temas-servicio-campo.git
    git push -u origin main
Luego siga el paso 6.

## Instalar en el teléfono
- Android (Chrome): abra la dirección y pulse **Instalar**, o menú ⋮ > *Instalar aplicación* / *Agregar a pantalla principal*.
- iPhone (Safari): botón **Compartir** > **Agregar a inicio**.
- Computadora (Chrome o Edge): icono de instalar en la barra de direcciones.

## Cambiar contenido
Edite `data.js` (tarjetas y enlaces). Después suba el número de `CACHE` en `sw.js` (v1 → v2).

## Importante
- Uso personal, no oficial. Los resúmenes son redacción propia; no se copian textos ni imágenes de jw.org.
- Sin conexión funcionan la app y las notas; los enlaces a jw.org necesitan internet.
- Las notas y fechas se guardan solo en el dispositivo.
