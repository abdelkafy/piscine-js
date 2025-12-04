function matchCron(str, date) {
    let splited = str.split(" ")
    let minute = (splited[0] == "*" || splited[0] == date.getMinutes())
    let hour = (splited[1] == "*" || splited[1] == date.getHours())
    let day = (splited[2] == "*" || splited[2] == date.getDate())
    let month = (splited[3] == "*" || splited[3] == date.getMonth() + 1)
    let year = (splited[4] == "*" || splited[4] == date.getFullYear())
    return minute && hour && day && month && year
}
