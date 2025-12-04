function matchCron(str, date) {
    let splited = str.split(" ")
    let minute = (splited[0] == "*" || splited[0] == date.getMinutes())
    let hour = (splited[1] == "*" || splited[1] == date.getHours())
    let year = (splited[2] == "*" || splited[2] == date.getFullYear())
    let month = (splited[3] == "*" || splited[3] == date.getMonth() + 1)
    let day = (splited[4] == "*" || splited[4] == date.getDate())
    return minute && hour && day && month && year
}
