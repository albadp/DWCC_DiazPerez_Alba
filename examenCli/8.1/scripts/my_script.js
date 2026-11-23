

function personasExpulsadas(fila){
    let expulsados = 0
    for(let i = 1; i < (fila.length+1); i++){
        if(fila[i] < fila[i-1]){
            expulsados++
        }
    }
    return expulsados
}

const filaMal = [1,4,3,2,5,7,6]
const filaBien = [2,3,6,7,9]

let mensajeFilaMal = personasExpulsadas(filaMal) != 0 ? 
    "Se expulsaron " + personasExpulsadas(filaMal) + " personas de la fila" : "No se expulsaron personas de la fila"
let mensajeFilaBien = personasExpulsadas(filaBien) != 0 ? 
    "Se expulsaron " + personasExpulsadas(filaBien) + " personas de la fila" : "No se expulsaron personas de la fila"
console.log (mensajeFilaMal)
console.log("____________________________")
console.log (mensajeFilaBien)
