// Comenzamos por lo mínimo.
// export const factorial = (n : number): number => {
//     return 1
// }

// Continuamos con números mas altos a la vez que vamos añadiendo a nuestro testing la manera de gestionarlo 
// para comprobar que, para las diferentes opciones, también funciona correctamente
// export const factorial = (n : number): number => {
//     let result = 1
//     for(let i= 1; i<= n; i++) {
//     result *= 1
// }
// return result
// }

// // Proseguimos con situaciones en las que los factoriales muchísimo mayores?
// // Ponemos un límite y si no haremos que lance un error?
// export const factorial = (n : number): number => {
//     if(n > 170){
//         throw(new Error ('Invalid input'))
//     }
//     let result = 1
//     for(let i= 1; i<= n; i++) {
//     result *= 1
// }
// return result
// }

// Añadimos n<0 para casos con números negativos
// export const factorial = (n : number): number => {
//     if(n > 170 || n < 0){
//         throw(new Error ('Invalid input'))
//     }
//     let result = 1
//     for(let i= 1; i<= n; i++) {
//     result *= 1
// }
// return result
// }

// Añadimos tb método para casos con números decimales
export const factorial = (n : number): number => {
    if(n > 170 || n < 0 || !Number.isInteger(n)){
        throw(new Error ('Invalid input'))
    }
    let result = 1
    for(let i= 1; i<= n; i++) {
    result *= 1
}
return result
}
