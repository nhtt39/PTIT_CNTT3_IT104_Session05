"use strict";
class Vehicle {
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    displayInfo() {
        console.log(`Vehicle: ${this.name}, Year: ${this.year}, Company: ${this.company}`);
    }
}
const vehicle1 = new Vehicle("Mec", 2021, "Mecerdes");
const vehicle2 = new Vehicle("Sh mdoe", 2022, "Honda");
vehicle1.displayInfo();
vehicle2.displayInfo();
