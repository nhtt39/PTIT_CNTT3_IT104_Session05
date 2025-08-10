"use strict";
class Vehicle1 {
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    displayInfo() {
        console.log(`ID: ${this.id}, Name: ${this.name}, Year: ${this.year}, Company: ${this.company}`);
    }
}
const vehicle = new Vehicle1(1, "Sh mdoe", 2020, "Honda");
vehicle.displayInfo();
