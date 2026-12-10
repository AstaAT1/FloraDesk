const form = document.querySelector('#modal-form')

const inputName = document.querySelector('#plant-name')
const inputScientific = document.querySelector('#scientific-name')
const inputCategory = document.querySelector('#plant-category')
const inputExposition = document.querySelector('#exposition')
const inputWatering = document.querySelector('#watering')
const inputQuantity = document.querySelector('#quantity')
const inputPrice = document.querySelector('#price')
const inputImage = document.querySelector('#plant-image')

const nameError = document.querySelector('#name-error')
const scientificError = document.querySelector('#scientific-error')
const categoryError = document.querySelector('#category-error')
const expositionError = document.querySelector('#exposition-error')
const wateringError = document.querySelector('#watering-error')
const quantityError = document.querySelector('#quantity-error')
const priceError = document.querySelector('#price-error')
const imageError = document.querySelector('#image-error')
const formStatus = document.querySelector('#form-status')

// Regex
const regexName = /^[a-zA-ZÀ-Ÿ\s]{3,30}$/
const regexText = /^[a-zA-ZÀ-Ÿ\s-]{2,40}$/
const regexQuantity = /^\d+$/
const regexPrice = /^\d+(\.\d+)?$/
const regexImage = /^https?:\/\/[^\s"'<>]+$/

export function validateForm() {

    const name = inputName.value.trim()
    const scientificName = inputScientific.value.trim()
    const category = inputCategory.value
    const exposition = inputExposition.value.trim()
    const watering = inputWatering.value.trim()
    const quantity = inputQuantity.value.trim()
    const price = inputPrice.value.trim()
    const image = inputImage.value.trim()

    // Validation Name
    if (regexName.test(name) === false) {
        nameError.textContent = "Veuillez saisir un nom valide."
    } else {
        nameError.textContent = ""
    }

    // Validation Scientific Name
    if (regexName.test(scientificName) === false) {
        scientificError.textContent = "Veuillez saisir un nom scientifique valide."
    } else {
        scientificError.textContent = ""
    }

    // Validation Category
    if (category === "") {
        categoryError.textContent = "Veuillez sélectionner une catégorie."
    } else {
        categoryError.textContent = ""
    }

    // Validation Exposition
    if (regexText.test(exposition) === false) {
        expositionError.textContent = "Veuillez saisir une exposition valide."
    } else {
        expositionError.textContent = ""
    }

    // Validation Watering
    if (regexText.test(watering) === false) {
        wateringError.textContent = "Veuillez saisir un arrosage valide."
    } else {
        wateringError.textContent = ""
    }

    // Validation Quantity
    if (regexQuantity.test(quantity) === false) {
        quantityError.textContent = "Veuillez saisir une quantité valide."
    } else {
        quantityError.textContent = ""
    }

    // Validation Price
    if (regexPrice.test(price) === false || Number(price) <= 0) {
        priceError.textContent = "Le prix doit être supérieur à 0."
    } else {
        priceError.textContent = ""
    }

    // Validation Image
    if (regexImage.test(image) === false) {
        imageError.textContent = "Veuillez saisir une URL valide."
    } else {
        imageError.textContent = ""
    }

    // Validation globale
    if (regexName.test(name) && regexName.test(scientificName) && category !== "" && regexText.test(exposition) && regexText.test(watering) && regexQuantity.test(quantity) && regexPrice.test(price) && Number(price) > 0 && regexImage.test(image)) {
        formStatus.textContent = "Formulaire validé avec succès."
        formStatus.className = "text-green-400 text-sm text-center"
        return true
    } else {
        formStatus.textContent = "Veuillez corriger les erreurs."
        formStatus.className = "text-red-400 text-sm text-center"
        return false
    }
    
}