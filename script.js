// SECTION 1: Objects and OOPS Thinking (Foundation)
// 	1.	Create a user object that stores name and email and has a login method which prints “User logged in”.

// let user = {
//   name: "biranchi",
//   email: "biranchi@gmail.com",
//   login: function () {
//     console.log(`${user.name} logged in`);
//   },
// };

// user.login();

// 	2.	Imagine you now have 5 users.
// First, think how you would manage them without using a class.
// Then convert the same logic using a class and observe how the code becomes cleaner. Write code for both approaches.

// class User {
//   constructor(name, email) {
//     this.name = name;
//     this.email = email;
//   }
//   logedIn() {
//     log("loggedIn");
//   }
// }

// let user1 = new User("Biranchi", "B@b.com");
// let user2 = new User("Biranchi", "B@b.com");
// let user3 = new User("Biranchi", "B@b.com");
// let user4 = new User("Biranchi", "B@b.com");
// let user5 = new User("Biranchi", "B@b.com");

// 	3.	Create a product object that stores name and price and has a method which returns the final price after discount.
// The goal of this section is to understand why keeping data and behavior together makes code easier to manage.

// let product = {
//   name: "Cap",
//   price: 5000,
//   discountprice: function(){
//     return this.price - 200;
//   }
// }

// console.log(product.discountprice());

// ⸻

// SECTION 2: Classes and Objects
// 	4.	Create a Car class with the following:
// brand
// speed
// a drive method that prints the car brand and speed

// class Car {
//   constructor(brand, speed){
//     this.brand = brand;
//     this.speed = speed;
//   }
//   drive(){
//     return this.brand + " " + this.speed;
//   }
// }

// let car1 = new Car("Toyota", 250);

// 	5.	Create two different car objects from the same class and verify that their data is different.

// class Car {
//   constructor(brand, speed){
//     this.brand = brand;
//     this.speed = speed;
//   }
//   drive(){
//     return this.brand + " " + this.speed;
//   }
// }

// let car2 = new Car("Harier", 250);
// let car3 = new Car("Maruti", 150);

// 	6.	Answer this in your own words:
// If classes did not exist, how would you write this logic and what problems might occur when the project becomes large?

// ⸻

// SECTION 3: Constructor and this keyword
// 	7.	Create a Student class whose constructor accepts name and roll number.
// Add a method introduce that prints both values.

// class Student{
//   constructor(name, roll){
//     this.name = name;
//     this.roll = roll;
//   }
//   introduce(){
//     console.log(this.name + " " + this.roll);
//   }
// }
// let st1 = new Student("Biranchi", 22)

// 	8.	Inside the constructor, set values using this.
// Then try removing this and notice what error occurs and why.
// 	9.	Create an object with two methods:
// One method using a normal function
// One method using an arrow function

// Inside both, print this and observe the difference.

// The goal is to clearly understand how this works and when it changes.

// let obj = {
//   sayName: function(){
//     console.log(this);
    
//   },
//   sayArrowName: ()=>{
//     console.log(this);
    
//   }
// }

// obj.sayName()
// obj.sayArrowName()

// ⸻

// SECTION 4: Constructor Functions and Prototypes
// 	10.	Create a User constructor function (do not use class syntax).
// 	11.	Add a login method in two ways:
// First, inside the constructor
// Then, move the method to the prototype

// function Animal(){
//   this.name = "Harsh";
// }
// Animal.prototype.loggedin = function(){
//   console.log("loggedIn");
  
// }

// let new1 = new Animal();

// 	12.	Create two User objects and compare their login methods using equality.
// Explain why the result is true or false.

// function Animal(val){
//   this.name =val;
//   this.loggedin = function(){
//   console.log("loggedIn");
//   }
// }

// let new1 = new Animal("Biranchi");
// let new2 = new Animal("bablu");

// o/p = false

// The purpose here is to understand how prototypes help share behavior efficiently.

// ⸻

// SECTION 5: call, apply, bind
// 	13.	Create a function that prints this.name.

// function abcd(){
//   console.log(this.name);
// }
// abcd()

// 	14.	Create an object that contains a name property.

// function abcd(){
//   console.log(this.name);
// }
// let obj = {
//   name: "Biranchi"
// }
// abcd.call(obj)
// Use call to run the function using the object
// Use apply to run the function using the object
// function abcd(){
//   console.log(this.name);
// }
// let obj = {
//   name: "Biranchi"
// }
// abcd.apply(obj,[1,2,3,4])
// Use bind to create a new function and then call it
// function abcd(){
//   console.log(this.name);
// }
// let obj = {
//   name: "Biranchi"
// }
// let fnc = abcd.bind(obj)
// fnc()
// 	15.	Borrow a method from one object and run it for another object using call.

// The goal is to understand how this can be manually controlled.


