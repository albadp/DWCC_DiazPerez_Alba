/**
 * calcular (en principio) la cuspide y la base de la pirámide 
 * @param {*} fichas total de fichas
 * @param {*} index índice por el que se parte para calcular la cuspide
 * @returns base y cuspide
 */
function baseCuspide(fichas, index){
    if(fichas == index){
        return [index,index]
    }
    let sum = 0
    // No cambiar el indice para que este se convierta en la base
    let actualIndex = index
    while(sum < fichas){
        sum += sumarFichas(actualIndex)
        actualIndex ++
    }
    // por si al salir del bucle la suma es mayor a las fichas se hace recursivo
    if(sum > fichas){
        baseCuspide(fichas, index + 1)
    }
    return [actualIndex +1, index]
}

function sumarFichas(cuspide){
    return cuspide + (cuspide + 1)
}



const fichas = 28

console.log(baseCuspide(fichas, 1))
