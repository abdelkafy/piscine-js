function citiesOnly(arr) {
    return arr.map((obj) => obj["city"])
}
function upperCasingStates(arr) {
    return arr.map((elem) => ((elem.split(" ")).map((substr) => substr[0].toUpperCase() + substr.slice(1))).join(" "))
}
function fahrenheitToCelsius(arr) {
    let reg = /(-?)\d+/
    let farnumbers = arr.map((far) => far.match(reg))
    let celnum = farnumbers.map((far) => Math.floor(far = (far[0] - 32) / (9 / 5)))
    return celnum.map((cel) => cel += "°C")
}
function trimTemp(arr) {
    return arr.map((elem) => { return { ...elem, temperature: (elem['temperature'].split(" ")).join("") } })
}
function tempForecasts(arr) {
    return arr.map((elem) => (fahrenheitToCelsius([elem["temperature"]])[0] + "elsius in " + elem["city"] + ", " + upperCasingStates([elem["state"]]).join("")))
}
