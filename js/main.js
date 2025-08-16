// 1- Write a program that allow to user enter number then print it ?

// var num = window.prompt("Enter a number:");

// console.log(num);

// =========================================================================


// 2- Write a program that take number from user then print yes if that number can divide by 3 
// and 4 otherwise print no ?

// var num = window.prompt("Enter the number:");

// if (num % 3 == 0 && num % 4 == 0) {
//     console.log("Yes");
// } else {
//     console.log("No");
// }

// ==========================================================================


// 3- Write a program that allows the user to insert 2 integers then print the max ?

// var num1 = Number(window.prompt("Enter the first number:"));

// var num2 = Number(window.prompt("Enter the second number:"));

// if (num1 > num2) {
//     console.log(num1);
// } else {
//     console.log(num2);
// }

// =============================================================================


// 4- Write a program that allows the user to insert an integer then print negative if it is 
// negative number otherwise print positive. ?

// var num = Number(window.prompt("Enter a number:"));

// if (num < 0) {
//     console.log("negative");
// } else {
//     console.log("positive");
// }

// =============================================================================

// 5- Write a program that take 3 integers from user then print the max element 
// and the min element.?

// var num1 = Number(window.prompt("Enter first number:"));
// var num2 = Number(window.prompt("Enter second number:"));
// var num3 = Number(window.prompt("Enter third number:"));

// var max, min;

// if (num1 >= num2 && num1 >= num3) {
//     max = num1;
// } else if (num2 >= num1 && num2 >= num3) {
//     max = num2;
// } else {
//     max = num3;
// }

// if (num1 <= num2 && num1 <= num3) {
//     min = num1;
// } else if (num2 <= num1 && num2 <= num3) {
//     min = num2;
// } else {
//     min = num3;
// }

// console.log("max element = " + max);
// console.log("min element = " + min);

// ==============================================================================

// 6- Write a program that allows the user to insert integer number then 
//  check If a number is oven or odd ?

// var num = Number(window.prompt("Enter the number:"));

// if (num % 2 == 0) {
//     console.log("even");
// } else {
//     console.log("odd");
// }

// ==============================================================================


// 7- Write a program that take character from user then if it is vowel chars (a,e,I,o,u) 
// then print vowel otherwise print consonant ?

// var char = window.prompt("Enter the character:");

// if (char === "a" || char === "A" || 
//     char === "e" || char === "E" || 
//     char === "i" || char === "I" || 
//     char === "o" || char === "O" ||
//     char === "u" || char === "U"
// ) {
//     console.log("vowel");
// } else {
//     console.log("consonant");
// }

// ==============================================================================

 
// 8- Write a program that allows user to insert integer then print all numbers between 1 to 
// that’s number?

// var num = Number(window.prompt("Enter the number:"));

// for (var i = 1; i <= num; i++) {
//     console.log(i);
// }

// ==============================================================================

// 9- Write a program that allows user to insert integer then print a multiplication table up to 12.?

// var num = Number(window.prompt("Enter the number:"));

// for (var i = 1; i <= 12; i++) {
//     console.log(num * i);
// }

// ==============================================================================

 
// 10- Write a program that allows to user to insert number then print all even numbers 
// between 1 to this number ?

// var num = Number(window.prompt("Enter the number:"));

// for (var i = 1; i <= num; i++) {
//     if (i % 2 == 0) { 
//         console.log(i);
//     }
// }

// ==============================================================================

// 11- Write a program that take two integers then print the power ?

// var base = Number(window.prompt("Enter the base number:"));
// var power = Number(window.prompt("Enter the power number:"));

// var result = 1;

// for (var i = 1; i <= power; i++) {
//     result *= base;
// }

// console.log(result);

// ===============================================================================

// 12- Write a program to enter marks of five subjects and calculate total, average and 
// percentage. ?

// var total = 0;
// var subjects = 5; 

// for (var i = 1; i <= subjects; i++) {
//     var mark = Number(window.prompt(`Enter marks of subject ${i}:`));
//     total += mark;
// }

// var average = total / subjects;

// var percentage = (total / (subjects * 100)) * 100;

// console.log("Total marks = " + total);
// console.log("Average marks = " + average);
// console.log("Percentage = " + percentage);

// =================================================================================

// 13-Write a program to input month number and print number of days in that 
// month.?

// var month = Number(window.prompt("Enter month number (1-12):"));

// if (month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10 || month == 12) {
//     console.log("Days in Month: 31");
// } else if (month == 4 || month == 6 || month == 9 || month == 11) {
//     console.log("Days in Month: 30");
// } else if (month == 2) {
//     console.log("Days in Month: 28");
// } else {
//     console.log("Invalid month number");
// }
// =================================================================================

// 14- Write a program to input marks of five subjects 
// Physics, Chemistry, Biology, Mathematics and Computer 
//   , Find percentage and grade ?

// var physics = Number(window.prompt("Enter marks of Physics:"));
// var chemistry = Number(window.prompt("Enter marks of Chemistry:"));
// var biology = Number(window.prompt("Enter marks of Biology:"));
// var math = Number(window.prompt("Enter marks of Mathematics:"));
// var computer = Number(window.prompt("Enter marks of Computer:"));

// var totalMarks = physics + chemistry + biology + math + computer;

// var percentage = (totalMarks / 500) * 100;

// var grade;
// if (percentage >= 90) {
//     grade = "A";
// } else if (percentage >= 80) {
//     grade = "B";
// } else if (percentage >= 70) {
//     grade = "C";
// } else if (percentage >= 60) {
//     grade = "D";
// } else if (percentage >= 40) {
//     grade = "E";
// } else {
//     grade = "F";
// }

// console.log("Percentage = " + percentage + "%");
// console.log("Grade = " + grade);

// ===================================================================================

// 15- Write a program to print total number of days in month ?

// var month = Number(window.prompt("Enter month number (1-12):"));

// switch (month) {
//     case 1: 
//     case 3:
//     case 5:
//     case 7: 
//     case 8:
//     case 10: 
//     case 12: 
//         console.log("Days in Month: 31");
//         break;

//     case 4: 
//     case 6: 
//     case 9: 
//     case 11:
//         console.log("Days in Month: 30");
//         break;

//     case 2: 
//         console.log("Days in Month: 28");
//         break;

//     default:
//         console.log("Invalid month number");
// }

// ====================================================================================

// 16- Write a program to check whether an alphabet is vowel or consonant ?

// var char = window.prompt("Enter an alphabet:");

// switch (char) {
//     case "a":
//     case "A":
//     case "e":
//     case "E":
//     case "i":
//     case "I":
//     case "o":
//     case "O":
//     case "u":
//     case "U":
//         console.log("Vowel");
//         break;
//     default:
//         console.log("Consonant");
// }

// =====================================================================================

// 17- Write a program to find maximum between two numbers?

// var num1 = Number(window.prompt("Enter the first number:"));
// var num2 = Number(window.prompt("Enter the second number:"));

// switch (true) {
//     case (num1 > num2):
//         console.log("The maximum number is: " + num1);
//         break;

//     case (num2 > num1):
//         console.log("The maximum number is: " + num2);
//         break;

//     default:
//         console.log("Both numbers are equal.");
// }

// ====================================================================================

// 18- Write a program to check whether a number is even or odd ?

// var num = Number(window.prompt("Enter the number:"));

// switch (true) {
//     case (num % 2 == 0):
//         console.log("Even");
//         break;

//     case (num % 2 !== 0):
//         console.log("Odd");
//         break;
// }

// ====================================================================================

// 19- Write a program to check whether a number is positive or negative or zero  ?

// var num = Number(window.prompt("Enter a number:"));

// switch (true) {
//     case (num > 0):
//         console.log("Positive");
//         break;

//     case (num < 0):
//         console.log("Negative");
//         break;

//     case (num == 0):
//         console.log("Zero");
//         break;
// }

// ====================================================================================

// 20- Write a program to create Simple Calculator ?

// var num1 = Number(window.prompt("Enter first number:"));
// var num2 = Number(window.prompt("Enter second number:"));
// var operator = window.prompt("Enter operator (+, -, *, /):");

// switch (operator) {
//     case "+":
//         console.log(num1 + num2);
//         break;

//     case "-":
//         console.log(num1 - num2);
//         break;

//     case "*":
//         console.log(num1 * num2);
//         break;

//     case "/":
//         if (num2 !== 0) {
//             console.log(num1 / num2);
//         } else {
//             console.log("Error: Division by zero");
//         }
//         break;

//     default:
//         console.log("Invalid operator");
// }




