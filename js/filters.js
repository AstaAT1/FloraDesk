export function searchPlant(arr, plant) {
    const search = arr.filter(p => p.name.toLowerCase().includes(plant.toLowerCase()) || p.scientificName.toLowerCase().includes(plant.toLowerCase()))
    return search
}
export function filterByCategory(plants, category) {
    if (category === "all") {
        return plants
    }
    else {
        const filtercategoty = plants.filter(function (plant) {
            return category === plant.category

        }
        )
        return filtercategoty
    }

}

export function sortPlants(plants, sort) {
    const copy = [...plants]

    if (sort === "name-asc") {
        copy.sort((a, b) => a.name.localeCompare(b.name))
    }
    else if (sort === "name-desc") {
        copy.sort((a, b) => b.name.localeCompare(a.name))
    }
    else if (sort === "price-asc") {
        copy.sort((a, b) => a.price - b.price)
    }
    else if (sort === "price-desc") {
        copy.sort((a, b) => b.price - a.price)
    }
    else if (sort === "quantity-asc") {
        copy.sort((a, b) => a.quantity - b.quantity)
    }
    else if (sort === "quantity-desc") {
        copy.sort((a, b) => b.quantity - a.quantity)
    }
    return copy
}