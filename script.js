// TASK 1: Create a var variable. Declare, initialize, reassign, redeclare and print the final value.

var a = 10;
    a = 20;
var a = 30;    
console.log(a);  //The output is 30

// TASK 2: Create a let variable. Declare, initialize, reassign, attempt redeclaration and print value.

let b = 40;
    b = 50;
// let b = 60;  //Error : In let redeclare is not possible
console.log(b);  // the output is 50

// TASK 3: Create a const variable. Declare and initialize. Attempt reassigning and redeclaring.

const c = 70;
// c = 80;        //Error : In const reassign is not possible
// const c = 90;  //Error : In let redeclare is not possible
console.log(c);   // the output is 70

// TASK 4: Create one var, one let, and one const variable. Reassign only allowed variables and print all.

var d = 15;
let e = 25;
const f = 35;

d = 45;
e = 55;
// f = 65;  //Error : In const reassign is not possible

console.log(d);  // the output is 45
console.log(e);  // the output is 55
console.log(f);  // the output is 35

// TASK 5: Print one variable using console.log(), alert(), and document.writeln().

let g = 100;
console.log(g);     //The output will be display on the console
alert(g);           //The output will be popup in the browser when we refresh the page
document.writeln(g); //The output will be displayed on the webpage 

// TASK 6: Use confirm(). Store the result in a let variable and print it using console.log().

let h = confirm("Do you like js");
console.log(h); //The output will be displayed on the console as the users action in a boolean type 

// TASK 7: Use prompt(). Store user input and print using console.log() and document.writeln().

let i = prompt("what is your  company name");
console.log(i);      //The output will be displayed on the console by using the prompt
document.writeln(i); //The output will be displayed on the webpage

// TASK 8: Print one variable using console.log(), console.warn(), and console.error().

let j = "server"
console.log(j);    //The output will be displayed on the console
console.warn(j);   //The output will be displayed on the console with waring symbol
console.error(j);  //The output will be displayed on the console with error symbol

// TASK 9: Create var price = 100. Reassign to 200. Print before and after values.

var price = 100;
console.log(price);    //The output will be displayed on the console before reassign
    price = 200;
console.log(price);    //The output will be displayed on the console after reassign

// TASK 10: Create a let boolean variable. Assign true, reassign false, and print final value.

let k = true;
    k = false;
console.log(k);     //The output will be displayed on the console as false

// TASK 11: Create a string variable. Reassign a new string and print both values separately.

var l = "Hello";
console.log(l);     //The output will be displayed on the console as old value
    l= "Welcome";  
console.log(l);     //The output will be displayed on the console as new value

// TASK 12: Redeclare the same var variable three times with different values and print final value.

var m = 1;
var m = 2;
var m = 3;

console.log(m);  //The output is 3 as final value

// TASK 13: Create a const object. Modify one property value and print the object.

const college = {
  name: "JNTU",
  location: "hyd"
};

college.location = "kakinada";
console.log(college);   // The name and modified location will be displayed on the console 

// TASK 14: Create one var, one let, and one const variable. Print using console.log(), console.warn(), console.error().

var n = 500;
let o = 600;
const p = 700;
console.log(n,o,p);      //The output will be displayed on the console
console.warn(n,o,p);    //The output will be displayed on the console with waring symbol
console.error(n,o,p);   //The output will be displayed on the console with error symbol


