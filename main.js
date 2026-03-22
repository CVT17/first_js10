
let name = "Alex";
function greet() {
  console.log(name);
}
greet();
console.log(name)


let message = 10
function test() {
  let message = "hello"
}
test()
console.log(message)


sayHello();
function sayHello() {
  console.log("Hello");
}
sayHi();
const sayHi = () => {
  console.log("Hi");
};


function outer() {
  let count = 0;
  function inner() {
    count++;
    console.log(count);
  }
return inner;
}const counter = outer();
counter();
counter(); 
counter(); 


function sayHello(name) {
  return function() {
    console.log("Hello " + name);
  };
}
const greet = sayHello("Alex");
greet();


const user = {
  sayHi() {
    console.log("Привет")
  }
  }
const admin = {}
admin.__proto__ = user
admin.sayHi()


