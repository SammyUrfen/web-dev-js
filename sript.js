console.log("Hello")

// variables
// javascript is run by different engines used by the browsers
// v8 engine    ---- chrome engine
// spider monkey ---- firefox engine

let a = 10
let b = 'scaler'
let c = 'Sometimes you gotta kill the blacks to kill racism'
const d = "constant"

console.log(a + " " + b) 
window.alert(c)
b = 'fuck this shit'
console.log(b)

// var keyword allows us to declare variables and also redeclare the variables

b = 'might be better with fucking you ;)'
console.log(b)

// let keyword allows us to declare variables and not to redeclare variables but reassign them
// const keyword allows us to declare variables and not to redeclare variables and not to reassign them 
console.log('I am d --- ' + d)

//for loop
for (let i = 0; i < 10; i++) {
    console.log(i, end="")
}

//while loop

let i = 0
while (i < 10) {
    console.log(i)
    i++
}