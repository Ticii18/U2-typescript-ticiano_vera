"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    make;
    constructor(make) {
        this.make = make;
    }
    drive() {
        console.log(`Driving a "${this.make}" `);
    }
}
const myCar = new Car("Toyota Supra mk4");
myCar.drive();
//# sourceMappingURL=8_clasesConstructor.js.map