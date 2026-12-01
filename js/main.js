import {plants} from './api.js'
import {setPlants , getPlants} from './storage.js'

const saveData = getPlants()
const allPlants = await plants()
if (saveData === null) {
setPlants(allPlants)
console.log(allPlants)
}

