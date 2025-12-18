import { readFile, writeFile } from 'node:fs/promises'
let fileName=process.argv[2]
let command=process.argv[3]

try {
     const fileContent = await readFile(fileName, "utf-8")
    if (command==="encode") {
        const encodedString = Buffer.from(fileContent, "utf-8").toString("base64")
        await writeFile("cypher.txt",encodedString)
    }else{
        const decodedString = Buffer.from(fileContent, "base64").toString("utf-8")
        await writeFile("cypher.txt",decodedString)
    }
} catch (err) {
  console.error(err);
} 