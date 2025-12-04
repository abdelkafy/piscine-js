function isFriday(date) {
    return date.getDay() === 5
}
function isWeekend(date) {
    return date.getDay() == 6 || date.getDay() == 0
}
function isLeapYear(date) {
    return date.getFullYear() % 400 == 0 || (date.getFullYear() % 4 == 0 && date.getFullYear() % 100 !== 0)
}
function isLastDayOfMonth(date) {
    let day = date.getTime()
    
    return date.getDate(date.setTime(day+24*60*60*1000)) === 1
}