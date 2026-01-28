
let age = 60;

if (age >= 60){
    console.log('You are senior citizen');
    
} else if( age <= 59 && age >= 35){
    console.log('You are adult');
    
}else if(age <= 34 && age >= 18){
    console.log('You are iligibal for vote');
    
} else{
    console.log('You can not vote');
    
}


// ------------------------------------------

// Ternary Opterator

let a = 25;

let result = a >= 18 ? 'You can vote' : 'You can not vote';
console.log(result);