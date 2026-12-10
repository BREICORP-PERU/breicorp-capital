import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, realpathSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const source = dirname(fileURLToPath(import.meta.url));
const project = resolve(source, "../..");
const studioRoot = process.argv[2] ?? join(process.env.MOTION_ARCHITECT_HOME ?? join(homedir(), "motion-architect"), "studio");
const modules = realpathSync(join(studioRoot, "node_modules"));
const stage = mkdtempSync(join(tmpdir(), "breicorp-portada-"));
const assets = join(stage, "public");
const media = join(project, "public", "videos");

mkdirSync(assets);
mkdirSync(media, { recursive: true });
symlinkSync(modules, join(stage, "node_modules"), process.platform === "win32" ? "junction" : "dir");
writeFileSync(join(stage, "package.json"), JSON.stringify({ name: "breicorp-portada-render", private: true }));

copyFileSync(join(source, "Portada.jsx"), join(stage, "Portada.jsx"));
copyFileSync(join(project, "public", "images", "hero-propiedad.jpg"), join(assets, "hero-propiedad.jpg"));
copyFileSync(join(project, "public", "LOGOTIPO.webp"), join(assets, "LOGOTIPO.webp"));
copyFileSync(join(project, "src", "app", "fonts", "geist-latin.woff2"), join(assets, "geist-latin.woff2"));

const execute = (command, args) => execFileSync(command, args, { cwd: stage, stdio: "inherit" });
try {
  execute(process.execPath, [
    join(modules, "@remotion", "cli", "remotion-cli.js"), "render", "Portada.jsx", "Portada", "render.mp4",
    `--public-dir=${assets}`, "--concurrency=1", "--muted", "--codec=h264", "--crf=25", "--log=warn",
  ]);

  const encoding = statSync(join(stage, "render.mp4")).size > 895000
    ? ["-c:v", "libx264", "-b:v", "820k", "-maxrate", "850k", "-bufsize", "850k", "-preset", "fast"]
    : ["-c:v", "copy"];
  execute("ffmpeg", ["-hide_banner", "-loglevel", "error", "-i", "render.mp4", ...encoding, "-an", "-movflags", "+faststart", "portada.mp4"]);

  const output = join(stage, "portada.mp4");
  if (statSync(output).size > 900000) throw new Error("El video supera 900 KB.");
  const destination = join(media, "portada.mp4");
  copyFileSync(output, destination);
  console.log(destination);
} catch (error) {
  console.error(`Archivos temporales del render: ${stage}`);
  throw error;
}
