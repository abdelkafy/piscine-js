function pronoun(str) {
    let objRes = {}
    let arr = str.split(/ |\n/)
    for (let index = 0; index < arr.length; index++) {
        const element = arr[index];
        if (["i", "you", "he", "she", "it", "they", "we"].includes(element.toLowerCase())) {
            if (!objRes[element.toLowerCase()]) {
                objRes[element.toLowerCase()] = {}
                objRes[element.toLowerCase()].count = 1
                objRes[element.toLowerCase()].word = []
                if (!["i", "you", "he", "she", "it", "they", "we"].includes(arr[index + 1])) {
                    objRes[element.toLowerCase()].word = [arr[index + 1].replace(/,|\./,"")]
                }
            } else {
                objRes[element.toLowerCase()].count++
                if (index != arr.length - 1 && !objRes[element.toLowerCase()].word.includes(arr[index + 1]) && !["i", "you", "he", "she", "it", "they", "we"].includes(arr[index + 1])) {
                    objRes[element.toLowerCase()].word.push(arr[index + 1].replace(/,|\./,""))
                }
            }

        }
    }
    return objRes
}
console.log(pronoun('I buy,\ni to,\nYOU buy,\nit have,\nIt buys,\nit is,\nyou go'));

