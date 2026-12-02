import {plants} from './api.js'
import {setPlants , getPlants} from './storage.js'
import  {affiche} from './ui.js'
import {searchPlant , filterByCategory , sortPlants} from './filters.js'
import { price , stock , reference } from './dashboard.js'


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
affiche(allPlants)
console.log(allPlants)





totalReferences.textContent = reference(allPlants)
totalStock.textContent = stock(allPlants)
totalValue.textContent = `${price(allPlants)} DH`


