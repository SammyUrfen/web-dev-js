arr1 = [1, 2, 3, 4, 5]


// Imperative ans Declarative
// Map method - 

function square(val){
    return val*val
}

// map is declarative code - you only know it returns a new array after doing the operation of the callback to all it's elements

arr2 = arr1.map(square)
console.log(arr2)


// new thing here!!

let transactions = [1000, 2000, 4000, 7000]
const inrToUsd = 83

// convert all from rupees to dollars


usd = transactions.map(function(val){return (val/inrToUsd).toFixed(2)})
console.log(usd)


// Imperative, we'll have to worry about the logic here

let nums = [1, 12, 15, 8, 20, 31]

// newArr --> create, should have all even numbers

function evenums(arr){
    newarr = []
    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 == 0){
            newarr.push(arr[i])
        }
    }    
    return newarr
}

console.log(evenums(nums))

// get all even numbers

console.log(nums.filter(function(val){return val % 2 == 0}))

// more here !!

transactions = [1000, 7000, -2000, -4000, 1500]
console.log(transactions.filter(function(val){return val > 0}))

nums = [1, 2, 3, 4, 5, 6]

function sumofelements(arr){
    sum = 0
    for(let i = 0; i < arr.length; i++){
        sum = sum + arr[i]
    }
    return sum
}

console.log(sumofelements(nums))

