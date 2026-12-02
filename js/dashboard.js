export function reference(arr) {
    const total = arr.length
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