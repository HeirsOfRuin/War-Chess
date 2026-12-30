// The Android app, start to finish: node app/build.mjs  ->  dist/campus-martius.apk
// Needs: Java 21, the Android SDK (ANDROID_HOME), app/keys/campus-martius-test.jks (kept by the author, not in git), and npm ci in app/.
// The app is the offline game (play/offline.mjs) in Capacitor's wrapper; nothing about the game is different in it.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const app = dirname(fileURLToPath(import.meta.url)), root = join(app, '..'), run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: 'inherit', env: { ...process.env, PATH: join(app, 'node_modules/.bin') + ':' + process.env.PATH } }); // Capacitor wants Node 24, which npm ci puts there
if (!existsSync(join(app, 'keys/campus-martius-test.jks'))) throw new Error('No signing key at app/keys/campus-martius-test.jks. The author has it. A new one would make an app the phone will not take over the old, and removing the old removes its saves.');
if (!process.env.ANDROID_HOME) throw new Error('ANDROID_HOME is not set: where is the Android SDK?');
run('node', ['play/build.mjs'], root);
mkdirSync(join(app, 'www'), { recursive: true }); copyFileSync(join(root, 'dist/campus-martius-offline.html'), join(app, 'www/index.html'));
run('cap', ['sync', 'android'], app);
const build = String(Math.floor((Date.now() - Date.UTC(2026, 11, 30)) / 600000) + 1); // one more every ten minutes
run('./gradlew', ['assembleDebug', '--console=plain', `-Pbuild=${build}`], join(app, 'android'));
copyFileSync(join(app, 'android/app/build/outputs/apk/debug/app-debug.apk'), join(root, 'dist/campus-martius.apk')); console.log('dist/campus-martius.apk, build', build);
