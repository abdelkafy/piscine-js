import { readdir, readFile, writeFile } from 'node:fs/promises'

const dirName = process.argv[2]

try {
    const files = await readdir(dirName)
    const vip = []
    for (const file of files) {
        const content = await readFile(`${dirName}/${file}`, 'utf-8')
        const data = JSON.parse(content)
        if (data.answer === 'yes') {
            vip.push(file)
        }
    }
    const formatted = vip.map(name => name.slice(0, -5).split('_').reverse()).sort()

    const result = formatted.map(
        (item, index) => `${index + 1}. ${item[0]} ${item[1]}`
    )

    await writeFile('vip.txt', result.join('\n'))

} catch (error) {
    console.log(error.message)
}