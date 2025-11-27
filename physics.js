function getAcceleration(obj) {
    if (typeof (obj.F / obj.m) == "number") {
        return obj.F / obj.m
    } else if (typeof (obj.Δv / obj.Δt) == "number") {
        return obj.Δv / obj.Δt
    } else if (typeof ((2 * obj.d) / (obj.t ** 2)) == "number") {
        return (2 * obj.d) / (obj.t ** 2)
    }else{
        return "impossible"
    }

}