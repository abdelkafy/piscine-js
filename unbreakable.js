function split(str, splitter) {
    let arr = []
    let count = 0
    for (let i = 0; i < str.length; i++) {
        if (str[i] == splitter) {
            arr.push(str.slice(count, i))
            count = i + 1
            continue
        } else {
            if (i == str.length - 1) {
                arr.push(str.slice(count, i))
            }
        }
    }
    return join(arr, "")
}
function join(arr, joiner) {
    let str = ""
    for (let i = 0; i < arr.length; i++) {
        str = str + joiner + arr[i]
    }
    return str
}