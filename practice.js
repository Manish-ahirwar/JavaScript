// Qs-1

// for(let i = 1; i <= 10; i++){
//     console.log(i);
    
// };

// Qs-2
// function printEven(){
//     for(let i = 0; i <=100; i++){
//         if(i % 2 != 0){
//             console.log(i);
            
//         }
//     }
// }

// printEven();


// QS-3

// function sum(n){
//     let sum = 0;
//     for(let i = 1; i<= n; i++){
//         sum = sum + i;
//     }

//     return sum;
// };

// console.log(sum(10));

// Qs-4

// function factorial(n){
//     let fact = 1;
//     for(let i = 1; i <= n; i++){
//         fact = fact * i
//     }

//     return fact;
// }

// console.log(factorial(5));

// Qs-5

// Qs-6

let sumArr = [1,2,3,4];

function add(){
    let sum = 0;
    for(let i = 0; i < sumArr.length; i++){
        sum = sum + sumArr[i];
    }

    return sum;
}

let finalResult = add()
// console.log(finalResult);

// Count even elements in an array

let arr1 = [1,2,3,4,5,6];

let evenarr1 = arr1.filter((ele) =>{
    return ele % 2 === 0;
});

// console.log(evenarr1);

// another way to resolve same question -

arr2 = [2,3,4,65,67,44,33,12,32,113,45,55,89,98,768,54];

function evenNum(){
    let evenArr = [];

    for(let i = 0; i < arr2.length; i++){

        if(arr2[i] % 2 === 0){
            evenArr.push(arr2[i])
        }
        
    }

    return evenArr;
};

// let resultArr = evenNum();
// console.log(resultArr);

//---------------------------------------------------------------------------------------------------//

function findMax(arr){
    let max = arr[0]

    for(let i = 0; i < arr.length; i++){
        if(arr[i] > max){
            max = arr[i]
        }
    }

    return max;
};

let ans = findMax([2,3,9,4,3,23,55,13,99,33,65,77,44,87]);

// console.log(ans);

//---------------------------------------------------------------------------------------------------//

// Reverse array

 function reverseArr(arr){
    let newArr = []

    for(let i = arr.length - 1; i >= 0; i--){
        newArr.push(arr[i])
    }

    return newArr;
 };

 let newReverseArr = reverseArr([1,2,3,4,5,6,7,8]);

//  console.log(newReverseArr);

//--------------------------------------------------------------------------------------------------//

function getPositive(arr){
    let postArr = [];

    for(let i = 1; i < arr.length; i++){

        if(arr[i] > 0){
            postArr.push(arr[i])
        }
    }

    return postArr;
};

let positiveArr = getPositive([-1,4,2,-7,0,4,-7,-3,-99,33,56,66,4]);

// console.log(positiveArr);

//-----------------------------------------------------------------------------------------------------//

// Checking exsiting elements

function exists(arr, value){
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === value){
            return true
        }
        
    }
    return false
};

// console.log(exists([2,3,4,54,6,76,44,12,43,65,77,23], 77));



//--------------------------------------------------------------------------------------------------//

// Double each elements [1,2,3]

function double(arr){
    let doubleArr = []

    for(let i = 0; i < arr.length; i++){
        doubleArr.push(arr[i]*2)
    }

    return doubleArr;
};

// console.log(double([1,2,3]));

// ----------------------------------------------------------------------------------

let arr3 = [1,2,3,4,5];

let newDoubleArr = arr3.map((ele) =>{
    ele * 2
    
});

console.log(newDoubleArr);













 



