import {plants} from './api.js'
import {setPlants , getPlants} from './storage.js'
import  {affiche} from './ui.js'
import {searchPlant , filterByCategory} from './filters.js'
import { price , stock , reference } from './dashboard.js'


const inputSearch = document.querySelector('#search')
const selectCategory = document.querySelector('#category')
const totalReferences = document.querySelector('#total-references')
const totalStock = document.querySelector('#total-stock')
const totalValue = document.querySelector('#total-value')



let allPlants = getPlants()

if (allPlants === null) {
const saveData = await plants()
allPlants = saveData
setPlants(allPlants)
console.log(saveData)
}
affiche(allPlants)
console.log(allPlants)

inputSearch.addEventListener('input' , function () {
    const textSearch = inputSearch.value
   const search = searchPlant(allPlants , textSearch)
   affiche(search)
})

selectCategory.addEventListener('change' , function () {
    const selectValue = selectCategory.value
    const categoryPlants = filterByCategory(allPlants, selectValue)
    affiche(categoryPlants)
})

totalReferences.textContent = reference(allPlants)
totalStock.textContent = stock(allPlants)
totalValue.textContent = `${price(allPlants)} DH`


