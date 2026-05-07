// Ejercicio clásico de programación que consiste realizar el test de lo siguiente:
// 
// Imprimir números del 1 al 100 con reglas específicas:
// -sustituir múltiplos de 3 por "Fizz",
// -múltiplos de 5 por "Buzz"
// -y los múltiplos de ambos (3 y 5) por "FizzBuzz"

import { fizzbuzz, fizzBuzzSerie } from './fizzbuzz.ts';
import {vi} from 'vitest';

// Abre el archivo de fizzbuzz a la vez que testeas:

describe('Given FizzBuzz function', () => {
    // Comenzamos por el primer caso
    describe('When it receive 3', () => {
        it('Then it should return Fizz', () => {
            // Arrange: 
            const input = 3;
            const expectedOutput = 'Fizz';
            // Act
            const result = fizzbuzz(input);
            // Assert
            expect(result).toBe(expectedOutput);
        });
    });
    describe('When it receive 9', () => {
        it('Then it should return Fizz', () => {
            // Arrange
            const input = 9;
            const expectedOutput = 'Fizz';
            // Act
            const result = fizzbuzz(input);
            // Assert
            expect(result).toBe(expectedOutput);
        });
    });
    describe('When it receive 15', () => {
        it('Then it should return FizzBuzz', () => {
            // Arrange
            const input = 15;
            const expectedOutput = 'FizzBuzz';
            // Act
            const result = fizzbuzz(input);
            // Assert
            expect(result).toBe(expectedOutput);
        });
    });
    describe('When it receive 10', () => {
        it('Then it should return Buzz', () => {
            // Arrange
            const input = 10;
            const expectedOutput = 'Buzz';
            // Act
            const result = fizzbuzz(input);
            // Assert
            expect(result).toBe(expectedOutput);
        });
    });
    describe('When it receive 1', () => {
        it('Then it should return 1', () => {
            // Arrange
            const input = 1;
            const expectedOutput = '1';
            // Act
            const result = fizzbuzz(input);
            // Assert
            expect(result).toBe(expectedOutput);
        });
    });
    describe('When it receive 13', () => {
        it('Then it should return 13', () => {
            // Arrange
            const input = 13;
            const expectedOutput = '13';
            // Act
            const result = fizzbuzz(input);
            // Assert
            expect(result).toBe(expectedOutput);
        });
    });
});

// Segundo bloque independiente del anterior,en él trabajaremos con fizzBuzzSerie 
// que proviene de nuestro código (en archivo fizzbuzz.ts)
describe('Given fizzBuzzSerie function', () => {
    describe('When its call with 10', () => {
        test('Then console.log wil be call 10 times', () => {
            // Arrange
            const limit = 10;
            // En esta ocasión espiaremos la función importando la función desde {vi} que proviene de vitest
            vi.spyOn(console, 'log').mockImplementation(() => {
                // Mockeamos la implementación de spyOn, esto sirve para que spyOn espíe la función que queremos 
                // pero no imprima los 10 console.log.
                // En la práctica se suelen intercambiar las formas de nombrarlos, mock, espía....
            }); 
            // Act
            fizzBuzzSerie(limit);
            // Assert
            expect(console.log).toHaveBeenCalledTimes(limit)
        });
    });
});
