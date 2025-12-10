function pronoun(str) {
    let objRes = {}
    let arr = str.split(" ")
    for (let index = 0; index < arr.length; index++) {
        const element = arr[index];
        if (["i", "you", "he", "she", "it", "they", "we"].includes(element)) {
            if (!objRes[element]) {
                objRes[element] = {}
                objRes[element].count = 1
                objRes[element].word = []
                if (!["i", "you", "he", "she", "it", "they", "we"].includes(arr[index + 1])) {
                    objRes[element].word = [arr[index + 1]]
                }
            } else {
                objRes[element].count++
                if (index != arr.length - 1 && !objRes[element].word.includes(arr[index + 1]) && !["i", "you", "he", "she", "it", "they", "we"].includes(arr[index + 1])) {
                    objRes[element].word.push(arr[index + 1])
                }
            }

        }
    }
    return objRes
}
