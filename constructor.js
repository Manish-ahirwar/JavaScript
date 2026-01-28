

// Object Constructor Function 

function Student(fname, lname, age, course, city, phone){
    this.fname = fname,
    this.lname = lname,
    this.age = age,
    this.course = course,
    this.city = city,
    this.phone = phone

};

let s1 = new Student("Manish", "Ahirwar", 25, "MERN", "GZB", "7042673734")

console.log(s1);

s1.nationality = "Indian"

console.log(s1);

