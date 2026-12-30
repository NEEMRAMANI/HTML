//create name,age,courese,mark

let student = {
    name: "Neem",
    age: 20,
    course: "Computer Engineering",
    marks: 85
};

console.log(student);

//return student details

let students = {
    name: "Neem",
    age: 20,
    course: "Computer Engineering",
    marks: 85,

    details: function() {
        return this.name + " " + this.age + " " + this.course + " " + this.marks;
    }
};

console.log(students.details());

//add new property

let students1 = {
    name: "Neem",
    age: 20,
    marks: 85
};

students1.age = 21;

students1.city = "Rajkot";

console.log(students1);

//5 student object

let students2 = [
    {name: "Neem", age: 20, marks: 85},
    {name: "Ronak", age: 21, marks: 75},
    {name: "Rita", age: 20, marks: 90},
    {name: "Aarya", age: 19, marks: 65},
    {name: "Rajesh", age: 20, marks: 80}
];

console.log(students2);

// // Find students whose marks are above 70

// let result = students4.filter(function(s) {
//     return s.marks > 70;
// });

// console.log(result);

// console.log(result);

// //avrage mark all student

// let total = 0;

// for (let s of students5) {
//     total = total + s.marks;
// }

// let average = total / students5.length;

// console.log("Average Marks = " + average);

//extra object property

let student3 = {
    name: "Neem",
    age: 20,
    course: "Computer Engineering",
    marks: 85
};

let {name, age, course, marks} = student3;

console.log(name);
console.log(age);
console.log(course);
console.log(marks);