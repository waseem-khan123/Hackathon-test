//Test javascript Question
// Section A Question 1

// let student = {
//   name: "waseem ullah",
//   Age: 17,
//   "Course name": "web,english",
//   isEnrolled: true,
// };
// console.log(student);

// Question 2

// let laptop = 80000;
// let Keyboard = 3000;
// let Mouse = 2000;

// let total = laptop + Keyboard + Mouse;
// let discount = 5000;
// let final_price = total - discount;

// console.log("Laptop price", laptop);
// console.log("Keyboard price", Keyboard);
// console.log("Mouse price", Mouse);
// console.log(final_price);

// Question 3
// let x = 2;
// let y = 4;

// console.log("Adding", x + y);
// console.log("Sub", x - y);
// console.log("Multi", x * y);
// console.log("Devi", x / y);
// console.log("Modules", x % y);

// Section B Question 4

// let num1 = Number(prompt("enter your first number"));

// if (num1 % 2 == 0) {
//   alert("This the positive number");
// } else {
//   alert("Negative number");
// }

// Question 5

// let num1 = Number(prompt("enter your number"));

// if (num1 > 0) {
//   alert("this is the positive number");
// } else if (num1 < 0) {
//   alert("this is the negative number");
// } else {
//   alert("this is the zero");
// }

// Question 6

// let Marks = Number(prompt("Enter your marks"));

// if (Marks >= 90) {
//   alert("A+ Grade");
// } else if (Marks >= 80) {
//   alert("A Grade");
// } else if (Marks >= 70) {
//   alert("B Grade");
// } else if (Marks >= 60) {
//   alert("C Grade");
// } else if (Marks >= 50) {
//   alert("D Grade");
// } else {
//   alert("Fail");
// }

// Question 7

// let Username = "waseem ullah";
// let password = 1234;

// if (Username == "waseem ullah" && password == "1234") {
//   console.log("You have successful login");
// } else {
//   console.log("Try agin inccrect password");
// }

// Question 8

// let num1 = Number(prompt("enter your number"));
// let num2 = Number(prompt("enter your number"));
// let num3 = Number(prompt("enter your number"));

// if (num1 > num2 && num1 > num3) {
//   alert("the first number is grater then");
// } else if (num2 > num1 && num2 > num3) {
//   alert("second number is grater then");
// } else {
//   alert("third number is grater then");
// }

// Question 9

// let amount = 12000;

// let discount;
// if (amount > 10000) {
//   discount = amount * 20;
// } else if (amount > 5000) {
//   discount = amount * 10;
// } else {
//   discount = 0;
// }
// let finalamount = discount - amount;

// console.log("shoping amount", amount);
// console.log("discount", discount);
// console.log("final price", finalamount);

// Section C Question 10

// let student = ["waseem", "Mujaba", "Zeeshan", "Inam"];

// // console.log(student);

// student.push("Ahmad");
// student.pop();
// console.log(student);

// Question 11

// let price = [123, 23, 763, 23];
// let total = 0;

// for (let i = 0; i < price.length; i++) {
//   total = total + price[i];
// }
// console.log(total);

// Question 12

// let city = ["Peshaware", "Krachi", "lahore", "islamabad"];

// city.unshift("Faisal abad");
// city.shift();
// city.push("Hayderabad");
// console.log(city);

// Section D Question 13

// let student = {
//   Name: "waseem ullah",
//   age: 16,
//   course: "Web Development",
//   Marks: 855,
// };

// console.log(student.Name);
// console.log(student.age);
// console.log(student.course);
// console.log(student.Marks);

// Question 14

// let product = {
//   productName: "Washing Meshine",
//   price: 20000,
//   quntity: 2,
//   category: "electric",
// };

// console.log(product);

// Question 15

// let detail = [
//   {
//     fullName: "waseem",
//     age: 17,
//     marks: 100,
//   },
//   {
//     fullName: "Noor",
//     age: 22,
//     marks: 1000,
//   },
//   {
//     fullName: "zeeshan",
//     age: "19",
//     marks: 1300,
//   },
// ];

// console.log(detail);

// Section E Question 16

// for (let i = 0; i <= 20; i++) {
//   console.log(i);
// }

// Question 17

// for (let i = 0; i <= 50; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// Question 17

// let num = Number(prompt("enter your number"));
// for (let i = 0; i < 10; i++) {
//   console.log(`${num} x ${i} = ${num * i}`);
// }

// Question 19

// let num = 0;
// for (let i = 0; i <= 100; i++) {
//   num = num + i;
// }
// console.log(num);

// Question 20

// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }

// Section F Question 21

// function Addition(a, b) {
//   return a + b;
// }
// function Subtraction(x, y) {
//   return x - y;
// }
// function Multiplication(a, b) {
//   return a * b;
// }
// function Division(x, y) {
//   return x / y;
// }

// let result_1 = Addition(12, 12);
// let result_2 = Subtraction(12, 13);
// let result_3 = Multiplication(12, 2);
// let result_4 = Division(10, 2);

// console.log("Addition", result_1);
// console.log("Subtraction", result_2);
// console.log("Multiplication", result_3);
// console.log("Division", result_4);

// Question 22
// let age = Number(prompt("enter your age"));

// switch (true) {
//   case age >= 18:
//     alert("Eligible to Vote");
//     break;
//   default:
//     alert("Not Eligible to Vote");
// }

// Question 23

// function discount(bill) {
//   let discountamount = (bill * 10) / 100;
//   let finalamount = bill - discountamount;
//   return finalamount;
// }
// console.log("final price", discount(500));
