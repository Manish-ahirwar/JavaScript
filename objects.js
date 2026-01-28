

// singleton
//object.create

// => Object literals
let mySym = Symbol("key1")

let student = {
    name: "Manish",
    age: 25,
    course: "MERN Stack",
    city: "Noida",
    phone: 9988998899,
    [mySym]: "key1",

    hello: function(){
        console.log("Hello Everyone");
        
    }
    
    
};

// console.log(student);

// --------------------------------------------------------------------------------------//

// Object Constructor Function -

// let person = {
//     fullName: "Manish Ahirwar",
//     phone: 7042673734,
//     course: "MERN Stack",
//     city: "Noida",
//     laptop: "Macbook"

// };

// console.log(person);

function Person(fname, lname, age, city, course, phone){

    this.fname = fname;
    this.lname = lname;
    this.age = age;
    this.city = city;
    this.course = course;
    this.phone = phone

};

let p1 = new Person('Manish', 'Ahirwar', 25, 'Noida', 'MERN', 7042673734)
let p2 = new Person('Nishant', 'Chaudhary', 24, 'Delhi', 'UI/UX', 9678346898)
let p3 = new Person('Nishant', 'Chaudhary', 24, 'Delhi', 'UI/UX', 9678346898)
let p4 = new Person('Nishant', 'Chaudhary', 24, 'Delhi', 'UI/UX', 9678346898)
let p5 = new Person('Nishant', 'Chaudhary', 24, 'Delhi', 'UI/UX', 9678346898)

// console.log(p1);
// console.log(p2);
// console.log(p3);
// console.log(p4);
// console.log(p5);

p1.hello = function(){
    console.log("Hello Everyone !");
    
};

console.log(p1);
console.log(p1.hello());
console.log(p2);



