function matchCron(str,date){
    let strdate= new Date(str)
    if (isNaN(strdate)){
        return false
    }
    return date.getTime()===strdate.getTime()
}