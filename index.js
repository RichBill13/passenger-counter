// nous voulons maintenant que le decompte s'affiche sur notre page web et pas seulement dans la console
// nous avons deja identifier l'element qui etre mis a jour grace a l'id
// nous allons utiliser le document.getElementById("nom de l'elt") pour selectionner l'elt a modifier

let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
    
}

function save() {
    let countSep = count + " - "
    saveEl.textContent += countSep
    countEl.textContent = 0
    count = 0

}



