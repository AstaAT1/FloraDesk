import {plants} from './api.js'
import { displayWeather , initWeather} from './weather.js'
import {setPlants , getPlants} from './storage.js'
import  {affiche} from './ui.js'
import {searchPlant , filterByCategory , sortPlants} from './filters.js'
import { price , stock , reference } from './dashboard.js'
import { initCrud } from './crud.js'
import { exportCSV } from './csv.js'


const inputSearch = document.querySelector('#search')
const selectCategory = document.querySelector('#category')
const totalReferences = document.querySelector('#total-references')
const totalStock = document.querySelector('#total-stock')
const totalValue = document.querySelector('#total-value')
const selectSort = document.querySelector('#sort')



function applyFilters() {
    const textSearch = inputSearch.value
    const category = selectCategory.value
    const sortValue = selectSort.value

    let result = searchPlant(allPlants, textSearch)
    result = filterByCategory(result, category)
    result = sortPlants(result, sortValue)

    affiche(result)
}
inputSearch.addEventListener('input', applyFilters)
selectCategory.addEventListener('change', applyFilters)
selectSort.addEventListener('change', applyFilters)



let allPlants = getPlants()

if (allPlants === null) {
const saveData = await plants()
allPlants = saveData
setPlants(allPlants)
console.log(saveData)
}

console.log(allPlants)





function updateData() {
    totalReferences.textContent = reference(allPlants)
    totalStock.textContent = stock(allPlants)
    totalValue.textContent = `${price(allPlants)} DH`
}

function refresh() {
    setPlants(allPlants)
    applyFilters()
    updateData()
}
applyFilters()
updateData()
initCrud(allPlants, refresh)

displayWeather("Safi")
initWeather()

const exportButton = document.querySelector('#export-csv')

exportButton.addEventListener('click', function () {
    exportCSV(allPlants)
})