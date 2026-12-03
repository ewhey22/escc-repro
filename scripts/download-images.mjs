import { readFile, mkdir, writeFile, rename, rm } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = await readFile(join(root, 'app.js'), 'utf8');
const match = source.match(/const images = (\{[\s\S]*?\n\});/);
if (!match) throw new Error('Could not find the image list in app.js');
const images = vm.runInNewContext(`(${match[1]})`);
const destination = join(root, 'assets', 'images');
await mkdir(destination, { recursive: true });

const entries = Object.entries(images);
let next = 0;
const failures = [];

async function download([name, path]) {
  const original = path.split('/v1/')[0];
  const extension = extname(original).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(extension)) throw new Error(`Unexpected image type: ${name}`);
  const url = `https://static.wixstatic.com/media/${original}`;
  const output = join(destination, `${name}${extension}`);
  const temporary = `${output}.tmp`;

  function usable(data) {
    const jpeg = data[0] === 0xff && data[1] === 0xd8;
    const png = data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    return data.length >= 1000 && (jpeg || png);
  }

  try {
    if (usable(await readFile(output))) {
      console.log(`${name}: already saved`);
      return;
    }
  } catch { /* Download missing images. */ }

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { Accept: 'image/jpeg,image/png' },
        signal: AbortSignal.timeout(30000)
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = Buffer.from(await response.arrayBuffer());
      if (!usable(data)) throw new Error('Response was not a usable JPEG or PNG');
      await writeFile(temporary, data);
      await rename(temporary, output);
      console.log(`${name}: ${(data.length / 1024).toFixed(0)} KB`);
      return;
    } catch (error) {
      await rm(temporary, { force: true });
      if (attempt === 3) throw new Error(`${name}: ${error.message}`);
      await new Promise(resolve => setTimeout(resolve, attempt * 1000));
    }
  }
}

await Promise.all(Array.from({ length: 4 }, async () => {
  while (next < entries.length) {
    const entry = entries[next++];
    try { await download(entry); }
    catch (error) { failures.push(error.message); }
  }
}));

if (failures.length) throw new Error(`Image download failed:\n${failures.join('\n')}`);
console.log(`Downloaded ${entries.length} images to assets/images/`);
