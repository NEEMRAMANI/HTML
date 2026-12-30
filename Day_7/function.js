// -   [ ] Write a function that adds two numbers.
function add(a, b) {
    return a + b;
}

let results = add(10, 20);

console.log("Addition = " + results);

//number of squre

function square(num) {
    return num * num;
}

let result = square(5);

console.log("Square = " + result);

//prime

function prime(num) {
    if (num <= 1) {
        return "Not Prime";
    }

    for (let i = 2; i < num; i++) {

        if (num % i == 0) {
            return "Not Prime";
        }
    }

    return "Prime Number";
}

console.log(prime(7));

//celsius

function temperature(celsius) {

    let fahrenheit = (celsius * 9 / 5) + 32;

    return fahrenheit;
}

console.log("Fahrenheit = " + temperature(30));

//1normal
function add(a, b) {
    return a + b;
}

//1arrows

let addition = (a, b) => {
    return a + b;
};

console.log(addition(10, 20));

//2normal

function square(num) {
    return num * num;
}

//2arrows

let squareNumber = (num) => {
    return num * num;
};

console.log(squareNumber(6));

//callback aargyument

function display(result) {

    console.log("Your Result = " + result);

}

function calculate(a, b, callback) {

    let sum = a + b;

    callback(sum);

}

calculate(10, 20, display);

//largest

function largest(a, b, c, d, e) {

    let max = a;

    if (b > max) {
        max = b;
    }

    if (c > max) {
        max = c;
    }

    if (d > max) {
        max = d;
    }

    if (e > max) {
        max = e;
    }

    return max;
}

console.log("Largest Number = " + largest(10, 50, 30, 90, 20));