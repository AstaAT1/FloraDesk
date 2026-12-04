
export async function plants() {
    try {
        const url = '/data/plants.json'
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`)
        }
        const data = await response.json()
        console.log(data);
        return data.plants
    }
    catch (error) {
        console.log(error.message);
    }
}
export async function getCoordinates(city) {
    try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`

        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`)
        }

        const data = await response.json()

        if (!data.results || data.results.length === 0) {
            throw new Error("Ville introuvable")
        }
        console.log(data.results)

        const coordinates = {
            latitude: data.results[0].latitude,
            longitude: data.results[0].longitude
        }

        return coordinates

    } catch (error) {
        throw error
    }
}

export async function getWeather(latitude, longitude) {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&daily=precipitation_sum&forecast_days=1&timezone=auto`

        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`)
        }

        const data = await response.json()
        console.log(data);
        

        const weather = {
            temperature: data.current.temperature_2m,
            windSpeed: data.current.wind_speed_10m,
            precipitation: data.daily.precipitation_sum[0]
        }

        return weather

    } catch (error) {
        throw error
    }
}