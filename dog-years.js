function dogYears(planetName, dogAge) {
    let dogTimeOnEarth = (dogAge * 7) / 31557600
    switch (planetName) {
        case "earth": {
            return +dogTimeOnEarth.toFixed(2)
        }
        case "mercury": {
            return +(dogTimeOnEarth * 0.2408467).toFixed(2)
        }
        case "venus": {
            return +(dogTimeOnEarth * 0.61519726).toFixed(2)
        }
        case "mars": {
            return +(dogTimeOnEarth * 1.8808158).toFixed(2)
        }
        case "jupiter": {
            return +(dogTimeOnEarth * 11.862615).toFixed(2)
        }
        case "saturn": {
            return +(dogTimeOnEarth * 29.447498).toFixed(2)
        }
        case "uranus": {
            return +(dogTimeOnEarth * 84.016846).toFixed(2)
        }
        case "neptune": {
            return +(dogTimeOnEarth * 164.79132).toFixed(2)
        }
        
    }
}
