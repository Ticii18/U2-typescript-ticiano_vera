class Car {
    constructor(private make: string){
        make = this.make
    }

    getMake(){
        console.log(`${this.make}`)
    }
}

const myCar = new Car("Toyota Supra mk4")

myCar.getMake()
