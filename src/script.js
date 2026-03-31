console.timeLog("\n1. Class");

class Dog{
    constructor(name){
        this.name = name;
    }
    bark(){
        console.log(this.name + " says Woof!");

    }
}
let dog1 = new Dog("Buddy");
dog1.bark();

// getters and setters

console.log("\n2. Getters and Setters");
class Person{
    constructor(name){
        this._name = name;
    }
    get name(){
        return this._name;
    }
    set name(newName){
        this._name = newName;
    }

}
let person1 = new Person("Khemrak");
console.log(person1.name); 


person1.name = "Kheng Khemrak";
console.log(person1.name);

//Inheritance
console.log("\n3. Inheritance");
class Animal{
    constructor(name){
        this.name = name;
    }
    speak(){
        console.log(this.name + " makes a sound.");
    }


}
class Cat extends Animal{
    moew(){
        console.log(this.name + " says Meow!");
    }

}
let cat1 = new Cat("Whiskers");
cat1.speak();
cat1.moew();

//call back functions
console.log("\n4. Call Back Functions");

function caculate(a, b, callback){
    let result = a + b;
    callback(result);
}
caculate(5, 10, function(result){
    console.log("The result is: " + result);
});
// async(setTimeout)
console.log("\n5. ASYNIC");
console.log("Start");
setTimeout(function(){
    console.log("This message is displayed after 2 seconds.");
}, 2000);
console.log("End");

// Promises
console.log("\n6. Promises");
let promise = new Promise((resolve, reject) => {
    let success = true; // Simulate success or failure
    if(success){
        resolve("Promise resolved successfully!");  
    } else {
        reject("Promise rejected.");
    }
});
promise.then(result => {
    console.log(result);
}).catch(error => {
    console.error(error);
});

// Async/Await
console.log("\n7. Async/Await");
async function getData(){
    let promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data fetched successfully!");
        }, 2000);
    });
    let result = await promise;
    console.log(result);
}
getData();

//DOM
console.log("\n8. DOM");
let demo= document.getElementById("demo");
if(demo){
    demo.textContent = "Changed by JavaScript!";
    console.log("DOM Updated ");

}else{
    console.log("Element with id 'demo' not found.");
}


//BOM
console.log("\n9. BOM");
console.log("Window Width: " + window.innerWidth);
console.log("Window Screen"+screen.width);
console.log("Current URL: " +location.href);
console.log("Browser Platform: " + navigator.platform);

//Cookies
console.log("\n10. Cookies");

document.cookie = "username=John Doe; expires=Fri, 31 Dec 2024 23:59:59 GMT; path=/";
console.log("Cookie Set: " , document.cookie);

document.cookie = "username=AdvanceStudent; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
console.log("Cookie Updated: " , document.cookie);