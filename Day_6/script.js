// Topic:-1
console.log("Name: Neem Ramani");
console.log("Course: Diploma Computer Engineering");
console.log("Date: 30/12/2026");

console.log("Language!");
console.log("HTML");
console.log("CSS");
console.log("Javascript");
console.log("Booystrep");

// A single line comment  
console.log("Single Line Commet!");

/* A multi line comment.  
It will not . 
execut code */  

console.log("Multiline Line Commet");

//  Find and fix syntext error
// console.log("Ramani Neem"

console.log("Ramani Neem");

// Topic:-2


// 1. variable

const name = "Neem Ramani";
const  age = 20;
const  city = "Rajkot";
const  course = "Diploma Computer Engineering";

console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);
console.log("Course:", course);


// 2. Create const variable for Institute

const institute = "RK University";
console.log("Institute:", institute);


// 3. Check Data Types using typeof

console.log(typeof name);
console.log(typeof age);
console.log(typeof city);
console.log(typeof course);
console.log(typeof true);


// 4. Convert String into Number

const string = "500";
console.log("Number", string);


// 5. Create Sentence Template 

console.log(`My name is ${name}. I am ${age} years old. I live in ${city}. I am studying ${course} at ${institute}.`);


// 6.let and const

let marks = 80;
const country = "India";

console.log("Marks:", marks);
console.log("Country:", country);


 //Topic:-3
 

// 1.Calculator

let a = 20;
let b = 10;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);


// 2. Positive, Negative or Zero

let number = -5;

if (number > 0) {
    console.log("Number is Positive");
}
else if (number < 0) {
    console.log("Number is Negative");
}
else {
    console.log("Number is Zero");
}


// 3. Even or Odd

let num = 7;

if (num % 2 == 0) {
    console.log(num, " is Even");
}
else {
    console.log(num, " is Odd");
}


// 4. Largest of Three Numbers

let x = 50;
let y = 30;
let z = 70;

if (x >= y && x >= z) {
    console.log("Largest Number:", x);
}
else if (y >= x && y >= z) {
    console.log("Largest Number:", y);
}
else {
    console.log("Largest Number:", z);
}


// 5. Student Pass or Fail

let mark = 65;

if (marks >= 45) {
    console.log("Student is Pass");
}
else {
    console.log("Student is Fail");
}


// 6. Grade 

let percentage = 85;

if (percentage >= 90) {
    console.log("Grade: A+");
}
else if (percentage >= 80) {
    console.log("Grade: A");
}
else if (percentage >= 70) {
    console.log("Grade: B");
}
else if (percentage >= 60) {
    console.log("Grade: C");
}
else if (percentage >= 35) {
    console.log("Grade: D");
}
else {
    console.log("Grade: Fail");
}


// 7. Day

let day = 3;

switch (day) {

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    case 7:
        console.log("Sunday");
        break;

    default:
        console.log("Invalid Day Number");
}

 // Topic:-4


// 1. Print Numbers from 1 to 100

console.log("Numbers from 1 to 100:");

for (let i = 1; i <= 100; i++) {
    console.log(i);
}


// 2. Print Even Numbers from 1 to 50

console.log("Even Numbers:");

for (let i = 1; i <= 50; i++) {

    if (i % 2 == 0) {
        console.log(i);
    }

}

// 3. Multiplication Table

let numbers = 5;

console.log("Multiplication Table of", numbers);

for (let i = 1; i <= 10; i++) {
    console.log(numbers + " x " + i + " = " + (numbers * i));
}


// 4. Sum of Numbers from 1 to n

let n = 10;
let sum = 0;

for (let i = 1; i <= n; i++) {
    sum = sum + i;
}

console.log("Sum of Numbers:", sum);


// 5. Factorial of a Number

let nums1 = 5;
let fact = 1;

for (let i = nums1; i >= 1; i--) {
    fact = fact * i;
}

console.log("Factorial:", fact);

// 6. Reverse Digits of a Number

let nums = 12345;
let reverse = 0;

while (nums > 0) {

    let digit = nums % 10;
    reverse = reverse * 10 + digit;
    nums = Math.floor(nums/ 10);

}

console.log("Reverse Number:", reverse);


// 7. Nested Loops

console.log("Nested loop:");

for (let i = 1; i <= 5; i++) {

    let num = "";

    for (let j = 1; j <= 5; j++) {
        num = num + j + " ";
    }

    console.log(num);
}

// Topic:-8


// 1. Count Characters in a Sentence

let sentence = "Hello My Name Is Ramani Neem  I am 18  year old ";

console.log("Sentence:", sentence);
console.log("Total Characters:", sentence.length);


// 2. Check Whether a Word Exists in a Sentence

let text = "I am learning JavaScript";

let word = "JavaScript";

if (text.includes(word)) {
    console.log("Word Found");
}
else {
    console.log("Word Not Found");
}


// 3. Reverse a String

let str = "Hello";

let reverse1 = str.split("").reverse().join("");

console.log("Original String:", str);
console.log("Reverse String:", reverse1);


//4 palindrom 


function palindrome(word) {

    let reverse = word.split("").reverse().join("");

    if (word == reverse) {
        return "Palindrome";
    }
    else {
        return "Not Palindrome";
    }
}

console.log(palindrome("Ronak"));
console.log(palindrome("Neem"));

//5. random number


function randomNumber() {

let num = Math.floor(Math.random() * 100) + 1;

    return num;
}

console.log("Random Number = " + randomNumber());


// 6. Display Current Date and Time

let today = new Date();

console.log("Current Date:", today);
console.log("Current Time:", today);


// 7. Calculate Age from Birth Year

let birthYear = 2008;

let currentYear = 2026;

let age1 = currentYear - birthYear;

console.log("Birth Year:", birthYear);
console.log("Current Age:", age1);
