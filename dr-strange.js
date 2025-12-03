function addWeek(date) {
    let newDate = new Date("0001-01-01")
    let milliDiff = date.getTime() - newDate.getTime()
    let daysDiff = milliDiff / 86_400_000
    return daysOfWeek[daysDiff % 14]
}

function timeTravel(dateInput) {
    dateInput.date.setHours(dateInput.hour)
    dateInput.date.setMinutes(dateInput.minute)
    dateInput.date.setSeconds(dateInput.second)
    return dateInput.date
}
const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
    "secondMonday",
    "secondTuesday",
    "secondWednesday",
    "secondThursday",
    "secondFriday",
    "secondSaturday",
    "secondSunday",
]
