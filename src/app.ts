enum Color {
    Red,
    Green,
    Blue
}

function Colores(color: string) {
    const colorLower = color.toLowerCase();
    if (colorLower === "red") {
        console.log(Color.Red);
    } else if (colorLower === "green") {
        console.log(Color.Green);
    } else if (colorLower === "blue") {
        console.log(Color.Blue);
    } else {
        console.log("Color no reconocido");
    }
}

console.log(Color[Color.Red]);