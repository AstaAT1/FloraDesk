import {plants} from './api.js'

const allPlants = await plants()
console.log(allPlants)