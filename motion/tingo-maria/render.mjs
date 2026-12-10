import { execFileSync } from "node:child_process";
import { copyFileSync, cpSync, mkdirSync, mkdtempSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const source = dirname(fileURLToPath(import.meta.url));
const project = resolve(source, "../..");
const npmBin = process.env.APPDATA && join(process.env.APPDATA, "npm");
const cli = process.argv[2] ?? (npmBin && join(npmBin, "node_modules", "hyperframes", "bin", "hyperframes.mjs"));

if (!cli) throw new Error("Indica la ruta al archivo hyperframes.mjs de HyperFrames.");

const stage = mkdtempSync(join(tmpdir(), "breicorp-tingo-"));
const assets = join(stage, "assets");
const fonts = join(assets, "fonts");
const vendor = join(assets, "vendor");
const cache = join(stage, ".cache");
const panorama = "Panorama-Tingo-Maria.webp";
const media = join(project, "public", "videos");

mkdirSync(fonts, { recursive: true });
mkdirSync(vendor);
mkdirSync(media, { recursive: true });
copyFileSync(join(source, "index.html"), join(stage, "index.html"));
cpSync(join(source, "compositions"), join(stage, "compositions"), { recursive: true });
copyFileSync(join(project, "public", "LOGOTIPO.webp"), join(assets, "LOGOTIPO.webp"));
for (const file of ["geist-latin.woff2", "OFL.txt"]) {
  copyFileSync(join(project, "src", "app", "fonts", file), join(fonts, file));
}
copyFileSync(join(project, "node_modules", "gsap", "dist", "gsap.min.js"), join(vendor, "gsap.min.js"));
await sharp(join(project, "public", "images", panorama))
  .resize({ width: 1280, withoutEnlargement: true })
  .webp({ quality: 87 })
  .toFile(join(assets, panorama));

const renderEnv = {
  ...process.env,
  HYPERFRAMES_NO_TELEMETRY: "1",
  HYPERFRAMES_NO_UPDATE_CHECK: "1",
  HYPERFRAMES_CACHE_DIR: cache,
  HYPERFRAMES_RENDER_LOCK_DIR: join(cache, "locks"),
  HYPERFRAMES_HISTORY_ROOT: join(cache, "history"),
  HYPERFRAMES_FONT_CACHE_DIR: join(cache, "fonts"),
};
const execute = (command, args) => execFileSync(command, args, { cwd: stage, env: renderEnv, stdio: "inherit" });

try {
  execute(process.execPath, [
    resolve(cli), "render", stage, "--quality", "looks", "--workers", "1", "--fps", "30",
    "--crf", "24", "--max-bitrate", "800k", "--no-browser-gpu", "-o", "render.mp4",
  ]);

  execute(process.env.HYPERFRAMES_FFMPEG_PATH ?? "ffmpeg", [
    "-hide_banner", "-loglevel", "error", "-i", "render.mp4",
    "-c:v", "copy", "-an", "-movflags", "+faststart", "tingo-maria.mp4",
  ]);

  const output = join(stage, "tingo-maria.mp4");
  if (statSync(output).size > 900000) throw new Error("El video supera 900 KB.");
  const destination = join(media, "tingo-maria.mp4");
  copyFileSync(output, destination);
  console.log(destination);
} catch (error) {
  console.error(`Archivos temporales del render: ${stage}`);
  throw error;
}
