// Function -> function is a block of code that performs a particular task. 

// We can write function in three differenct way.

// Normal Function 

function add(a, b){
    console.log(a+ b);
    
};

add(5,5)

// Another way to write function
const Hello = function(){
    // console.log('Hello Manish');
    
}

Hello();

// Arrow function - we can write arrow function and it is industry standards function. it is used widely.


let sayNamaste = () =>{
    // console.log('Namaste Friends !');
    
}

sayNamaste();

// Adding two numbers using function.

function addNumber(a, b){
    return a * b;
};

let result = addNumber(11, 12);
// console.log(result);


// Unlimited Agruments accept -

function addNumbers(){
    // let ans = 0;
    // for (let i = 0; i < arguments.length; i++){
    //     ans = ans + arguments[i]
    // }
    console.log(typeof(arguments));
    

    return ans;
}

let finalResult = addNumbers(1,2,3,4,5,6,7,7)
console.log(finalResult);


