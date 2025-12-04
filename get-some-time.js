function firstDayWeek(week, year) {
    let stryear = "" + year
    if (stryear.length < 4) {

        stryear = "0".repeat(4 - stryear.length) + stryear
    }
    let date = new Date("1000" + "-01-01")
    let startDay = date.getDay()
    if (startDay > 1 && week == 1) {
        return "01-01-" + stryear
    }
    if (startDay == 0) {
        startDay = 7
    }
    let weekMilliSeconds = 604_800_000 * (week - 1)
    date.setTime(date.getTime() - ((startDay - 1) * 86_400_000) + weekMilliSeconds)
    let day = "" + date.getDate()
    let month = "" + (date.getMonth() + 1)
    if (day.length == 1) {
        day = "0" + day
    }
    if (month.length == 1) {
        month = "0" + month
    }
   let newyear = "" + date.getFullYear()
    if (newyear.length < 4) {

        newyear = "0".repeat(4 - newyear.length) + newyear
    }
    if (newyear < year) {
        return '01-01-' + year
    }
    return day + '-' + month + '-' + stryear

}

