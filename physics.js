function getAcceleration(obj) {
    if (typeof (obj.F / obj.m) == "number" && !isNaN(obj.F / obj.m)) {
        return obj.F / obj.m
    } else if (typeof (obj.Δv / obj.Δt) == "number" && !isNaN(obj.Δv / obj.Δt)) {
        return obj.Δv / obj.Δt
    } else if (typeof ((2 * obj.d) / (obj.t ** 2)) == "number"&& !isNaN((2 * obj.d) / (obj.t ** 2))) {
        return (2 * obj.d) / (obj.t ** 2)
    }else{
        return "impossible"
    }
}
console.log(getAcceleration({}))