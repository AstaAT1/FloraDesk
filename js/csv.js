export function exportCSV(plants) {

    const headers = "ID;Nom;Nom scientifique;Catégorie;Exposition;Arrosage;Quantité;Prix (DH);Image"

    const escapeCSV = value => {
        let text = String(value ?? "")

        if (/^\s*[=+\-@]/.test(text)) {
            text = "'" + text
        }

        return `"${text.replaceAll('"', '""')}"`
    }

    const rows = plants.map(plant => [
        plant.id, plant.name, plant.scientificName,
        plant.category, plant.exposition, plant.watering,
        plant.quantity, plant.price, plant.image
    ].map(escapeCSV).join(";"))

    const csv = [headers, ...rows].join("\r\n")

    const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" })
    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")
    link.href = url
    link.download = "FloraDesk-inventaire.csv"

    link.click()

    setTimeout(() => URL.revokeObjectURL(url), 1000)
}