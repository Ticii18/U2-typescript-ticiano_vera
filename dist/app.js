"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    make = "";
    drive() {
        console.log(`Driving a "${this.make}" `);
    }
}
const myCar = new Car();
myCar.make = "Toyota Supra mk4";
myCar.drive();
//# sourceMappingURL=app.js.map