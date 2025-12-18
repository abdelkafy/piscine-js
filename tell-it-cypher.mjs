import { readFile, writeFile } from 'node:fs/promises'
let fileName=process.argv[2]
let command=process.argv[3]
let output=process.argv[4]


try {
     const fileContent = await readFile(fileName, "utf-8")
    if (command==="encode") {
        const encodedString = Buffer.from(fileContent, "utf-8").toString("base64")
        if (output) {
            await writeFile(output,encodedString)
        }else{
            await writeFile("cypher.txt",encodedString)
        }
    }else{
        const decodedString = Buffer.from(fileContent, "base64").toString("utf-8")
        if (output) {
            await writeFile(output,decodedString)
        }else{
            await writeFile("clear.txt",decodedString)
        }
    }
} catch (err) {
  console.error(err);
} 