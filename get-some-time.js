function firstDayWeek(week, year) {
    if (week<0||week>53){
        year--
    }
    let stryear = "" + year
    if (stryear.length < 4) {
        stryear = "0".repeat(4 - stryear.length) + stryear
    }
    if (week<0||week>53){
        return '01-01-'+stryear
    }
    let date = new Date(stryear + "-01-01")
    let startDay=date.getDay()
    if (startDay>0&&week==1){
        return stryear+"-01-01"
    }
    let weekMilliSeconds = 7 * 24 * 60 * 60 * 1000 * (week-1) 
    date.setTime(date.getTime() + weekMilliSeconds -((startDay) * 24 * 60 * 60 * 1000) )
    let datestr = date.toISOString()
    let monthAndDay = datestr.slice(5, 10)
    let day = monthAndDay.split("-")[1]
    let month = monthAndDay.split('-')[0]
    return day + '-' + month + '-' + stryear

}

