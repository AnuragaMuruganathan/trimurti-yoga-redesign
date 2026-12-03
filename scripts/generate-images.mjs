import sharp from "sharp";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const masters = "assets/image-masters";
const output = "public/images";
const photoSpecs = {
  practice: { file: "experience-practice.jpg", widths: [480, 768, 1200] },
  community: { file: "experience-community.jpg", widths: [480, 768, 1200] },
  course100: { file: "course-100.jpg", widths: [480, 768, 1000] },
  course200: { file: "course-200.jpg", widths: [480, 768, 1000] },
  course300: { file: "course-300.jpg", widths: [480, 768, 1000] },
  journalCareer: { file: "journal-career.jpg", widths: [320, 640] },
  journalBreath: { file: "journal-breath.jpg", widths: [320, 640] },
  resortTraining: { file: "resort-training.jpg", widths: [480, 768, 1180] },
  maskResort: { file: "mask-resort.jpg", widths: [320, 630] },
};

rmSync(output, { recursive: true, force: true });
mkdirSync(join(output, "og"), { recursive: true });
mkdirSync("src/generated", { recursive: true });
const manifest = {};

const portraitSpecs = {
  heroPractice: { file: "experience-practice.jpg", widths: [400, 600, 800], height: 800 },
  heroDetail: { file: "experience-detail.jpg", widths: [480], height: 800 },
  heroCommunity: { file: "about.jpg", widths: [480], height: 683 },
  storiesPortrait: { file: "bali.jpg", widths: [400, 600, 850], height: 683 },
  communityPortrait: { file: "experience-community.jpg", widths: [400, 600, 800], height: 800 },
  journalPortrait: { file: "journal-styles.jpg", widths: [480, 768, 1100], height: 814 },
};

async function generateSet(name, spec) {
  const source = join(masters, spec.file);
  const pipeline = sharp(source).rotate();
  const metadata = await pipeline.metadata();
  const candidates = [];
  for (const width of spec.widths.filter((value) => value <= metadata.width)) {
    const buffer = await sharp(source).rotate().resize({ width, height: spec.height, fit: spec.height ? "cover" : "inside", position: "centre", withoutEnlargement: true }).avif({ quality: 48, effort: 6 }).toBuffer();
    const hash = createHash("sha256").update(buffer).digest("hex").slice(0, 8);
    const filename = `${name}-${width}.${hash}.avif`;
    writeFileSync(join(output, filename), buffer);
    candidates.push({ width, src: `/images/${filename}` });
  }
  manifest[name] = {
    src: candidates[0].src,
    srcSet: candidates.map((candidate) => `${candidate.src} ${candidate.width}w`).join(", "),
    width: spec.height ? spec.widths[spec.widths.length - 1] : metadata.width,
    height: spec.height || metadata.height,
  };
}

for (const [name, spec] of Object.entries(photoSpecs)) await generateSet(name, spec);
for (const [name, spec] of Object.entries(portraitSpecs)) await generateSet(name, spec);

const logo = await sharp(join(masters, "trimurti-logo.png")).resize(128, 128).webp({ quality: 90, alphaQuality: 100, effort: 5 }).toBuffer();
const logoHash = createHash("sha256").update(logo).digest("hex").slice(0, 8);
const logoSrc = `/images/trimurti-logo-128.${logoHash}.webp`;
writeFileSync(join(output, `trimurti-logo-128.${logoHash}.webp`), logo);
await sharp(join(masters, "trimurti-logo.png")).resize(32, 32).png({ compressionLevel: 9 }).toFile(join(output, "icon-32.png"));
await sharp(join(masters, "trimurti-logo.png")).resize(180, 180).png({ compressionLevel: 9 }).toFile(join(output, "apple-touch-icon.png"));

const ogBuffer = await sharp(join(masters, "experience-practice.jpg")).rotate().resize(1200, 630, { fit: "cover", position: "attention" }).jpeg({ quality: 70, progressive: true }).toBuffer();
const ogHash = createHash("sha256").update(ogBuffer).digest("hex").slice(0, 8);
const ogSrc = `/images/og/trimurti-yoga-bali.${ogHash}.jpg`;
writeFileSync(join(output, "og", `trimurti-yoga-bali.${ogHash}.jpg`), ogBuffer);

copyFileSync(join(masters, "yoga-alliance.webp"), join(output, "yoga-alliance.webp"));
manifest.logo = { src: logoSrc, srcSet: `${logoSrc} 128w`, width: 128, height: 128 };
manifest.yogaAlliance = { src: "/images/yoga-alliance.webp", srcSet: "/images/yoga-alliance.webp 501w", width: 501, height: 155 };
manifest.openGraph = { src: ogSrc, width: 1200, height: 630 };

const manifestSource = `export const imageManifest = ${JSON.stringify(manifest, null, 2)} as const;\n\nexport type ImageName = Exclude<keyof typeof imageManifest, "openGraph">;\n`;
writeFileSync("src/generated/image-manifest.ts", manifestSource);
const bytes = readdirSync(output, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile()).reduce((total, entry) => total + statSync(join(entry.parentPath, entry.name)).size, 0);
console.log(`Generated ${Object.keys(photoSpecs).length} responsive photo sets and ${Object.keys(portraitSpecs).length} portrait sets. Public image payload: ${(bytes / 1024 / 1024).toFixed(2)} MB.`);
