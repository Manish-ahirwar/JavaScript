

var fullName = "Manish Ahirwar"
function showName(){
    console.log(fullName);
    
    
}

// showName()
// console.log(fullName);


{
    let age = 25;
    // console.log(age);
    
}

// console.log(age);

// Lexical Scoped Variable -

function outer(){
    let fname = "Manish"
    
    function inner(){
        console.log(fname);
        
    }

    inner()
};

outer()



