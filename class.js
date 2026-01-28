
// class Person {
//     constructor(fname, lname, age, course){
//         this.fname = fname;
//         this.lname = lname;
//         this.age = age;
//         this.course = course;
//     }

//     sayHello(){
//         console.log(`Hello ${this.fname}`);
        
//     }

//     static greet(){
//         console.log("Namaste All of You...");
        
//     }
// }

// let p1 = new Person("Manish", "Ahirwar", 25, "MERN")

// console.log(p1);
// p1.sayHello("Manish")
// Person.greet()


class Employee {
        constructor(name, role){
            this.fullName = name;
            this.role = role;
        }

        message(){
            console.log(`Hi, this is ${this.fullName}`);
            
        }
}


class Manager extends Employee{
    constructor(name, role, depart){
        super(name, role)
        this.department = depart;
    }

    info(){
        console.log(`Hi, this is ${this.fullName} Head of ${this.department}`);
        
    }
};

let em1 = new Manager("Manish Ahirwar", "Frontend Dev", "Software Department")

// console.log(em1.fullName);

// em1.info()

//////////////////////////////////////////////

class Person{
    #firstName = ""; 
    #lastName = "";
    constructor(fname, lname){
        this.#firstName = fname; // Private Property
        this.#lastName = lname;  // Private Property
    
    }

    #getName(){ // Private Function 
        console.log(this.#firstName);
        
    }

    publicFunction(){ // Public Function
        this.#getName() // Private Function
    }
}

let p1 = new Person('Manish', 'Ahirwar');

// console.log(p1.publicFunction());


// -----------------------------------------------------------------------------//

// MixIn

let useFullMethods = {
    getData(){
        
    }
}

