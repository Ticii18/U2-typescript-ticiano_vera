class Car {
    make:String = "";

    drive(): void{
        console.log(`Driving a "${this.make}" `)
    }
}

const myCar = new Car();
myCar.make = "Toyota Supra mk4";
myCar.drive();
