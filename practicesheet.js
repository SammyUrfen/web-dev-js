// Q1
// let arr = [1, 2, 3, 4, 5]
// let newArr = []

// function reverse(arr){
//     for(let i=arr.length-1;i>=0;i--){
//         newArr.push(arr[i])
//     }
//     return newArr
// }
// reverse(arr)
// console.log(newArr)

//Q2
// let arr = [1,2,2,3,4,4]
// let newArr = []

// function removeDuplicates(arr){
//     for(let i=0;i<arr.length;i++){
//         if(arr[i] != arr[i+1]){
//             newArr.push(arr[i])
//         }
//     }
//     return newArr
// }
// let newArr1 = removeDuplicates(arr)
// console.log(newArr1)

//Q3
// let arr = [4,1,7,3]
// let max = arr[0]

// function findMax(arr){
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>max){
//             max = arr[i]
//         }
//     }
//     return max
// }
// findMax(arr)
// console.log(max)

//Q4
// let arr = [4,1,7,3]
// let sum = 0

// function sumArray(arr){
//    for(let i=0;i<arr.length;i++){
//     sum = sum + arr[i]
//    }
//    return sum
// }
// sumArray(arr)
// console.log(sum)

//Q5
// let arr = [1, [2, [3, 4]]]
// let result = []

// function flatternArray(arr){
//     for(let i=0;i<arr.length;i++){
//         if(Array.isArray(arr[i])){
//             flatternArray(arr[i])
//         }
//         else{
//             result.push(arr[i])
//         }
//     }
//     return result 
// }
// flatternArray(arr)
// console.log(result)

//Q6
//  const obj1 = {
//      a : 1,
//      c : 3
//  }
// const obj2 = {
//      b : 2,
//  }

// function  mergeObjects(obj1,obj2){
//     let merge ={}
//     const keys1 = Object.keys(obj1)
//     const keys2 = Object.keys(obj2)

//     for(let i=0;i<keys1.length;i++){
//         merge[keys1[i]] = obj1[keys1[i]]
//     }

//     for(let i=0;i<keys1.length;i++){
//         merge[keys2[i]] = obj2[keys2[i]]
//     }
//     return merge

// }
// let result = mergeObjects(obj1, obj2)
// console.log(result)

// function mergeObjects(obj1, obj2){
//     return {...obj1, ...obj2} //spread
//     return Object.assign({}, obj1, obj2); //assign
// }
// let merge = mergeObjects(obj1, obj2)
// console.log(merge)

//Q7
// let objects = {
//     a : 1,
//     b : 2,
//     c : 3,
//     d : 4,
// }

// function countProperties(objects){
//     return Object.keys(objects)
// }
// let count = countProperties(objects)
// console.log(count.length)

//Q8
// let student1 = {
//     name: "Manish",
//     company: "Apple"
// }

// let student2 = { ...student1 };

// student1.name = "Abhi"

// console.log("student 1 name is", student1.name)
// console.log("student 2 name is ", student2.name);

//Q9
// let obj = ({
//     a : 1,
//     b : 2,
//     c : 3,
// } , ['a','c'])

// function filterByKeys(obj, keys) {
//     return keys.reduce((filteredObj, key) => {
//         if (obj.hasOwnProperty(key)) {
//             filteredObj[key] = obj[key]; // Add the key-value pair if it exists
//         }
//         return filteredObj; // Return the accumulator
//     }, {});
// }

// let filteredObj = filterByKeys(obj , keys)
// console.log(filteredObj)

//Q10
// let obj = {
//     a : 1,
//     b : 2,
// }
// function swapKeysAndValues(obj) {
//     const swappedObj = {};
    
//     Object.keys(obj).forEach(key => {
//         swappedObj[obj[key]] = key; // Swap key and value
//     });

//     return swappedObj;
// }
// let swappedObj = swapKeysAndValues(obj)
// console.log(swappedObj)

//Q11
// let str = "helloworld"
// let rev = ""

// function reverseString(str){
//     for(let i=str.length-1;i>=0;i--){
//         rev = rev + str[i]
//     }
//     return rev
// }
// let result = reverseString(str)
// console.log(result)

//Q12
// let str = "hello world"
// const vowels = ['a','e','i','o','u','A','E','I','O','U']
// let count =0

// function countVowels(str){
//     for(let i=0;i<str.length;i++){
//         if(vowels.includes(str[i])){
//             count++
//         }
//     }
//     return count
// }
// let result = countVowels(str)
// console.log(result)

//Q13
// let str = "racecar"
// str = str.toLowerCase()
// let rev = ""

// function isPalindrome(str){
//     for(let i=str.length-1;i>=0;i--){
//         rev = rev + str[i]
//     }
//     if(rev == str){
//         return true
//     }
//     else{
//         return false
//     }
// }

// let result = isPalindrome(str)
// console.log(result)

//Q14
// let str = "hello world"
// let a = ''

// function removeWhiteSpaces(str){
//     for(let i=0;i<str.length;i++){
//         if(str[i] != ' '){
//             a = a + str[i]
//         }
//     }
//     return a
// }

// let result = removeWhiteSpaces(str)
// console.log(result)

//Q15
// let str = "hello world"

// function capitalizeWord(str){
//     let a = ""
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

// let result = capitalizeWord(str)
// console.log(result)

//Q16
// console.log(a)
// var a =10;
// output - undefined    (Hoisting)
// At the time console.log(a) is called, a has been declared but not yet assigned a value, so it evaluates to undefined.
// if let or const is used in place of var than it will give error

//Q17
// function checkScope() {
//     if (true) {
//         var x = 'var variable';  // Function-scoped
//         let y = 'let variable';  // Block-scoped
//         const z = 'const variable'; // Block-scoped

//         console.log('Inside block:');
//         console.log('x:', x); // Accessible here
//         console.log('y:', y); // Accessible here
//         console.log('z:', z); // Accessible here
//     }

//     console.log('Outside block:');
//     console.log('x:', x); // Accessible here
//     // console.log('y:', y); // Uncaught ReferenceError: y is not defined
//     // console.log('z:', z); // Uncaught ReferenceError: z is not defined
// }

// checkScope();

//Q18
// greet();
// function greet() {
//     console.log("Hello!");  // Hello!
// }

//Q19
    // console.log("x (var):", x); // Outputs: undefined
    // console.log("y (let):", y); // ReferenceError: Cannot access 'y' before initialization

    // var x = 10;
    // let y = 20;

//Q20


    // console.log(a); // ReferenceError: Cannot access 'a' before initialization
    // console.log(b); // ReferenceError: Cannot access 'b' before initialization

    // let a = 10; // 'a' is in TDZ until this line
    // const b = 20; // 'b' is also in TDZ until this line

    // console.log(a); // Outputs: 10
    // console.log(b); // Outputs: 20


//Q21

//Q22

// let outerVariable = "I'm from the outer scope!";

// function shadowingExample() {
//     var outerVariable = "I'm from the inner scope (var)!"; // Shadows outerVariable
//     let innerVariable = "I'm from the inner scope (let)!"; // This is a new variable

//     console.log(outerVariable); // Outputs: "I'm from the inner scope (var)!"
//     console.log(innerVariable);  // Outputs: "I'm from the inner scope (let)!"
// }

// shadowingExample();
// console.log(outerVariable); // Outputs: "I'm from the outer scope!"

//Q23

// var globalVar = "I am global";

// function testScope() {
//     // Local scope with var
//     var localVar = "I am local";
//     console.log(globalVar); // Accessible
//     console.log(localVar); // Accessible

//     if (true) {
//         // Block scope with let
//         let blockVar = "I am block scoped";
//         console.log(blockVar); // Accessible here
//     }
//     // console.log(blockVar); // Uncaught ReferenceError: blockVar is not defined
// }

// testScope();
// console.log(globalVar); // Accessible
// console.log(localVar); // Uncaught ReferenceError: localVar is not defined

// Q24

// let blockVar = "I am inside the block";

//     if (true) {
//         let innerBlockVar = "I am inside the inner block";
//         console.log(blockVar); // Accessible here
//         console.log(innerBlockVar); // Accessible here
//     }

    // Outside the inner block
    // console.log(blockVar); // Accessible here
    // console.log(innerBlockVar); // Uncaught ReferenceError: innerBlockVar is not defined

// Q25

// Q26

// let arr = [1,2,3]

// function doubleNumbers(val){
//     for(let i=0;i<arr.length;i++){
//         return (val * 2)
//     }
// }

// let result = arr.map(doubleNumbers)
// console.log(result)

//Q27

//  let arr = [0,1,false,"",3]

//  function filterFalsely(val){
//      return typeof val === 'number' 
//  }
// let result = arr.filter(filterFalsely)
// console.log(result)

//Q28

let obj = [
    {name : "Alice"},
    {name : "Bob"},
]

function findUser(user , name){
    for(let i=0;i<user.length;i++){
        if(user[i].name === name){
            return user[i]
        }
    }
}

let result = findUser(obj , 'Alice')
console.log(result)

//Q29

// let arr = [1,2,3,4,]

// function sumArray(acc , val){
//     return acc = acc + val
// }

// let results = arr.reduce(sumArray , 0)
// console.log(results)

//Q30

// let arr = [2,4,6]

// function allEvenNums(val){
//     return val % 2 == 0
// }

// let result = arr.every(allEvenNums)
// console.log(result)