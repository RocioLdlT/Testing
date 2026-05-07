// COMENZAMOS por definir la función de manera sencilla
// export const fizzbuzz = (n: number): string => {
//     if (n === 3) {
//         return 'Fizz';
//     } else {
//         return 'Buzz';
//     }
// };

export const fizzbuzz = (n: number): string => {
    const responses: [string, string, string] = ['Fizz', 'Buzz', 'FizzBuzz'];
    if (n%3 === 0 && n%5===0) {
        return responses[2];
    }else if (n%3 === 0) { // Si no da 3 o múltiples de 3, % es el resto de la división dará 0.
        return responses[0];
    } else if (n % 5=== 0) {
        return responses[1];
    } else{
        return n.toString()
    }
};


// Segundo bloque, segunda función para fizzBuzz.test.ts
export const fizzBuzzSerie = (limit=100): void => {
    for (let i = 0; i< limit; i++) {
        console.log(fizzbuzz(i))
    }
}
