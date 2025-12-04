function firstDayWeek(week,year) {  
    let stryear = year + '-01-01'
    let date = new Date(stryear)
    let startday = date.getDay()
    if (startday ==0) {
        startday+=7
    }
    date.setDate(date.getDate()-(startday-1) + (week-1)*7)
    let day = date.getDate() + ''
    let month = date.getMonth() + 1 + ''
    let finalyear = date.getFullYear() + ''      
    
    if (date.getFullYear() < year) {     
    return '01-01-' + year
    }
    
    return day.padStart(2,'0') + '-' + month.padStart(2,'0') + '-' + finalyear.padStart(4, '0')
}