import {
    describe,
    test,
    expect,
    beforeAll,
    afterAll,
    beforeEach,
    afterEach,
} from 'vitest';
import { add } from './sample.ts';

describe('Add function test', () => {
    //describe, como su propio nombre indica, lo que queremos comprobar con un pequeño texto
    beforeAll(() => {
        //
    });
    afterAll(() => {
        //
    });
    beforeEach(() => {
        //
    });
    afterEach(() => {
        //
    });

    test('should add 2 and 3 correctly returning 5', () => {
        // con test indicamos exactamente lo que queremos testear y desarrollaremos el switch
        const result = add(2, 3);
        expect(result).toBe(5); // En node utilizamos "assert" pero en vitest usaremos "expect" seguido de un .toBE (viene a decir "esperamos que sea...x cosa")
    });


    // Una forma de describir los test es desglosar lo que realiza en función de lo que vayas testeando.
    describe('When adding 2 and 3', () => {
        test('Then it should return 5', () => {
            const result = add(20, 3);
            expect(result).toBe(23);
        });
    });

    // Una tercera forma
    test('it should add 20 and 3 correctly returning 23', () => {
        // Arrange
        // Act
        // Assert
    })
});
