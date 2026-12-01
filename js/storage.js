export function setPlants(plants) {
    localStorage.setItem('mydata', JSON.stringify(plants))
}
export function getPlants() {
    const saveData = localStorage.getItem('mydata')
    const plants = JSON.parse(saveData)
    return plants
}