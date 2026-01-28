
function Person(fname, lname, age, course, phone) {
        this.fname = fname;
        this.lname = lname;
        this.age = age;
        this.course = course;
        this.phone = phone;

        Person.prototype.sayHello = function(a){
            console.log(`Hello ${a}` );
            
        }
}

let p1 = new Person('Manish', 'Ahirwar', 25, 'MERN', '7042673734');
let p2 = new Person('Rahul', 'Chaudhary', 20, 'UI/UX', '9988998899');



console.log(p1.sayHello('John'));
console.log(p2.sayHello('David'));



