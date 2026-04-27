/*let age = 23;
age = 24; // Allowed
console.log(age)

const name = "Parvathi";
// name = "Ram";//not allowed
console.log(name)

// block scope
function basic(){
  let blockVar = "I'm inside a block";
  const blockConst = "Me too";
  console.log(blockVar);   // Works
  console.log(blockConst); // Works
}
// console.log(blockVar);   // not allowed
// console.log(blockConst); //not allowed
basic()
*/
/*
//Arrow functions

// Regular Function
function add(a, b) {
  return a + b;
}

// Arrow Function
const add = (a, b) => a + b;

console.log(add(3, 4)); // 7

const isEven = n => n % 2 === 0 ? "Even" : "Odd";
console.log(isEven(7)); // Odd
console.log(isEven(4)); // Even
const max = (a, b) => a > b ? a : b;
console.log(max(10, 20)); // 20
const greet = name => `Hello, ${name}!`;
console.log(greet("parvathi")); // Hello, parvathi
const reverse = str => str.split("").reverse().join("");
console.log(reverse("hello")); // olleh
*/

/*
// objects

const person = {
  name: "Parvathi",
  age: 23,
  city: "Chennai",
  address: {
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: 600096
  }
};

console.log(person.name); // parvathi
console.log(person.age);  // 23
console.log(person.city); // Chennai
console.log(person.address.city);    // Chennai
console.log(person.address.pincode);//600096
*/
/*
//arrays

let fruits = ["apple", "banana", "mango"];
console.log(fruits);        // ['apple', 'banana', 'mango']
console.log(fruits[0]);     // apple
console.log(fruits.length); // 3
console.log(fruits.push("carrot"));//4
console.log(fruits);// ['apple', 'banana', 'mango', 'carrot' ]
console.log(fruits.pop());//carrot
console.log(fruits);//[ 'apple', 'banana', 'mango' ]
console.log(fruits.unshift("betroot"));//4
console.log(fruits);//[ 'betroot', 'apple', 'banana', 'mango' ]
console.log(fruits.shift());//betroot
console.log(fruits);//[ 'apple', 'banana', 'mango' ]
*/
/*
//terinary operator

let age = 18;
let result = age >= 18 ? "Adult" : "Minor";
console.log(result); // Adult

let num = 7;
let check = num % 2 === 0 ? "Even" : "Odd";
console.log(check); // Odd

let n = -5;
let result = n > 0 ? "Positive" : n < 0 ? "Negative" : "Zero";
console.log(result); // Negative
*/
/*
//functions and arrays


function processNumbers(numbers) {

  for (let i = 0; i < numbers.length; i++) {

    let num = numbers[i];
    if (num % 2 === 0) {
      console.log(num + " is Even");
    } else {
      console.log(num + " is Odd");
    }
  }
}

let nums = [1, 2, 3, 4, 5];

processNumbers(nums);
*/
/*
//undefined and null

function checkValue(value) {

  if (value === undefined) {
    console.log("Value is undefined (not assigned)");
  } else if (value === null) {
    console.log("Value is null (empty)");
  } else {
    console.log("Value is:", value);
  }
}

// undefined example
let a;
checkValue(a);

// null example
let b = null;
checkValue(b);

// normal value
let c = 10;
checkValue(c);
*/

//loops
for (let i = 1; i <= 5; i++) {
  console.log("Number:", i);
}
let i = 1;

while (i <= 5) {
  console.log("Number:", i);
  i++;
}