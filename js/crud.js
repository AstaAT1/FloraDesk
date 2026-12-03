import { validateForm } from './validation.js'

const form = document.querySelector('#modal-form')

export function initCrud(plants , refresh) {

    form.addEventListener('submit', function (event) {
        event.preventDefault()

        if (validateForm() === false) {
            return
        }

        const newPlant = {
            id: crypto.randomUUID(),
            name: document.querySelector('#plant-name').value.trim(),
            scientificName: document.querySelector('#scientific-name').value.trim(),
            category: document.querySelector('#plant-category').value,
            exposition: document.querySelector('#exposition').value.trim(),
            watering: document.querySelector('#watering').value.trim(),
            quantity: Number(document.querySelector('#quantity').value),
            price: Number(document.querySelector('#price').value),
            image: document.querySelector('#plant-image').value.trim()
        }
        console.log(newPlant.price)
console.log(newPlant.quantity)
console.log(newPlant.price * newPlant.quantity)
        plants.push(newPlant)
        refresh()
        form.reset()
        document.querySelector('#form').classList.add('hidden')
    })

}