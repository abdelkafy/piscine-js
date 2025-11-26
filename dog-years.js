function dogYears(planetName, dogAge) {
    let dogTimeOnEarth = (dogAge) / 31557600
    switch (planetName) {
        case "earth": {
            return +dogTimeOnEarth.toFixed(2)
        }
        case "mercury": {
            return +(dogTimeOnEarth * (1/0.2408467) * 7).toFixed(2)
        }
        case "venus": {
            return +(dogTimeOnEarth * (1/0.61519726) * 7).toFixed(2)
        }
        case "mars": {
            return +(dogTimeOnEarth * (1/1.8808158) * 7).toFixed(2)
        }
        case "jupiter": {
            return +(dogTimeOnEarth * (1/11.862615) * 7).toFixed(2)
        }
        case "saturn": {
            return +(dogTimeOnEarth * (1/29.447498) * 7).toFixed(2)
        }
        case "uranus": {
            return +(dogTimeOnEarth * (1/84.016846) * 7).toFixed(2)
        }
        case "neptune": {
            return +(dogTimeOnEarth * (1/164.79132) * 7).toFixed(2)
        }

    }
}
console.log(dogYears('mercury', 2134835688))