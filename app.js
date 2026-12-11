// // chapter 9 to 11


// // part. 1

// // var city = prompt("Enter your city name")

// // if (city=="karachi") {
// //     document.write("the City of lights.")
// // } else {
// //     document.write("bekar city")
// // }


// // // part .2

// // var gender = prompt("Enter your gender")

// // if (gender=="male") {
// //     document.write("Good morning, Sir")
// // }
// // else if(gender=="female"){
// //     document.write("Good morning, Mam")
// // }   
// // else {
// //     document.write("kesa hai chakke")
// // }


// // // part. 3

// // var color = prompt("Enter your color")

// // if (color=="red") {
// //     document.write("Must stop")
// // }
// // else if(color=="yellow"){
// //     document.write("ready to move")
// // }   
// // else if(color=="green"){
// //     document.write("move on")
// // }
// // else{
// //    document.write ("please enter only traffic light colors")
// // }


// //part.4

// // var remainingFuel = prompt("Enter remaining fuel in your car (in litres):");

// // if (remainingFuel < 0.25) {
// //     document.write("Please refill the fuel in your car");
// // }


// //part. 5

// var a = 4;

// if (++a === 5) {
//     document.write("given condition for variable a is true");
// }

// var b = 82;

// if (b++ === 83) {
//     document.write("given condition for variable b is true");
// }

// var c = 12;

// if (c++ === 13) {
//     document.write("condition 1 is true");
// }

// if (c === 13) {
//     document.write("condition 2 is true");
// }

// if (++c < 14) {
//     document.write("condition 3 is true");
// }

// if (c === 14) {
//     document.write("condition 4 is true");
// }

// var materialCost = 20000;
// var laborCost = 2000;

// var totalCost = materialCost + laborCost;

// if (totalCost === laborCost + materialCost) {
//     document.write("The cost equals");
// }

// if (true) {
//     document.write("True");
// }

// if (false) {
//     document.write("False");
// }

// if ("car" < "cat") {
//     document.write("car is smaller than cat");
// }


// // part. 6

// var subject1 = +prompt("Enter marks of Subject 1:");
// var subject2 = +prompt("Enter marks of Subject 2:");
// var subject3 = +prompt("Enter marks of Subject 3:");

// var totalMarks = +prompt("Enter total marks:");

// var marksObtained = subject1 + subject2 + subject3;

// var percentage = (marksObtained / totalMarks) * 100;

// var grade;
// var remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// }
// else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// }
// else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// }
// else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1>");
// document.write("<h2>Total marks : " + totalMarks + "</h2>");
// document.write("<h2>Marks obtained : " + marksObtained + "</h2>");
// document.write("<h2>Percentage : " + percentage.toFixed(2) + "%</h2>");
// document.write("<h2>Grade : " + grade + "</h2>");
// document.write("<h2>Remarks : " + remarks + "</h2>");


// //part.7 

// var secretNumber = 7;

// var guess = +prompt("Guess the secret number (1 to 10):");

// if (guess === secretNumber) {
//     document.write("Bingo! Correct answer");
// }
// else if (guess + 1 === secretNumber) {
//     document.write("Close enough to the correct answer");
// }
// else {
//     document.write("Wrong answer");
// }


// //part. 8

// var num = +prompt("Enter a number:");

// if (num % 3 === 0) {
//     document.write("The number is divisible by 3");
// }
// else {
//     document.write("The number is not divisible by 3");
// }


// //part. 9

// var num = +prompt("Enter a number:");

// if (num % 2 === 0) {
//     document.write("The number is Even");
// }
// else {
//     document.write("The number is Odd");
// }


// //part. 10

// var T = +prompt("Enter temperature:");

// if (T > 40) {
//     document.write("It is too hot outside.");
// }
// else if (T > 30) {
//     document.write("The Weather today is Normal.");
// }
// else if (T > 20) {
//     document.write("Today's Weather is cool.");
// }
// else if (T > 10) {
//     document.write("OMG! Today's weather is so Cool.");
// }
// else {
//     document.write("Temperature is very low.");
// }


// //part. 11

// var num1 = +prompt("Enter first number:");
// var num2 = +prompt("Enter second number:");

// var operator = prompt("Enter operation (+, -, *, /, %):");

// if (operator === "+") {
//     document.write("Result: " + (num1 + num2));
// }
// else if (operator === "-") {
//     document.write("Result: " + (num1 - num2));
// }
// else if (operator === "*") {
//     document.write("Result: " + (num1 * num2));
// }
// else if (operator === "/") {
//     document.write("Result: " + (num1 / num2));
// }
// else if (operator === "%") {
//     document.write("Result: " + (num1 % num2));
// }
// else {
//     document.write("Invalid Operator");
// }