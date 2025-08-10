"use strict";
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width;
    }
    setWidth(width) {
        this.width = width;
    }
    getHeight() {
        return this.height;
    }
    setHeight(height) {
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return 2 * (this.width + this.height);
    }
}
const rectangle = new Rectangle(5, 10);
console.log(`Chiều rộng: ${rectangle.getWidth()}`);
console.log(`Chiều dài: ${rectangle.getHeight()}`);
console.log(`Diện tích: ${rectangle.calculateArea()}`);
console.log(`Chu vi: ${rectangle.calculatePerimeter()}`);
rectangle.setWidth(8);
rectangle.setHeight(12);
console.log("\nSau khi cập nhật kích thước:");
console.log(`Chiều rộng: ${rectangle.getWidth()}`);
console.log(`Chiều dài: ${rectangle.getHeight()}`);
console.log(`Diện tích: ${rectangle.calculateArea()}`);
console.log(`Chu vi: ${rectangle.calculatePerimeter()}`);
