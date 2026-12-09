import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const base = process.env.EXPORT_BASE_URL || "http://localhost:3000";
const outDir = join(process.cwd(), "out");

const committeeSlugs = [
  "disec",
  "un-women",
  "unesco",
  "un-ocean",
  "age-of-discovery",
  "san-remo-conference",
];

async function save(url, file) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} -> ${response.status}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(file, buffer);
  console.log(`${file} (${buffer.length} bytes)`);
}

await mkdir(outDir, { recursive: true });

for (const tone of ["blue", "commons-blue", "mid", "natural"]) {
  for (const slug of committeeSlugs) {
    await save(
      `${base}/api/design/instagram/${slug}/1?tone=${tone}`,
      join(outDir, `${tone}-${slug}.png`),
    );
  }
}

for (let slide = 1; slide <= 3; slide += 1) {
  await save(
    `${base}/api/design/instagram/stay-tuned/${slide}`,
    join(outDir, `stay-tuned-${slide}.png`),
  );
}
