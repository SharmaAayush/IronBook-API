import fs from "fs";
import path from "path";

const DATA_DIR = path.resolve(process.cwd(), "data");
const EXERCISES_JSON_URL =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json";
const IMAGES_BASE_URL =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises";

async function downloadFile(url, dest) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to download ${url}: ${res.statusText}`);
  }
  const buffer = await res.arrayBuffer();
  fs.writeFileSync(dest, Buffer.from(buffer));
}

async function main() {
  fs.mkdirSync(DATA_DIR, { recursive: true });

  console.log("Downloading exercises.json...");
  await downloadFile(EXERCISES_JSON_URL, path.join(DATA_DIR, "exercises.json"));

  const exercises = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, "exercises.json"), "utf-8"),
  );

  console.log(`Found ${exercises.length} exercises. Downloading images...`);
  for (const exercise of exercises) {
    for (const image of exercise.images ?? []) {
      const imagePath = path.join(DATA_DIR, image);
      fs.mkdirSync(path.dirname(imagePath), { recursive: true });
      if (!fs.existsSync(imagePath)) {
        await downloadFile(`${IMAGES_BASE_URL}/${image}`, imagePath);
      }
    }
  }

  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
