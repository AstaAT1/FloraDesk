import { validateForm } from './validation.js'

const form = document.querySelector('#modal-form')
const cancel = document.querySelector('#cancel')
const modalTitle = document.querySelector('#modal-title')
const submitText = document.querySelector('#submit-text')
const addPlant = document.querySelector('#add-plant')

export function initCrud(plants, refresh) {
    let selectedPlant = null

    const cards = document.querySelector('#cards')
    const modal = document.querySelector('#form')

    cards.addEventListener('click', function (event) {
        const btn = event.target.closest('.edit-btn')

        if (!btn) {
            return
        }

        const id = btn.dataset.id

        selectedPlant = plants.find(plant => plant.id === id)

        if (!selectedPlant) {
            return
        }

        document.querySelector('#plant-name').value = selectedPlant.name
        document.querySelector('#scientific-name').value = selectedPlant.scientificName
        document.querySelector('#plant-category').value = selectedPlant.category
        document.querySelector('#exposition').value = selectedPlant.exposition
        document.querySelector('#watering').value = selectedPlant.watering
        document.querySelector('#quantity').value = selectedPlant.quantity
        document.querySelector('#price').value = selectedPlant.price
        document.querySelector('#plant-image').value = selectedPlant.image

        modalTitle.textContent = "Modifier une plante"
        submitText.textContent = "Enregistrer"
        modal.classList.remove('hidden')
    })
    addPlant.addEventListener('click', function () {
        selectedPlant = null
        form.reset()

        modalTitle.textContent = "Ajouter une plante"
        submitText.textContent = "Ajouter"
    })

    form.addEventListener('submit', function (event) {
        event.preventDefault()

        if (validateForm() === false) {
            return
        }
        let id = ""

        if (selectedPlant === null) {
            id = crypto.randomUUID()
        } else {
            id = selectedPlant.id
        }
        const newPlant = {
            id: id,
            name: document.querySelector('#plant-name').value.trim(),
            scientificName: document.querySelector('#scientific-name').value.trim(),
            category: document.querySelector('#plant-category').value,
            exposition: document.querySelector('#exposition').value.trim(),
            watering: document.querySelector('#watering').value.trim(),
            quantity: Number(document.querySelector('#quantity').value),
            price: Number(document.querySelector('#price').value),
            image: document.querySelector('#plant-image').value.trim()
        }

        if (selectedPlant === null) {
            plants.push(newPlant)
        } else {
            selectedPlant.name = newPlant.name
            selectedPlant.scientificName = newPlant.scientificName
            selectedPlant.category = newPlant.category
            selectedPlant.exposition = newPlant.exposition
            selectedPlant.watering = newPlant.watering
            selectedPlant.quantity = newPlant.quantity
            selectedPlant.price = newPlant.price
            selectedPlant.image = newPlant.image
        }
        selectedPlant = null
        refresh()
        form.reset()
        modal.classList.add('hidden')
    })
    cancel.addEventListener('click', function () {
        selectedPlant = null
        form.reset()
    })

}