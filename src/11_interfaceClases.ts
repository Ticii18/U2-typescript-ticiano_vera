interface Shape{
    area(): number;

}

class Circle implements Shape{
    Radio: number;

    constructor(Radio: number){
        this.Radio = Radio;
    }

    area(): number {
        return Math.PI * this.Radio * this.Radio;
    }
}

const circle = new Circle(10);
console.log(circle.area());