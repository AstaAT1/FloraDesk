const cards = document.querySelector('#cards')
const addPlant = document.querySelector('#add-plant')
const modal = document.querySelector('#form')
const cancel = document.querySelector('#cancel')
const submit = document.querySelector('#submit')


addPlant.addEventListener('click', function () {
    modal.classList.remove('hidden')
})

cancel.addEventListener('click', function () {
    modal.classList.add('hidden')
})

export function affiche(plants) {
    if (plants.length === 0) {
        cards.innerHTML = `
            <div class="w-full flex items-center justify-center
                        bg-[#f9f9fc1d] border border-[#f9f9fc32]
                        rounded-2xl p-8 text-white">
                <p class="text-center text-lg font-medium">
                    Aucune plante trouvée.
                </p>
            </div>
        `
        return
    }
    cards.innerHTML = plants.map(function (plant) {
        return ` 
        <div class="plant-card flex flex-col gap-3 p-3
            w-full md:w-[48%] xl:w-[24%]
            bg-[#f9f9fc1d] border border-[#f9f9fc32]
            rounded-2xl text-white">

    <!-- Image -->
    <div class="relative">
        <img src="${plant.image}"
             alt="${plant.name}"
             class="w-full h-44 object-cover rounded-xl">

        <span class="absolute top-2 left-2 bg-[#173b25]
                     text-white text-xs px-3 py-1 rounded-full">
            ${plant.category}
        </span>
    </div>

    <!-- Plant Name -->
    <div class="flex flex-col gap-1">
        <h2 class="text-lg font-bold">
            ${plant.name}
        </h2>

        <p class="text-sm text-white/60">
            ${plant.scientificName}
        </p>
    </div>

    <!-- Plant Details -->
    <div class="flex flex-col gap-2 text-sm">

        <div class="flex items-center gap-2">
            <i class="fa-solid fa-sun text-yellow-300"></i>
            <span>${plant.exposition}</span>
        </div>

        <div class="flex items-center gap-2">
            <i class="fa-solid fa-droplet text-sky-300"></i>
            <span>${plant.watering}</span>
        </div>

    </div>

    <!-- Price & Stock -->
    <div class="flex flex-col gap-2 border-t border-white/15 pt-3">

        <div class="flex items-center justify-between">

            <span class="text-[#b6ed84] text-xl font-bold">
                ${plant.price} DH
            </span>

            <span class="text-sm">
                Stock : ${plant.quantity}
            </span>

        </div>

        ${plant.quantity <= 5 ? `
    <div class="flex items-center gap-2 bg-red-500/10
                border border-red-400/30 text-red-300
                rounded-lg p-2 text-sm">

        <i class="fa-solid fa-triangle-exclamation"></i>
        Stock critique

    </div>
    ` : ""}

    </div>

    <!-- Actions -->
    <div class="flex flex-col flex-1 justify-end">
        <div class="flex gap-2">

            <button type="button"
                    data-id="${plant.id}"
                    class="edit-btn flex flex-1 items-center
                           justify-center gap-2 py-2 rounded-lg
                           bg-white/10 border border-white/20
                            text-sm cursor-pointer">

                <i class="fa-solid fa-pen"></i>
                Modifier

            </button>

            <button type="button"
                    data-id="${plant.id}"
                    class="delete-btn flex flex-1 items-center
                           justify-center gap-2 py-2 rounded-lg
                           bg-red-500/10 border border-red-400/30
                           text-red-300 text-sm cursor-pointer">

                <i class="fa-solid fa-trash"></i>
                Supprimer

            </button>

                    <button type="button"
                    data-id="${plant.id}" 
                    ${plant.fav ? false : true}
                    
                    class="fav-btn flex flex-1 items-center
                           justify-center gap-2 py-2 rounded-lg
                           bg-blue-500/10 border border-blue-400/30
                           text-blue-300 text-sm cursor-pointer">

                favorite

            </button>

        </div>
    </div>

</div>
        `
    }).join("")
}