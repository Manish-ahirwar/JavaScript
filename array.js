
const students = ['Manish', 'Nishant', 'david', 'Miller', 'Rohit'];

// students.push('Virat');
// students.push('Samson');
// students.push('Mango');

// students[4] = "Ahirwar"

// students.pop()
// console.log(students.reverse());

// students.forEach((e) =>{
//     console.log(e);
    
// })

// const numbers = [1,2,3,4,5,6,7,8];

// let rst = numbers.find((a) =>{  
//     return a == 6
// });


// console.log(rst);





//  const newNumbers = numbers.map((val) =>{
//         return val * 2;
                                
// });

// console.log(newNumbers);
// console.log(numbers);



//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

let arr = ['Ahirwar', 'Manish', 'Rohit', 'Dice', 'Delhi'];


arr.push('Ghaziabd')
arr.push('Noida')
arr.push('Bareilly')
arr.pop()
arr.pop()
arr.pop()
arr.unshift('Ghaziabd')
arr.unshift('Noida')
arr.unshift('Bareilly')


let newArr = arr.slice(1,5)
// console.log(newArr);
// console.log(arr);

let newArr2 = arr.splice(1,5, 'Hello Manish');

// console.log(newArr2);

// console.log(arr);

let arr1 = [10, 20, 30, 40, 50, 60, 70, 80];    

// let ansArr1 = arr1.map((ele) =>{
//     return ele*ele
// });

// console.log(ansArr1);
// console.log(arr1);

// arr1.forEach((ele) =>{
//      var ans = ele*ele;
//      console.log(ans);

// });

// let evenArr = arr1.filter((num) =>{
//     console.log(num%2 === 0);
    
// });

// console.log(evenArr);


// let ans = arr1.reduce((acc, curr) =>{
//     return acc + curr
// });

// console.log(ans);


// let arr2 = [4,6,2,9,6,4,3,2,]

// arr2.sort()

// console.log(arr2);

// let arr3 = [2,4,5,7,8]
 
// arr3.forEach((ele, index) =>{
//     console.log('Element', ele, 'Index', index);
    
// })


// forEch , forIn, forOf

let obj = {
    name: "Manish",
    age: 25,
    course: "MERN",
    city: "GZB",
    phone:"7042673734",
    hello: function(){
        console.log("Hello Manish!");
        
    }
};

for(let value in obj){
    console.log(value, obj[value]);
    
};










