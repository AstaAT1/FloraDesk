import {plants} from './api.js'
import {setPlants , getPlants} from './storage.js'
import  {affiche} from './ui.js'
import {searchPlant} from './filters.js'


const inputSearch = document.querySelector('#search')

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
