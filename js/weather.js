import { getCoordinates, getWeather } from './api.js'

const temperature = document.querySelector('#temperature')
const windSpeed = document.querySelector('#wind-speed')
const precipitation = document.querySelector('#precipitation')
const weatherCity = document.querySelector('#weather-city')
const weatherContent = document.querySelector('#weather-content')
const weatherAdvice = document.querySelector('#weather-advice')
const weatherForm = document.querySelector('#weather-form')
const cityInput = document.querySelector('#city-input')
const weatherLoader = document.querySelector('#weather-loader')
const weatherError = document.querySelector('#weather-error')

export async function displayWeather(city) {
    try {
        weatherLoader.classList.remove('hidden')
        weatherError.classList.add('hidden')
        weatherContent.classList.add('hidden')

        const coordinates = await getCoordinates(city)

        const weather = await getWeather(
            coordinates.latitude,
            coordinates.longitude
        )

        temperature.textContent = weather.temperature
        windSpeed.textContent = weather.windSpeed
        precipitation.textContent = weather.precipitation
        weatherCity.textContent = city

        if (weather.precipitation > 0) {
            weatherAdvice.textContent = "Réduisez l'arrosage des plantes extérieures."
        } else if (weather.temperature >= 30) {
            weatherAdvice.textContent = "Surveillez l'hydratation des plantes."
        } else if (weather.windSpeed >= 40) {
            weatherAdvice.textContent = "Protégez les plantes fragiles du vent."
        } else if (weather.temperature <= 5) {
            weatherAdvice.textContent = "Protégez vos plantes du froid."
        } else {
            weatherAdvice.textContent = "Conditions favorables pour vos plantes."
        }

        weatherContent.classList.remove('hidden')

    } catch (error) {
        weatherError.textContent = error.message
        weatherError.classList.remove('hidden')

    } finally {
        weatherLoader.classList.add('hidden')
    }
}
export function initWeather() {
    weatherForm.addEventListener('submit', function (event) {
        event.preventDefault()

        const city = cityInput.value.trim()

        if (city === "") {
            return
        }

        displayWeather(city)
    })
}