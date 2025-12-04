function matchCron(str,date){
    let strdate= new Date(str)
    if (isNaN(strdate)){
        return false
    }
    return date.getTime()===strdate.getTime()
}
console.log(matchCron('* * * * 1', new Date('2020-06-01 00:00:00')));
