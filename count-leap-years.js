function countLeapYears(date){
    let year=date.getFullYear()
    let count =0
    while (year>1){
        year--
        if (year%400===0 || (year%4===0 && year%100!==0)){
            count++
        }
    }
    return count
}