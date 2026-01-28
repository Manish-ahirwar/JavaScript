
// Callback function => a function that passed as a argument to another function, called callback function.

// function greet(name, callback){
//     console.log(`Hi ${name}`);
//     callback()
    
// };

// function welcome(){
//     console.log('Welcome to my channel !');
    
// };


// greet('Manish', welcome);


// Promises in JS -> To avoid callback hell problem we use promises. 

// let myPromise = new Promise((resolve, reject) =>{
//     resolve("Promise Resolved Successfully")
    
// });

// myPromise.then((data) =>{
//     console.log(data);
    
// }).catch((error) =>{
//     console.log(error);
    
// });


// let myPromise = new Promise((resolve, reject) =>{
//     let success = true;

//     if(success){
//         resolve("Task completed")
//     }else{
//         reject("Something went wrong")
//     }
// });

// myPromise
// .then((result) =>{
//     console.log(result);
    
// })
// .catch((error) =>{
//     console.log(error);
    
// })


let Heading1 = document.querySelector('.one');
let Heading2 = document.querySelector('.two')
let Heading3 = document.querySelector('.three')
let button = document.querySelector('.btn')


button.addEventListener('click', () =>{

    setTimeout(() =>{
        Heading1.style.color = 'red'
        setTimeout(() =>{
            Heading2.style.color = 'green'

            setTimeout(() =>{
                Heading3.style.color = 'blue'
            }, 2000)
        }, 2000)
    },2000)
});

