
export async function plants() {
    try{
        const url = '/data/plants.json'
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`)
        }
        const data = await response.json()
        console.log(data);
        return data.plants
    }
    catch(error){
         console.log(error.message);
    }
}  