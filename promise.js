

let myPromise = new Promise((resolve, reject) =>{
    const randomNumber = Math.random()
    if(randomNumber > 0.5){
        resolve(randomNumber)
    }
    else{
        reject("Number is less than 0.5")
    }
});

myPromise.then((result) =>{
    console.log(result);
    
})
.catch((error) =>{
    console.log(new Error('Number is less than 0.5'));
    
})