export function searchPlant(arr , plant) {
        const search = arr.filter(p => p.name.toLowerCase().includes(plant.toLowerCase()) ||p.scientificName.toLowerCase().includes(plant.toLowerCase()) )
        return search
}
export function filterByCategory(plants, category) {
    if (category === "all") {
        return plants
    }
    else{
    const filtercategoty = plants.filter(function (plant) {
        return category === plant.category
        
    }    

)
    return filtercategoty
    }

}