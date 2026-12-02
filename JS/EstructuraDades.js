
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



