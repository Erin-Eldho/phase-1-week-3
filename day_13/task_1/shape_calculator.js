let nextId = 1;

// Base Shape class
class Shape {
    constructor(name, colour) {
        this.id = nextId++;
        this.name = name;
        this.colour = colour;
    }
    describe() {
        return `${this.name} is ${this.colour}.`;
    }
    static compare(a, b) {
        if (a.area() > b.area()) {
            return a;
        } else if (b.area() > a.area()) {
            return b;
        } else {
            return null;
        }
    }
}

// Circle class
class Circle extends Shape {
    constructor(radius, name = "Circle", colour = "Red") {
        super(name, colour);
        this.radius = radius;
    }
    area() {
        return Math.PI * this.radius * this.radius;
    }
    perimeter() {
        return 2 * Math.PI * this.radius;
    }
    describe() {
        return `${super.describe()} Radius: ${this.radius}, Area: ${this.area().toFixed(2)}, Perimeter: ${this.perimeter().toFixed(2)}`;
    }
}

// Rectangle class
class Rectangle extends Shape {
    constructor(width, height, name = "Rectangle", colour = "Blue") {
        super(name, colour);
        this.width = width;
        this.height = height;
    }
    area() {
        return this.width * this.height;
    }
    describe() {
        return `${super.describe()} Width: ${this.width}, Height: ${this.height}, Area: ${this.area().toFixed(2)}`;
    }
}

// Triangle class
class Triangle extends Shape {
    constructor(base, height, name = "Triangle", colour = "Green") {
        super(name, colour);
        this.base = base;
        this.height = height;
    }
    area() {
        return (this.base * this.height) / 2;
    }
    describe() {
        return `${super.describe()} Base: ${this.base}, Height: ${this.height}, Area: ${this.area().toFixed(2)}`;
    }
}

// ShapeCollection class
class ShapeCollection {
    constructor() {
        this.shapes = [];
    }
    add(shape) {
        this.shapes.push(shape);
    }
    removeById(id) {
        this.shapes = this.shapes.filter(function (shape) {
            return shape.id !== id;
        });
    }
    getByType(type) {
        return this.shapes.filter(function (shape) {
            return shape.constructor.name === type;
        });
    }
    sortByArea() {
        return [...this.shapes].sort(function (a, b) {
            return a.area() - b.area();
        });
    }
    getTotalArea() {
        return this.shapes.reduce(function (total, shape) {
            return total + shape.area();
        }, 0);
    }
}

// Create shapes
const circle = new Circle(5);
const rectangle = new Rectangle(8, 4);
const triangle = new Triangle(6, 5);

// Display descriptions
console.log(circle.describe());
console.log(rectangle.describe());
console.log(triangle.describe());

// Compare shapes
const largerShape = Shape.compare(circle, rectangle);
console.log(
    "Larger shape:",
    largerShape ? largerShape.name : "Both have equal area"
);

// Create a collection
const collection = new ShapeCollection();
collection.add(circle);
collection.add(rectangle);
collection.add(triangle);

// Get shapes by type
console.log("Circles:", collection.getByType("Circle"));
console.log("Rectangles:", collection.getByType("Rectangle"));
console.log("Triangles:", collection.getByType("Triangle"));

// Sort shapes by area
console.log("Shapes sorted by area:", collection.sortByArea());

// Calculate total area
console.log("Total area:", collection.getTotalArea().toFixed(2));

// Remove a shape by ID
collection.removeById(circle.id);
console.log("After removing circle:", collection.shapes);

// Verify instanceof
console.log("Circle instanceof Shape:", circle instanceof Shape);
console.log("Rectangle instanceof Shape:", rectangle instanceof Shape);
console.log("Triangle instanceof Shape:", triangle instanceof Shape);

// Verify prototypes
console.log("Circle prototype:", Object.getPrototypeOf(circle));
console.log("Rectangle prototype:", Object.getPrototypeOf(rectangle));
console.log("Triangle prototype:", Object.getPrototypeOf(triangle));

// Verify constructor names
console.log("Circle constructor:", circle.constructor.name);
console.log("Rectangle constructor:", rectangle.constructor.name);
console.log("Triangle constructor:", triangle.constructor.name);
