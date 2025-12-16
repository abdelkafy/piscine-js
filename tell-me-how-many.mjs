import { readdir } from 'node:fs/promises';
let dirName=process.argv[2]
try {
  const files = await readdir(dirName);
    console.log(files.length);
} catch (err) {
  console.error(err);
} 