function firstDayWeek(week, year) {
    if (week < 0 || week > 53) {
        year--
    }
    let stryear = "" + year
    if (stryear.length < 4) {
        stryear = "0".repeat(4 - stryear.length) + stryear
    }
    if (week < 0 || week > 53) {
        return '01-01-' + stryear
    }
    let date = new Date(stryear + "-01-01")
    startDay = date.getDay()
    let weekMilliSeconds = 7 * 24 * 60 * 60 * 1000 * (week - 1)
    datemillisec = date.getTime() - (startDay * 24 * 60 * 60 * 1000)
    date.setTime(datemillisec + weekMilliSeconds)
    let datestr = date.toISOString()
    let monthAndDay = datestr.slice(5, 10)
    let day = monthAndDay.split("-")[1]
    let month = monthAndDay.split('-')[0]
    return day + '-' + month + '-' + stryear

}
console.log(firstDayWeek(1, '1000'));
