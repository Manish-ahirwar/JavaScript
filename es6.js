
// Callback Hell

// function showData( ){
//     setTimeout(() =>{
//         console.log('data - 1');
//         setTimeout(() =>{
//             console.log('data - 2');
//             setTimeout(() =>{
//                 console.log('data - 3');
                
//             }, 2000)
//         }, 2000)
//     }, 2000)
    
// };

// showData()


function getData() {
    return new Promise((resolve, reject) =>{
        setTimeout(() =>{
            // console.log('data - 1');
            resolve('success')
        },3000)
    })
};

let p = getData();

p.then((res) =>{
    console.log(res);
    
})