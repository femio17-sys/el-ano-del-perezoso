# El año del perezoso — App para Android

Proyecto preparado con Capacitor y GitHub Actions para compilar el archivo `.apk` de forma automática en la nube, sin instalar Android Studio ni ninguna herramienta en tu ordenador.

## Cómo generar y descargar el `.apk`

1. Crea una cuenta gratuita en [github.com](https://github.com) (si no tienes una) y pulsa en **New repository**.
2. Ponle un nombre (por ejemplo `el-ano-del-perezoso`), elige **Private** o **Public** y pulsa **Create repository**.
3. En la pantalla siguiente haz clic en **uploading an existing file**.
4. Descomprime este ZIP en tu ordenador y arrastra **todo el contenido de la carpeta** (`package.json`, `capacitor.config.json`, `www`, `scripts`, `android-assets` y la carpeta oculta `.github`) al recuadro de subida de GitHub.
   - *Nota en Mac:* Finder oculta por defecto las carpetas que empiezan por punto. Pulsa `Cmd + Shift + .` antes de arrastrar para ver `.github`.
5. Pulsa **Commit changes**.
6. Abre la pestaña **Actions** del repositorio. Verás en marcha el flujo **Compilar APK de Android** (tarda unos 3 minutos).
7. Cuando termine con el tic verde, entra en esa ejecución y, abajo del todo en **Artifacts**, descarga `El-ano-del-perezoso-APK`.
8. Descomprime ese archivo descargado, pasa `El-ano-del-perezoso.apk` a tu móvil Android y ábrelo para instalarlo (Android pedirá permiso la primera vez para instalar aplicaciones desde esa fuente).

## Cómo actualizar el libro en el futuro

Sustituye el archivo `www/index.html` por la nueva versión en tu repositorio de GitHub y guarda los cambios. GitHub volverá a compilar un `.apk` actualizado automáticamente.
