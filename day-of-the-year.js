function dayOfTheYear(date) {
    let year = date.getUTCFullYear()
    year = ("" + (year)).padStart(4, "0")
    let startOfYear = new Date(year + "-01-01")
    let diff = date.getTime() - startOfYear.getTime()
    let result =Math.floor(diff / 24 / 60 / 60 / 1000)
    return result>0?result + 1 : -result+1
}
