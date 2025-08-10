class Rectangle {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    public getWidth(): number {
        return this.width;
    }

    public setWidth(width: number): void {
        this.width = width;
    }

    public getHeight(): number {
        return this.height;
    }

    public setHeight(height: number): void {
        this.height = height;
    }

    public calculateArea(): number {
        return this.width * this.height;
    }

    public calculatePerimeter(): number {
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