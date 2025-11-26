function dogYears(planetName, dogAge) {
    let dogTimeOnEarth = (dogAge * 7) / 31557600
    switch (planetName) {
        case "earth": {
            return dogTimeOnEarth
        }
        case "mercury": {
            return dogTimeOnEarth * 0.2408467
        }
        case "venus": {
            return dogTimeOnEarth * 0.61519726
        }
        case "mars": {
            return dogTimeOnEarth * 1.8808158
        }
        case "jupiter": {
            return dogTimeOnEarth * 11.862615
        }
        case "saturn": {
            return dogTimeOnEarth * 29.447498
        }
        case "uranus": {
            return dogTimeOnEarth * 84.016846
        }
        case "neptune": {
            return dogTimeOnEarth * 164.79132
        }
        
    }
}