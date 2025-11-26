function dogYears(planetName, dogAge) {
    let dogTimeOnEarth = (dogAge * 7) / 31557600
    switch (planetName) {
        case "earth": {
            return +dogTimeOnEarth.toFixed
        }
        case "mercury": {
            return +(dogTimeOnEarth * 0.2408467).toFixed
        }
        case "venus": {
            return +(dogTimeOnEarth * 0.61519726).toFixed
        }
        case "mars": {
            return +(dogTimeOnEarth * 1.8808158).toFixed
        }
        case "jupiter": {
            return +(dogTimeOnEarth * 11.862615).toFixed
        }
        case "saturn": {
            return +(dogTimeOnEarth * 29.447498).toFixed
        }
        case "uranus": {
            return +(dogTimeOnEarth * 84.016846).toFixed
        }
        case "neptune": {
            return +(dogTimeOnEarth * 164.79132).toFixed
        }
        
    }
}