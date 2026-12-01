import {plants} from './api.js'
import {setPlants , getPlants} from './storage.js'

let allPlants = getPlants()

if (allPlants === null) {
const saveData = await plants()
allPlants = saveData
setPlants(allPlants)
console.log(saveData)
}
console.log(allPlants)

