"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    #make = "";
    drive() {
        console.log(`Driving a "${this.#make}" `);
    }
    getMake() {
        return this.#make;
    }
}
//# sourceMappingURL=9_clasePrivada.js.map