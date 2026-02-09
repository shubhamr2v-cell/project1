
// function test(a,b){
// let res = a+b 
// return res
// }
// let sum = test(10,20)
// console.log(sum)

// const sum = (a,b)=>{
// const res = a+b 
// return res
// }
// const total = sum(20,30)
// console.log(total)

// (function(a, b) {
//   console.log(a + b);
// })(3, 7); 


// function add() {
//   let sum = 0;
//   for (let i = 0; i < arguments.length; i++) {
//     sum += arguments[i];
//   }
//   return sum;
// }
// console.log(add(1, 2, 3)); 

// function calculate(a, b, operation) {
//   return operation(a, b);
// }
// const add = (x, y) => x + y;
// console.log(calculate(5, 3, add)); 

// function multiply(a, b) {
//   return a * b;
// }
// console.log(multiply(3, 4)); 

// function divide(a, b) {
//   return a / b;
// }
// console.log(divide(20, 5));

const divide = (a, b = 2) => a / b;
console.log(divide(10)); 
