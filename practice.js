// function deepclone(obj) {
//     let temp = {}
    
//     for (let key in obj) {
//         if (typeof obj[key] === "object") {
//             temp[key] = deepclone(obj[key])
//         }
//         else {
//             temp[key] = obj[key];
//         }
//     }
//     return temp
// }

// let a = {
//     name: "Tiwari",
//     age: 51,
//     cars: {
//         car1: "Volswagon",
//         car2: "Pagani",
//         car3: "Mustang"
//     }
// }

// let b = deepclone(a)
// b.name = "Siddharth"
// b.age = 49
// b.cars.car1 = "Lamborghini"

// console.log(b)
// console.log(a)

// function filterByKeys(obj, keys) {
//     let temp = {}
//     for(let i=0;i<keys.length;i++){
//         temp[keys[i]] = obj[keys[i]]
//     }
//     return temp
// }

// let a = {
//     a: 1,
//     b: 2,
//     c: 3
// }

// let b = filterByKeys(a, ["a", "c"])
// console.log(b)
// console.log(a)

// function swapKeysAndValues(obj) {
//     let temp = {}
//     for(let key in obj){
//         temp[obj[key]] = key
//     }
//     return temp
// }
// let a = {
//     a: "x",
//     b: "y",
//     c: "z"
// }

// let b = swapKeysAndValues(a)
// console.log(b)
// console.log(a)

// function countVowels(str) {
//     let vowels = "aeiouAEIOU"
//     let count = 0;
//     for (let i in str) {
//         if (vowels.includes(str[i])) {
//             count++;
//         }
//     }
//     return count
// }

// let a = "hello world"
// console.log(countVowels(a))

// function removeWhiteSpaces(str) {
//     let a = ""
//     for(let i=0;i<str.length;i++){
//         if(str[i] != ' '){
//             a += str[i]
//         }
//     }
//     return a
// }

// let a = "hello world"
// console.log(removeWhiteSpaces(a))

// function capitalizeWord(str){
//     a = ""
//     for(let i=0;i<str.length;i++){
//         if(i == 0 || str[i-1] === " "){
//             a = a + str[i].toUpperCase();
//         }
//         else{
//             a = a + str[i]
//         }
//     }
//     return a
// }

// let a = "hello world"
// console.log(capitalizeWord(a))

// console.log(a);
// var a = "bibek jyoti"
// console.log(56=="56")

// arr = [1,2,3]
// arr2 = arr.map(function(n){return 2*n})
// console.log(arr2)

// function filterFalsey(n){
//     if(n){
//         return n
//     }
// }
// arr = [0,1,false,2,"",3,null,4,undefined,5]
// console.log(arr.filter(filterFalsey))

// function findUser(users, name){
//     for(let i=0;i<users.length;i++){
//         if(users[i].name == name){
//             return users[i]
//         }
//     }
// }
// users = [
//     {name: 'Alice', address: '123 Main St'},
//     {name: 'Bob', address: '456 Main St'}, 
// ]
// console.log(findUser(users, 'Alice'))

// function sumArray(arr) {
//     return arr.reduce((a, b) => a + b, 0)
// }

// console.log(sumArray([1,2,3,4]))

// function allEven(nums) {
//     return nums.every((val) => val % 2 == 0)
// }

// console.log(allEven([1, 2, 3, 4, 5, 6]))
// console.log(allEven([2,4,6]))

arr = [1,2,3,4,5,6]
// brr = arr