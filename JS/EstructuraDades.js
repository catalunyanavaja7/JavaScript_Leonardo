
console.log("Ejercicio 1")

function Ej1(aNumeros) {


    for (let i = 0; i < 5; i++) {
        aNumeros[i] = (Math.random() * 10).toFixed(0)
        aNumeros[i] = Number(aNumeros[i])
    }
    console.log("Numeros aleatorios: " + aNumeros)

    console.log("Numeros ordenados: " + aNumeros.sort((a, b) => a - b))

    console.log("Primer valor: " + aNumeros[0])
    console.log("Ultimo valor: " + aNumeros.pop())

    return aNumeros
}

let aNumeros = []

Ej1(aNumeros)

console.log("Ejercicio 2")

function Ej2(aNumeros) {
    let aLetras = ["Hola", "adioos"]
    console.log("Array de letras: " + aLetras)
    aLetras.push(...aNumeros)
    console.log("Array conjunta: " + aLetras)



}

Ej2(aNumeros)

console.log("Ejercicio 3")

function Ej3() {
    let array1 = [1, 2, 3, 4]
    let array2 = [3, 4, 5, 6]
    let resultado = []

    for (let i = 0; i < array1.length; i++) {
        resultado.push(array1[i])
    }

    for (let i = 0; i < array2.length; i++) {
        if (!resultado.includes(array2[i])) {
            resultado.push(array2[i])
        }
    }

    console.log(resultado)
}

Ej3()

// No entiendo el ejercicio 4, ya prohibe duplicados

console.log("Ejercicio 5")

function Ej5() {
    let numeros = [1, 3, 6]

    let nuevo = numeros.map(function (numero) {
        return numero ** 3
    })

    console.log(nuevo)
}

Ej5()

console.log("Ejercicio 6")

function Ej6() {
    let palabras = ["calabaza", "alambra", "casa", "ciudad", "vecino"]
    let nueva = []

    for (let i = 0; i < palabras.length; i++) {

        let cantidad = palabras[i].split("a").length - 1

        if (cantidad > 1) {
            nueva.push(palabras[i])
        }

    }

    console.log(nueva)
}

Ej6()

// Ejercicio 7 - No me deja

function Ej8(palabra) {
    let aPalabra = []

    for (let i = 0; i < palabra.length; i++) {
        aPalabra.push(palabra[i])

    }

    console.log("Array de la palabra: " + aPalabra)

    let pal = true

    for (let i = 0; i < aPalabra.length; i++) {
        let caracter = aPalabra.pop()

        if (caracter !== palabra[i]) {
            pal = false
        }
    }

    if (pal) {
        console.log("Es palindrom")
    } else {
        console.log("No es palindrom")
    }



}

Ej8("radar")

