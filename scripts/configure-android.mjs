import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const resDir = path.join(root, 'android', 'app', 'src', 'main', 'res');
const assetsDir = path.join(root, 'android-assets');

// 1. Copiar iconos de lanzamiento en todas las densidades
const densities = ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'];
for (const d of densities) {
  const srcMipmap = path.join(assetsDir, `mipmap-${d}`);
  const dstMipmap = path.join(resDir, `mipmap-${d}`);
  if (!fs.existsSync(srcMipmap)) continue;
  fs.mkdirSync(dstMipmap, { recursive: true });
  for (const fname of ['ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png']) {
    const srcFile = path.join(srcMipmap, fname);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, path.join(dstMipmap, fname));
    }
  }
}

// 2. Fondo del icono adaptativo en color papel (#FAF6EE)
const valuesDir = path.join(resDir, 'values');
fs.mkdirSync(valuesDir, { recursive: true });
fs.writeFileSync(
  path.join(valuesDir, 'ic_launcher_background.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#FAF6EE</color>
</resources>
`,
  'utf8'
);

// 3. Reemplazar pantallas de carga (splash.png)
const splashPort = path.join(assetsDir, 'splash-port.png');
const splashLand = path.join(assetsDir, 'splash-land.png');
if (fs.existsSync(resDir)) {
  for (const entry of fs.readdirSync(resDir)) {
    if (!entry.startsWith('drawable')) continue;
    const targetSplash = path.join(resDir, entry, 'splash.png');
    if (fs.existsSync(targetSplash)) {
      const source = entry.includes('-land-') ? splashLand : splashPort;
      if (fs.existsSync(source)) {
        fs.copyFileSync(source, targetSplash);
      }
    }
  }
}

// 4. Añadir permiso de vibración en AndroidManifest.xml (para «Pánfilo»)
const manifestPath = path.join(root, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf8');
  if (!manifest.includes('android.permission.VIBRATE')) {
    manifest = manifest.replace(
      '</manifest>',
      '    <uses-permission android:name="android.permission.VIBRATE" />
</manifest>'
    );
    fs.writeFileSync(manifestPath, manifest, 'utf8');
  }
}

// 5. Ajustar barra de estado en styles.xml al tono papel del libro
const stylesPath = path.join(valuesDir, 'styles.xml');
if (fs.existsSync(stylesPath)) {
  let styles = fs.readFileSync(stylesPath, 'utf8');
  if (!styles.includes('android:statusBarColor')) {
    styles = styles.replace(
      '<style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">',
      `<style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">
        <item name="android:statusBarColor">#FAF6EE</item>
        <item name="android:windowLightStatusBar">true</item>`
    );
    fs.writeFileSync(stylesPath, styles, 'utf8');
  }
}

console.log('Configuración de Android aplicada correctamente.');
