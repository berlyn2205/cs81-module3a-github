// Function 1: Greet a user
function greet(name) {
    return "Hello, " + name + "!";
}

// Function 2: Add two numbers
function add(a, b) {
    return a + b;
}

// Function 3: Check if a number is even
function isEven(num) {
    return num % 2 === 0;
}

// Function 4: Find the square of a number
function square(num) {
    return num * num;
}

// Function 5: Find the larger of two numbers
function findMax(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

// Test the functions
console.log(greet("Berlyn"));
console.log(add(5, 3));
console.log(isEven(8));
console.log(square(6));
console.log(findMax(10, 7));