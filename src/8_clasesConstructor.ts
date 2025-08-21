class Car {
    make:String;

    constructor(make:String){
        this.make = make;
    }

    drive(): void{
        console.log(`Driving a "${this.make}" `)
    }
}

const myCar = new Car("Toyota Supra mk4")

myCar.drive();