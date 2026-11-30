import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const resDir = path.join(root, 'android', 'app', 'src', 'main', 'res');
const assetsDir = path.join(root, 'android-assets');

const densities = ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'];
const iconNames = ['ic_launcher', 'ic_launcher_round', 'ic_launcher_foreground'];

for (const d of densities) {
  const srcMipmap = path.join(assetsDir, `mipmap-${d}`);
  const dstMipmap = path.join(resDir, `mipmap-${d}`);
  if (!fs.existsSync(srcMipmap)) continue;
  fs.mkdirSync(dstMipmap, { recursive: true });

  for (const base of iconNames) {
    for (const ext of ['.webp', '.png']) {
      const existing = path.join(dstMipmap, base + ext);
      if (fs.existsSync(existing)) fs.unlinkSync(existing);
    }
    const srcFile = path.join(srcMipmap, `${base}.png`);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, path.join(dstMipmap, `${base}.png`));
    }
  }
}

const valuesDir = path.join(resDir, 'values');
fs.mkdirSync(valuesDir, { recursive: true });
fs.writeFileSync(
  path.join(valuesDir, 'ic_launcher_background.xml'),
  '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#FAF6EE</color>\n</resources>\n',
  'utf8'
);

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

const manifestPath = path.join(root, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf8');
  if (!manifest.includes('android.permission.VIBRATE')) {
    manifest = manifest.replace(
      '</manifest>',
      '    <uses-permission android:name="android.permission.VIBRATE" />\n</manifest>'
    );
    fs.writeFileSync(manifestPath, manifest, 'utf8');
  }
}

const stylesPath = path.join(valuesDir, 'styles.xml');
if (fs.existsSync(stylesPath)) {
  let styles = fs.readFileSync(stylesPath, 'utf8');
  if (!styles.includes('android:statusBarColor')) {
    styles = styles.replace(
      '<style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">',
      '<style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">\n        <item name="android:statusBarColor">#FAF6EE</item>\n        <item name="android:windowLightStatusBar">true</item>'
    );
    fs.writeFileSync(stylesPath, styles, 'utf8');
  }
}

console.log('Configuración de Android aplicada correctamente.');
