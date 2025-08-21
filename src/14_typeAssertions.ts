
// Variable de tipo any con valor numérico
let valor: any = 12345;

// Aserción de tipo para tratarla como string
let longitud = (valor as string).length;

console.log(longitud); // Imprime undefined porque un número no tiene .length
