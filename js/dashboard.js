export function reference(arr) {
    const newarr = arr.filter(p => p.quantity > 0)
    const total = newarr.length
    return total 
}
export function stock(arr) {
    const total = arr.reduce((acc, plant) => {
    return acc + plant.quantity;
}, 0);
return total

}

export function price(arr) {
    const total = arr.reduce((acc, plant) => {
    return acc + (plant.price * plant.quantity);
}, 0);
return total
}

// -------------------------- //
















const plants = [
    { name: "Rose", quantity: 3, price: 20 },
    { name: "Menthe", quantity: 15, price: 30 },
    { name: "Lavande", quantity: 5, price: 25 },
    { name: "Basilic", quantity: 2, price: 10 }
]
function criticalStockValue(plants) {
    const filterQuantity = plants.filter(p => p.quantity <= 5)
    const total = filterQuantity.reduce((acc , plant) => {
        return acc + (plant.price * plant.quantity)
    }, 0)
    return total
}