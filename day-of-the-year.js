function dayOfTheYear(date) {
    let year = date.getFullYear()
    year = ("" + year).padStart(4, "0")
    let startOfYear = new Date(year + "01-01")
    let diff = date.getTime() - startOfYear.getTime()
    return Math.floor(diff / 24 / 60 / 60 / 1000)
}